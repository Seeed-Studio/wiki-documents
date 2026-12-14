---
description: 'reComputer Robotics J401 の入門ガイド：仕様、Orin Nano および NX モジュール、JetPack 7.2 の書き込み、ハードウェア概要、初回起動時の確認事項。'
title: reComputer Robotics 入門ガイド
tags:
  - J401-Robotics carrier board
  - Jetson
  - Robotics
  - reComputer
  - reComputer Robotics
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/recomputer-robotics_2.webp
slug: /recomputer_robotics_j401_getting_started
sku: 100071398, 114110310, 100026552
last_update:
  date: 11/27/2026
  author: Zibo
createdAt: '2025-08-06'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/ja/recomputer_robotics_j401_getting_started/
---
<div style={{ textAlign: "justify" }}>
reComputer Robotics J401 は、高度なロボティクス向けに設計された、コンパクトで高性能なエッジ AI キャリアボードです。Super/MAXN モードの NVIDIA Jetson Orin Nano/Orin NX モジュールに対応し、最大 157 TOPS の AI 性能を発揮します。デュアルギガビット Ethernet ポート、5G および Wi-Fi/BT モジュール用 M.2 スロット、6 つの USB 3.2 ポート、CAN、GMSL2（オプションの拡張ボード経由）、I2C、UART など、豊富な接続オプションを備え、さまざまなセンサーからの複雑なデータを処理できる強力なロボットの頭脳として機能します。JetPack 6 と Linux BSP がプリインストールされており、スムーズに導入できます。​
</div>

<div align="center">
  <img alt="reComputer Robotics J401 enclosure with the NVIDIA Jetson Orin Nano / Orin NX badge, front ports visible" width ="600" src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-114110310-recomputer-robotics_2.jpg"/>  
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
</a></div>

<!-- Buy links -->

## 特長

- **堅牢なハードウェア設計**：Super/MAXN モードの NVIDIA® Jetson™ Orin™ NX 16GB モジュールを搭載した、コンパクトで高性能なエッジ AI コンピューターです。最大 157 TOPS の AI 性能を発揮します。
- **ロボティクス向けの多彩なインターフェース**：デュアル RJ45、5G/Wi-Fi/BT モジュール用 M.2 スロット、6 つの USB 3.2、2 つの CAN、GMSL2（別途購入）、I2C、UART を備え、強力なロボットの頭脳として機能します。
- **ソフトウェア構成**：JetPack 6.2 と Linux BSP がプリインストールされており、スムーズに導入できます。
- **用途とメリット**：自律ロボットの迅速な開発に最適です。すぐに使えるインターフェースと最適化された AI フレームワークにより、市場投入までの時間を短縮します。
- **広い動作温度範囲**：25W モードでは -20°C～60°C、40W モードでは -20°C～50°C の温度範囲で安定して動作します

## 仕様

### キャリアボードの仕様

<table border="1" cellPadding="8" cellSpacing="0">
  <thead>
    <tr>
      <th>カテゴリ</th>
      <th>項目</th>
      <th>詳細</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowSpan="1">ストレージ</th>
      <td>M.2 KEY M PCIe</td>
      <td>M.2 KEY M PCIe × 1（M.2 NVMe 2280 SSD 128G 付属）</td>
    </tr>
    <tr>
      <th rowSpan="3">ネットワーク</th>
      <td>M.2 KEY E</td>
      <td>WiFi/Bluetooth モジュール用 M.2 Key E × 1</td>
    </tr>
    <tr>
      <td>M.2 KEY B</td>
      <td>5G モジュール用 M.2 Key B × 1</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>RJ45 ギガビット Ethernet × 2</td>
    </tr>
    <tr>
      <th rowSpan="13">I/O</th>
      <td>USB</td>
      <td>USB 3.2 Type-A × 6（5Gbps）；<br />USB 3.0 Type-C × 1（ホスト/DP 1.4）；<br />USB 2.0 Type-C × 1（デバイスモード/デバッグ）</td>
    </tr>
    <tr>
      <td>カメラ</td>
      <td>4 in 1 GMSL2（mini fakra）× 1（オプションボード）</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>CAN0 × 2（XT30(2+2)）；<br />CAN1 × 3（4 ピン GH 1.25 ヘッダー）</td>
    </tr>
    <tr>
      <td>ディスプレイ</td>
      <td>DP1.4 × 1（Type C ホスト）</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>UART 4 ピン GH 1.25 ヘッダー × 1</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>I2C 4 ピン GH 1.25 ヘッダー × 2</td>
    </tr>
    <tr>
      <td>ファン</td>
      <td>4 ピンファンコネクター × 1（5V PWM）；<br />4 ピンファンコネクター × 1（12V PWM）</td>
    </tr>
    <tr>
      <td>拡張ポート</td>
      <td>カメラ拡張ヘッダー × 1（GMSL2 ボード用）</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>RTC 2 ピン × 1；<br />RTC ソケット × 1</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>LED × 3（PWR、ACT、ユーザー LED）</td>
    </tr>
    <tr>
      <td>ピンホールボタン</td>
      <td>PWR × 1；<br />RESET × 1</td>
    </tr>
    <tr>
      <td>DIP スイッチ</td>
      <td>REC × 1</td>
    </tr>
    <tr>
      <td>アンテナ穴</td>
      <td>アンテナ穴 × 5</td>
    </tr>
    <tr>
      <th rowSpan="1">電源</th>
      <td colSpan="2">19-54V XT30(2+2)（XT30 - 5525 DC ジャックケーブル付属）</td>
    </tr>
    <tr>
      <th rowSpan="1">JetPack バージョン</th>
      <td colSpan="2">JetPack 6 プリインストール済み；JetPack 7.2 対応</td>
    </tr>
    <tr>
      <th rowSpan="3">機械仕様</th>
      <td>寸法（幅 × 奥行き × 高さ）</td>
      <td>115mm × 115mm × 38mm</td>
    </tr>
    <tr>
      <td>重量</td>
      <td>1100g</td>
    </tr>
    <tr>
      <td>設置方法</td>
      <td>卓上、壁面取り付け</td>
    </tr>
    <tr>
      <th rowSpan="1">動作温度</th>
      <td colSpan="2">-20℃～60℃（25W モード）；<br />-20℃～55℃（40W モード）；<br />-20℃～50℃（MAXN モード）；<br />（reComputer Robotics のファン付きヒートシンク使用時）</td>
    </tr>
    <tr>
      <th rowSpan="1">保証</th>
      <td>2 年間</td>
    </tr>
    <tr>
      <th rowSpan="1">認証</th>
      <td>RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>

## ハードウェア概要

<div align="center">
  <img alt="Front panel of the reComputer Robotics J401 with CAN0 and CAN1 called out" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-114110308_1.jpeg"/>  
</div>

<div align="center">
  <img alt="Rear view of the J401 carrier board labelled with the Orin module, 2x XT30, CAN, UART, IIC headers and the 5V/12V PWM fan connectors" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-1.jpeg"/>  
</div>

<div align="center">
  <img alt="Top view of the J401 carrier board labelled with the USB, RTC, M.2 Key B/E/M slots, RJ45, camera expansion header and DIP switch" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-2.jpeg"/>  
</div>

## JetPack OS の書き込み

### 対応モジュール

- [NVIDIA® Jetson Orin™ Nano モジュール 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [NVIDIA® Jetson Orin™ Nano モジュール 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [NVIDIA® Jetson Orin™ NX モジュール 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [NVIDIA® Jetson Orin™ NX モジュール 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### 前提条件

- Ubuntu ホスト PC
- reComputer Robotics
- NVIDIA® Jetson Orin™ Nano/NX モジュール
- USB Type-C データ転送ケーブル

:::info

仮想マシンではなく、物理的な Ubuntu ホストデバイスの使用を推奨します。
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

<p><strong>注：</strong> JetPack 7.2 では、Ubuntu 24.04 は書き込みとターゲット側コンポーネントのインストールにのみ対応しています。ホスト開発用コンポーネントが必要な場合は、Ubuntu 20.04 または 22.04 を使用してください。</p>

:::

### JetPack イメージの準備

使用する Jetson モジュールに対応するシステムイメージを Ubuntu PC にダウンロードします：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>JetPack バージョン</th>
      <th>Jetson モジュール</th>
      <th> GMSL </th>
      <th>ダウンロードリンク1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={4}>6.2</td>
      <td> Orin Nano 4GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBwi3AQXJiaTZiPQaKocDSkAciLsok9znKGnAPczuZ_IfY?e=S2v5QV">ダウンロード</a></td>
      <td style={{overflowWrap: 'anywhere'}}>c63d1219531245abecc7bbdcafc73d34<br />f75547454c7af85de40f08396a87e5ee</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB8NF028_DESZJ9WwSg2Q34AVCNXeZFkwJi8pbvCOcX4cI?e=Zahpfm">ダウンロード</a></td>
      <td style={{overflowWrap: 'anywhere'}}>5d1f3cd28eb44ca60132c87ccce5acaf<br />806ee945b486df9061a34de73fbb582b</td>
    </tr>
    <tr>
      <td>Orin NX 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAakIBc6l2wS7qKAy-1ZeHPAbTtT8XLYaIgITvBGy8vezo?e=mPygXS">ダウンロード</a></td>
      <td style={{overflowWrap: 'anywhere'}}>e7f0c8e6b578d411f81122879f92c766<br />6adfada5ed493a4cc458dc169ca8c1b7</td>
    </tr>
    <tr>
      <td>Orin NX 16GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBnWlTaU6nIQLDOcM2KRQM6AQ6A-ODC8DnWFKRSfW8vRmc?e=1AAVH8">ダウンロード</a></td>
      <td style={{overflowWrap: 'anywhere'}}>b08cbdad8ab6e50222146d3175a9d262<br />7d499bf1d67cfaf69cc737b5bfa9e33a</td>
    </tr>
    <tr>
      <td rowSpan={4}>7.2</td>
      <td>Orin Nano 4GB (J3010)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA-2O74DXkSTp_gVyfbPTQsAZMxA6lcFT31M-4_tWNoXAQ">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>2cc433a22e2966e0f6eefab22d344adbda2d8bfc984268439ba1fa039a6197b5</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB (J3011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQChCUynXPIQRanM6qJwgo4EAdibbuHZHvsmxplgMchIhao">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>3740695ac249acc97808801304029b10fd4a28061b438362dd7d584c774735b9</td>
    </tr>
    <tr>
      <td>Orin NX 8GB (J4011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAcbCDN78XVR4tfWz6ci3LaAZSSW9QnYA5gRyV6FEsFWwo">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>95c33335c473e17c7244851030a5b10a7db94b805bffca2c4cc3b6f91ff05b4d</td>
    </tr>
    <tr>
      <td>Orin NX 16GB (J4012)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBWcZ484WLCQo7dVS9cZ1dkASdApXEdy48PYh74pdYVPzM">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>7bef9d165a62fc8d0d899b22530598f90f412bd00450bf0b92be10049a3f7735</td>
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

### 強制リカバリモードに入る

:::info
インストール手順に進む前に、ボードが強制リカバリモードになっていることを確認する必要があります。
:::

<details>

<summary> 手順 </summary>

**ステップ 1.** スイッチを RESET モードに切り替えます。

<div align="center">
  <img alt="J401 carrier board with the switch set to RESET mode and the USB Type-C flash port marked" width="{600}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/flash1.jpg" />
</div>

**ステップ 2.** 電源ケーブルを接続してキャリアボードの電源を入れます。

**ステップ 3.** USB Type-C データ転送ケーブルでボードを Ubuntu ホスト PC に接続します。

**ステップ 4.** Linux ホスト PC でターミナルウィンドウを開き、コマンド `lsusb` を入力します。使用している Jetson SoM に応じて、以下のいずれかの出力が表示されれば、ボードは強制リカバリモードになっています。

- Orin NX 16GB の場合：**0955:7323 NVidia Corp**
- Orin NX 8GB の場合：**0955:7423 NVidia Corp**
- Orin Nano 8GB の場合：**0955:7523 NVidia Corp**
- Orin Nano 4GB の場合：**0955:7623 NVidia Corp**

以下の画像は Orin Nano 8GB の例です

<div align="center">
  <img alt="lsusb output with the NVIDIA Corp. APX device highlighted, confirming the board is in recovery mode" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"/>
</div>

</details>

### Jetson への書き込み

**ステップ 1:** ダウンロードしたイメージファイルを展開します：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-6.2-36.4.3-2026-02-06.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-7.2.0-39.2.0-2026-11-16.tar.gz
```

**ステップ 2:** 以下のコマンドを実行して、JetPack システムを NVMe SSD に書き込みます：

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-robotics-j401-gmsl
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

書き込みが成功すると、以下の出力が表示されます

<div align="center"><img alt="Terminal log of the flash script ending with the message that flashing completed" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png"/></div>

:::note
書き込みコマンドの実行には2〜10分かかる場合があります。
:::

**ステップ 3:** Robotics J401 をディスプレイに接続します。PD-HDMI アダプターを使用して HDMI 入力に対応したディスプレイに接続するか、PD ケーブルを使用して PD 入力に対応したディスプレイに直接接続し、初期設定を完了します：

<div align="center">
  <img alt="JetPack 6 first-boot configuration wizard on a display connected over HDMI" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png"/>
</div>

:::info
必要に応じて **System Configuration** を完了してください。
:::

## ハードウェアインターフェースの使用方法

:::info
ハードウェアインターフェースの詳細な仕様と使用方法については、[こちらの Wiki](https://wiki.seeedstudio.com/ja/recomputer_jetson_robotics_j401_getting_started/#インターフェースの使用方法)を参照してください。
:::

## よくある質問

**デバイスには出荷時に何がインストールされていますか？**
Seeed Linux BSP を含む JetPack 6.2 がプリインストールされているため、書き込みを行わずに Ubuntu デスクトップを起動できます。JetPack 7.2 もサポートされていますが、ホスト PC から書き込む必要があります。

**どのモジュールの種類を注文できますか？**
Orin Nano 4GB、Orin Nano 8GB、Orin NX 8GB、Orin NX 16GB です。GMSL カメラ拡張ボードを搭載した製品には、GMSL ドライバーを含む別の JetPack 6.2 イメージを使用します。

**JetPack 7.2 の書き込みには、どの Ubuntu ホストを使用すればよいですか？**
Ubuntu 20.04、22.04、24.04 はいずれも書き込みとターゲット側コンポーネントに使用できます。Ubuntu 24.04 はこの2つの手順にのみ対応しています。ホストにも開発コンポーネントが必要な場合は、20.04 または 22.04 を使用してください。

**書き込み前に別途リカバリ手順が必要ですか？**
はい。スイッチを RESET モードに切り替え、USB Type-C データケーブルをホストに接続し、書き込みスクリプトを実行する前に `lsusb` でモジュールが表示されることを確認してください。

**インターフェースのピン配置とテストコマンドはどこにありますか？**
「関連リソース」からリンクされているハードウェアインターフェースのページに記載されています。M.2 Key M/B/E、CAN と CAN FD、UART、I2C、USB、Ethernet、40ピンヘッダーについて説明しています。

## 関連リソース

- [reComputer Robotics J401 ハードウェアインターフェースの使用方法](/ja/recomputer_robotics_j401_getting_started/)
- [GMSL 拡張ボードを使用して Jetson で複数の GMSL カメラを動作させる](/ja/multiple_cameras_with_jetson/)
- [reComputer で EtherCAT 通信を実装する](/ja/recomputer_ethercat_communication/)
- [reComputer Robotics J4012 製品ページ](https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html)
- [wiki-documents リポジトリとディスカッション](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## リソース

- [reComputer Robotics J401 キャリアボード回路図](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Robotics%20J401_V1.0_SCH_250421.pdf)
- [reComputer Robotics J401 キャリアボードデータシート](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf)
- [reComputer Robotics 3D ファイル](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp)
- [機械図面-reComputer Robotics PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf)
- [Seeed NVIDIA Jetson 製品カタログ](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Nvidia Jetson の比較](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Seeed Nvidia Jetson の導入事例](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Seeed Jetson 製品概要](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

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
