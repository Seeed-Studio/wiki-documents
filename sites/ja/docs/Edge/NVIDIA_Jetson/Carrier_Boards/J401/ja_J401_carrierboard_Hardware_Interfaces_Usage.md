---
description: reComputer J401 は、ギガビットイーサネット、4 つの USB 3.2 Type-A ポート、USB 2.0 Type-C、CAN、SSD および Wi-Fi 用の M.2 スロットなど、Jetson Orin Nano/NX のインターフェースを備えています。
title: Jetson reComputer J401 ハードウェアインターフェース使用ガイド
tags:
  - J401 キャリアボード
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /J401_carrierboard_Hardware_Interfaces_Usage
last_update:
  date: 04/29/2024
  author: Jiahao
createdAt: '2024-05-13'
updatedAt: '2026-04-28'
url: https://wiki.seeedstudio.com/ja/J401_carrierboard_Hardware_Interfaces_Usage/
---
## はじめに

**[reComputer J401 キャリアボード](https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html)** は **NVIDIA Jetson Orin Nano/NX（[Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**、**[Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)）** に対応し、優れた性能を発揮して、困難なエッジコンピューティングのタスクにも容易に対応できるよう設計されています。産業オートメーションシステムの開発や高性能な AI アプリケーションの構築などに最適です。

高速なネットワーク接続のために、**ギガビット Ethernet ポート**を1基搭載しています。また、**USB 3.2 Type-A（10Gbps）ポート**を4基、**USB 2.0 Type-C ポート**を1基、**CAN コネクタ**を1基備え、多様な接続に対応します。この拡張ボードには、SSD カード用の **M.2 Key M 2280** が1基（128GB NVMe 2280 SSD 付属）と、LTE 無線接続を拡張するための **M.2 Key E** スロットが1基搭載されています。

さらに、このボードは複数の周辺機器に対応しています。カメラとディスプレイを接続するための **15ピン MIPI-CSI** コネクタを2基、**HDMI 2.1** コネクタを1基備え、高品質な映像の撮影と表示が可能です。また、**5V PWM ファンヘッダー**、**RTC ソケット**、**2ピン RTC ヘッダー**をそれぞれ1基備えています。

このボードは **9～19V DC** の広い入力電圧範囲に対応しており、さまざまなコンピューティング用途に柔軟に組み込めます。動作温度範囲は -10°C～60°C です。

<div align="center"><img width ="1000" src="https://wdcdn.qpic.cn/MTY4ODg1NTkyNTI4NTE1NA_356376_xs4inuEPMdjVeyj__1679475367?w=1200&h=1335" alt="Jetson reComputer J401 インターフェースの紹介図"/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
</a></div>

その他のおすすめアクセサリーについては、[reComputer J401 のバンドルページ](https://www.seeedstudio.com/reComputer-Classic-Optional-Accessories-NVIDIA-Jetson-Orin-Powered-Edge-AI-Box.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6InJlY29tcHUiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjoxLCJjX3RvdGFsX3Jlc3VsdHMiOjg4LCJjX3NlYXJjaF9yZXN1bHRfdHlwZSI6IlByb2R1Y3QiLCJjX3NlYXJjaF9maWx0ZXJzIjoic3RvcmVDb2RlOltyZXRhaWxlcl0ifQ%3D%3D)をご覧ください。

## 260ピン SODIMM

260ピン SODIMM の主な機能は、キャリアボードを **[NVIDIA Jetson Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[NVIDIA Jetson Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**、**[NVIDIA Jetson Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[NVIDIA Jetson Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)** に接続することです。

### 接続の概要

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/Jetson-connect-J401.gif" alt="reComputer J401 のポートとケーブルの Jetson 接続概要"/></div>

:::note
正しく接続されていれば、電源アダプターを接続すると電源インジケーターが点灯します。
:::

## M.2 Key M

M.2 Key M は、PCIe（Peripheral Component Interconnect Express）インターフェースを使用した高速データ転送に対応する M.2 コネクタの物理的および電気的なレイアウトの仕様です。M.2 Key M コネクタは、一般にソリッドステートドライブ（SSD）やその他の高性能拡張カードをマザーボードやその他のホストデバイスに接続するために使用されます。「Key M」は M.2 コネクタの特定のピン配置とキー形状を示し、接続できるデバイスの種類を決定します。

### 対応する SSD は以下のとおりです

- [128GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### 接続の概要

付属の SSD を取り外して新しい SSD を取り付ける場合は、以下の手順に従ってください。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-Install-new-ssd.gif" alt="reComputer J401 への新しい SSD の取り付け"/></div>

### 使用方法

接続した SSD で簡単なベンチマークを実行する方法を説明します。

- **ステップ 1：** 以下のコマンドを実行して書き込み速度を確認します。

```sh
sudo dd if=/dev/zero of=/home/nvidia/test bs=1M count=512 conv=fdatasync
```

- **ステップ 2：** 以下のコマンドを実行して読み取り速度を確認します。必ず上記の書き込み速度を確認するコマンドを実行した後に実行してください。

```sh
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sudo dd if=/home/nvidia/test of=/dev/null bs=1M count=512
```

## M.2 Key E

M.2 Key E は、Wi-Fi や Bluetooth カードなどの無線通信モジュールに対応する M.2 コネクタの物理的および電気的なレイアウトの仕様です。「Key E」は M.2 コネクタの特定のピン配置とキー形状を示し、無線ネットワークデバイス向けに最適化されています。M.2 Key E コネクタは、無線接続を必要とするマザーボードやその他のデバイスによく搭載されています。ここでは [Intel Wi-Fi/Bluetooth](https://www.seeedstudio.com/RTL8822CE-Wireless-NIC-Kits-for-Nvidia-Jetson-Orin.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6Ijg4MjIiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjozLCJjX3RvdGFsX3Jlc3VsdHMiOjQsImNfc2VhcmNoX3Jlc3VsdF90eXBlIjoiUHJvZHVjdCIsImNfc2VhcmNoX2ZpbHRlcnMiOiJzdG9yZUNvZGU6W3JldGFpbGVyXSJ9) モジュールを推奨します。

### 接続の概要

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-wifi-model.gif" alt="reComputer J401 に Wi-Fi モジュールを接続"/></div>

### 使用方法

Wi-Fi/Bluetooth モジュールを取り付けると、右上に Wi-Fi/Bluetooth アイコンが表示されます。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif" alt="reComputer J401 の Wi-Fi と Bluetooth 機能のテスト"/></div>

#### Wi-Fi テスト

```
ifconfig
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-test.png" alt="reComputer J401 の Wi-Fi テスト結果またはセットアップ"/></div>

#### Bluetooth テスト

```
bluetoothctl
power on   #open bluetooth
agent on   #registe agent
scan on    #search other bluetooths
connect xx:xx:xx:xx #connect target bluetooth
paired-devices #show all paired devices
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-bluetooth-test.png" alt="reComputer J401 の Bluetooth テスト結果またはセットアップ"/></div>

## CSI カメラ

CSI は Camera Serial Interface の略です。イメージセンサーからホストプロセッサーに映像データを転送するためのシリアル通信インターフェースを定義する仕様です。CSI は、処理や分析のために画像や映像データを高速かつ効率的に転送できるよう、モバイルデバイス、カメラ、組み込みシステムで広く使用されています。

### 対応するカメラは以下のとおりです

- IMX219 カメラ

  - [Raspberry Pi Camera V2](https://www.seeedstudio.com/Raspberry-Pi-Camera-Module-V2.html)

  <!-- - [IMX219-130 8MP カメラ、視野角 130°](https://www.seeedstudio.com/IMX219-130-Camera-130-FOV-Applicable-for-Jetson-Nano-p-4606.html)
  - [IMX219-160 8MP カメラ、視野角 160°](https://www.seeedstudio.com/IMX219-160-Camera-160-FOV-Applicable-for-Jetson-Nano-p-4603.html)
  - [IMX219-200 8MP カメラ、視野角 200°](https://www.seeedstudio.com/IMX219-200-Camera-200-FOV-Applicable-for-Jetson-Nano-p-4609.html) -->

  - [IMX219-77 8MP カメラ、視野角 77°](https://www.seeedstudio.com/IMX219-77-Camera-77-FOV-Applicable-for-Jetson-Nano-p-4608.html)
  - [IMX219 M12/CS マウント CMOS カメラモジュール](https://www.seeedstudio.com/IMX-219-CMOS-camera-module-M12-and-CS-camera-available-p-5372.html)
  - [IMX219-83 8MP 3D ステレオカメラモジュール](https://www.seeedstudio.com/IMX219-83-Stereo-Camera-8MP-Binocular-Camera-Module-Depth-Vision-Applicable-for-Jetson-Nano-p-4610.html)
  - [IMX219-77IR 8MP 赤外線暗視カメラ、視野角 77°](https://www.seeedstudio.com/IMX219-77IR-Camera-77-FOV-Infrared-Applicable-for-Jetson-Nano-p-4607.html)
  - [IMX219-160IR 8MP カメラ、視野角 160°](https://www.seeedstudio.com/IMX219-160IR-Camera160-FOV-Infrared-Applicable-for-Jetson-Nano-p-4602.html)

- IMX477 カメラ

  - [Raspberry Pi 高品質カメラ](https://www.seeedstudio.com/Raspberry-Pi-High-Quality-Cam-p-4463.html)
  - [Raspberry Pi HQ カメラ - M12 マウント](https://www.seeedstudio.com/Raspberry-Pi-HQ-Camera-M12-mount-p-5578.html)
  - [Raspberry Pi 用高品質カメラ](https://www.seeedstudio.com/High-Quality-Camera-For-Raspberry-Pi-Compute-Module-Jetson-Nano-p-4729.html)

### 接続の概要

2つの CSI カメラコネクタには **CAM0 と CAM1** のマークが付いています。2つのコネクタのいずれかにカメラを1台接続するか、両方のコネクタにカメラを同時に2台接続できます。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/camera-connect-J401.gif" alt="reComputer J401 にカメラモジュールを接続"/></div>

### 使用方法

デフォルトの `recomputer-orin.conf` イメージでは、デュアル IMX219 オーバーレイがすでに選択されています。対応する別のカメラ構成を選択するには、Jetson-IO を開き、選択内容を保存してから再起動してください。対象とオーバーレイの詳細については、[開発者向け CSI 設定](#開発者向けのCSI設定)を参照してください。

```sh
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-cameral.gif" alt="reComputer J401 でのカメラ使用またはテスト出力" /></div>

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="Method 1" label="方法 1">

CAM0 の場合（両方のカメラが検出された場合、通常は Argus センサー ID 0）

```sh
nvgstcapture-1.0 --sensor-id=0
```

CAM1 の場合（両方のカメラが検出された場合、通常は Argus センサー ID 1）

```sh
nvgstcapture-1.0 --sensor-id=1
```

:::note
カメラの設定をさらに変更する場合は、**"nvgstcapture-1.0 --help"** と入力すると、設定可能なすべてのオプションを確認できます。
:::
</TabItem>

<TabItem value="Method 2" label="方法 2">

CAM0 の場合（両方のカメラが検出された場合、通常は Argus センサー ID 0）

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=0 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

CAM1 の場合（両方のカメラが検出された場合、通常は Argus センサー ID 1）

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=1 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

:::note
カメラの設定をさらに変更する場合は、**幅、高さ、フレームレート、フォーマット**などの引数を変更できます。
:::
</TabItem>
</Tabs>

### 開発者向け CSI 設定

このセクションでは、**Seeed JetPack 6.2 / L4T 36.4.3** BSP とその `recomputer-orin.conf` ターゲットについて説明します。インストール済みのシステムと同じ BSP リリースのソースと DTB を使用してください。4 カメラ対応の Super キャリアボードでは別のターゲットを使用します。[Super の CSI 設定](/ja/recomputer_jetson_super_hardware_interfaces_usage#開発者向け-CSI-設定)を参照してください。

#### ボード設定とソースファイル

以下のパスは、展開した Seeed BSP の `Linux_for_Tegra/` からの相対パスです：

| 項目 | ファイルまたは設定 |
| --- | --- |
| 書き込みターゲット | `recomputer-orin.conf`（ターゲット名：`recomputer-orin`） |
| ベース DTB の例、Orin NX 16GB | `kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb` |
| デフォルトのカメラオーバーレイ | `OVERLAY_DTB_FILE` 内の `tegra234-p3767-camera-p3768-imx219-dual-seeed.dtbo` |
| ボード DTS | `source/hardware/nvidia/t23x/nv-public/nv-platform/tegra234-j401-p3768-0000+p3767-recomputer-common.dts` |
| カメラオーバーレイのソース | `source/hardware/nvidia/t23x/nv-public/overlay/tegra234-p3767-camera-p3768-imx219-dual-seeed.dts` |
| インクルードされるセンサーモードとグラフ | 同じオーバーレイディレクトリ内の `tegra234-camera-rbpcv2-imx219.dtsi` |

この `.conf` は `p3768-0000-p3767-0000-a0.conf` を読み込み、検出されたモジュール SKU に応じて `DTB_FILE` を選択し、`TBCDTB_FILE` にその DTB を設定します。例に示した `0000` DTB をすべてのモジュールに使用しないでください。`OVERLAY_DTB_FILE` のカメラエントリを置き換える際は、HDMI やその他のシステムオーバーレイを保持してください。

#### コネクタ、I²C、GPIO の対応関係

各 15 ピンコネクタには **2 本の CSI データレーン**があります。デュアル IMX219 オーバーレイでは、インクルードと上書きが適用された後、次の対応関係になります：

| コネクタ | `/bus@0/` 以下のセンサーノード | CSI インターフェース / `port-index` | `lane_polarity` | `reset-gpios` 内の PWDN | カメラモジュール |
| --- | --- | --- | --- | --- | --- |
| CAM0 | `cam_i2cmux/i2c@0/rbpcv2_imx219_a@10` | `serial_a` / `0` | `"6"` | `&gpio TEGRA234_MAIN_GPIO(H, 6)` | `module0` |
| CAM1 | `cam_i2cmux/i2c@1/rbpcv2_imx219_c@10` | `serial_c` / `2` | 指定なし | `&gpio TEGRA234_MAIN_GPIO(AC, 0)` | `module1` |

両方のセンサーは I²C アドレス `0x10` を使用します。`cam_i2cmux` は、親が `&cam_i2c`（`/bus@0/i2c@3180000`）である `i2c-mux-gpio` です。その選択ラインは `&gpio_aon TEGRA234_AON_GPIO(CC, 3) GPIO_ACTIVE_HIGH` です。マルチプレクサーは、同じアドレスを持つ 2 つのセンサーを分離します。子インデックスの `i2c@0` と `i2c@1` は **Linux の I²C アダプター番号ではありません**。それらの番号を確認するには、以下の実行時チェックを使用してください。

Argus の `sensor-id` はカメラの列挙順に従います。両方のセンサーが検出された場合、リファレンスのモジュール順序は CAM0、CAM1 です。センサーが検出されない場合、使用可能なインデックスが変わることがあります。Linux の I²C アダプター番号と `/dev/videoN` の番号は別のものであり、どちらも Argus ID を決定しません。

この BSP では、リセット指定子に `GPIO_ACTIVE_HIGH` を使用します。`H,6` と `AC,0` は、DT GPIO オフセット 62 と 160 を表します。これらの値はコントローラーを基準とするデバイスツリー指定子であり、**`gpioset` にコピーするオフセットではありません**。`gpioinfo` を確認し、電源およびリセットラインはセンサードライバーに管理させてください。

:::note
インクルードされる NVIDIA IMX219 DTSI では、最初のセンサーは当初 `serial_b` 上に記述されています。Seeed のデュアルオーバーレイは、**そのすべてのモード**を `serial_a` に変更し、センサー、NVCSI 入力、VI エンドポイントの `port-index` を `0` に変更します。インクルードされた DTSI だけを読むと、CAM0 の対応関係を誤って把握することになります。A では `lane_polarity = "6"` を保持してください。C にはコピーしないでください。このリファレンスでは C にそのプロパティはありません。
:::

#### センサーの対応またはカメラ構成の変更

センサーモードとメディアグラフを含む、完全な Seeed オーバーレイから始めてください。BSP には、デュアル IMX477 構成用の `tegra234-p3767-camera-p3768-imx477-dual-seeed.dts` も用意されています。新しいセンサーには、対応するカーネルドライバーと正しいセンサータイミングも必要です。`compatible` を変更するだけでは不十分です。

次の設定の整合性を保ってください：

- **センサーノード：** マルチプレクサーの分岐、I²C の `reg`、ドライバーの `compatible`、クロック、電源、`reset-gpios` は、ハードウェアとドライバーに一致している必要があります。
- **各 `modeN`：** `num_lanes = "2"`、コネクタの `tegra_sinterface`、レーン極性、ピクセルフォーマット、解像度、`pix_clk_hz`、ライン長、フレームおよび露出の制限は、センサーモードに一致している必要があります。既存の対応センサーを使用する場合は、提供されているモードテーブルを保持してください。
- **メディアグラフ：** センサー出力 ↔ NVCSI 入力、次に NVCSI 出力 ↔ VI 入力を、相互の `remote-endpoint` 参照で接続します。センサー、NVCSI 入力、VI の各エンドポイントでは、表の `port-index` と `bus-width = <2>` を使用してください。チャンネル番号はグラフのインデックスです。CAM1 はチャンネル 1 ですが、CSI ポート 2 を使用します。
- **列挙：** デュアル構成では、VI と NVCSI の `num-channels = <2>` および `tegra-camera-platform/num_csi_lanes = <4>` を使用します。`modules/moduleN/drivernode0/sysfs-device-tree` が実際のセンサーノードを指すようにしてください。オーバーレイに `devname` が含まれる場合は、それも更新してください。構成を縮小する場合は、未使用のセンサーノードとそのグラフおよびモジュールのエントリを一貫して無効にしてください。

#### カメラオーバーレイのビルドと有効化

Ubuntu ホストに、必要に応じて `device-tree-compiler` と `cpp` をインストールしてください。**対応する `Linux_for_Tegra` BSP のルート**から以下を実行すると、カーネルを再ビルドせずに、提供されている IMX219 オーバーレイをコンパイルできます：

```bash
L4T_DIR="$PWD"
NV_SRC="$L4T_DIR/source/hardware/nvidia/t23x/nv-public"
CAMERA=tegra234-p3767-camera-p3768-imx219-dual-seeed
BUILD_DIR="$L4T_DIR/camera-overlay-build"
mkdir -p "$BUILD_DIR"

cpp -nostdinc -undef -D__DTS__ -x assembler-with-cpp \
  -I"$NV_SRC/include/platforms" \
  -I"$NV_SRC/include/kernel" \
  -I"$NV_SRC/include/nvidia-oot" \
  -I"$L4T_DIR/source/kernel/kernel-jammy-src/include" \
  "$NV_SRC/overlay/$CAMERA.dts" > "$BUILD_DIR/$CAMERA.pre.dts"
dtc -@ -I dts -O dtb -o "$BUILD_DIR/$CAMERA.dtbo" \
  "$BUILD_DIR/$CAMERA.pre.dts"

# Example for Orin NX 16GB; select the DTB for your module's SKU.
BASE_DTB="$L4T_DIR/kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb"
fdtoverlay -i "$BASE_DTB" -o "$BUILD_DIR/camera-check.dtb" \
  "$BUILD_DIR/$CAMERA.dtbo"
```

`dtc -I dtb -O dts` または `fdtget` で `camera-check.dtb` を調べ、合成されたグラフを確認してください。マージが成功すると、DT の構造とシンボルの解決が確認されますが、電気配線、センサータイミング、ストリーミングは検証されません。マージされたファイルはホスト側での確認用であり、起動時の BSP 設定全体を置き換えるものではありません。

ワークフローに合った適用方法を選択してください：

- **BSP の書き込み：** ビルドした DTBO を `Linux_for_Tegra/kernel/dtb/` に配置し、キャリアボードの `.conf` の `OVERLAY_DTB_FILE` 内にあるカメラのファイル名を置き換えて、そのターゲットの通常の書き込み手順を実行します。ホストの `.conf` を編集するだけでは、書き込み済みのデバイスは変更されません。
- **インストール済みシステム：** DTBO を Jetson の `/boot/` にコピーし、`/boot/extlinux/extlinux.conf` をバックアップしてから、Jetson-IO でカメラを選択します：

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.before-csi
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
sudo /opt/nvidia/jetson-io/jetson-io.py
```

CSI ヘッダーの下にある **Camera IMX219 Dual Seeed** を選択し、設定を保存して再起動します。IMX477 構成を使用する場合は、対応する IMX477 エントリを選択してください。カスタムオーバーレイの場合は、`overlay-name` に一意の値を指定し、Jetson-IO が検出できるように適切な `compatible` と `jetson-header-name` のメタデータを保持してください。ソース内の `Jetson 24pin CSI Connector` という文字列は Jetson-IO のメタデータです。キャリアボードの物理カメラコネクタは 15 ピンです。

**有効な起動エントリを確認してください。** リファレンス BSP では、Jetson-IO は `/boot/extlinux/extlinux.conf` の同じ `LABEL` に `FDT`（対応するボード DTB）と `OVERLAYS`（選択された DTBO のパス）の両方を書き込みます。手動で設定する場合は、そのラベルに対応する `FDT` を明示的に指定してください。`OVERLAYS` 行だけでは適用されない場合があります。既存の `LINUX`、`INITRD`、`APPEND` と必要なカメラ以外のオーバーレイを保持し、復旧用に動作確認済みの起動ラベルを残してください。DTBO を `/boot/` にコピーするだけでは有効になりません。再起動後は、ファイル名に頼らず、以下の手順で稼働中のツリーを確認してください。

#### 稼働中の設定を確認する

これらのコマンドを **Jetson 上で**実行してください。`device-tree-compiler`、`i2c-tools`、`v4l-utils` がない場合はインストールしてください：

```bash
head -n 1 /etc/nv_tegra_release
tr '\0' '\n' < /proc/device-tree/compatible
sudo dtc -I fs -O dts -o /tmp/running-camera.dts /proc/device-tree
grep -nE 'rbpcv2_imx219|tegra_sinterface|lane_polarity|num-channels|num_csi_lanes' \
  /tmp/running-camera.dts

# List adapters without scanning sensor addresses.
i2cdetect -l
for sensor in /sys/bus/i2c/devices/*-0010; do
  [ -e "$sensor" ] || continue
  echo "$sensor"
  readlink -f "$sensor/of_node"
  readlink -f "$sensor/driver"
done

v4l2-ctl --list-devices
for media in /dev/media*; do
  [ -e "$media" ] || continue
  media-ctl -d "$media" -p
done
# Replace video0 with the device identified above.
v4l2-ctl -d /dev/video0 --list-formats-ext
sudo dmesg | grep -Ei 'imx219|imx477|nvcsi|tegra-capture|i2c|pca95'
```

sysfs の `of_node` リンクを使用して、I²C デバイスに対応するマルチプレクサの分岐とコネクタを特定します。プローブ順序を前提とせず、`media-ctl` を使用してメディアエンティティと `/dev/videoN` を対応付けます。IMX477 の場合は、IMX219 の `*-0010` パスではなく `*-001a` を確認します。

NVIDIA Argus GStreamer プラグインがインストールされている場合、このヘッドレステストは列挙されたカメラの1台から120バッファをストリーミングし、利用可能なセンサーモードを表示します：

```bash
gst-launch-1.0 -v nvarguscamerasrc sensor-id=0 num-buffers=120 ! \
  'video/x-raw(memory:NVMM),format=NV12' ! fakesink sync=false
```

他の利用可能な Argus ID でも繰り返し、各ストリームがどの物理カメラから供給されているかを確認します。caps または `sensor-mode` 設定を追加する際は、表示されたモードから解像度とフレームレートを選択します。

| 症状 | 確認事項 |
| --- | --- |
| I²C 上にセンサーが存在しない／プローブに失敗する | 電源を切った状態でのケーブルの向き、電源レール、PWDN／リセット、マルチプレクサの親バス／選択、および正しいセンサードライバーを確認します。パワーダウン状態のセンサーは I²C スキャンに応答しない場合があります。`i2cdetect` に表示されないことだけでは、配線不良の証拠にはなりません。 |
| センサーのプローブは成功するが、ビデオデバイスがない | 有効なセンサー／NVCSI／VI ノード、相互に対応するエンドポイントリンク、ポートインデックスとレーン数の一致を確認します。 |
| ビデオデバイスは存在するが、Argus で開けない | `tegra-camera-platform` のモジュールパス、存在する場合は `devname`、カメラの列挙、および `journalctl -u nvargus-daemon -b` を確認します。 |
| キャプチャがタイムアウトする、または破損したフレームが生成される | モードごとのインターフェース、レーンの極性、レーン数、センサーのクロック／タイミング、およびケーブルの状態を確認します。 |
| 再起動後も古いカメラ構成が残る | 選択された extlinux の `LABEL`、その `FDT`／`OVERLAYS`、および稼働中のデバイスツリーを確認します。競合するカメラ構成を起動設定から削除します。 |

## RTC

RTC はリアルタイムクロックの略です。メインのシステムクロックとは独立して現在の日時を保持する時計です。RTC は、デバイスの電源が切れている間も正確な時刻を維持するために、コンピューター、組み込みシステム、その他の電子機器で一般的に使用されます。継続的に動作し、電源のオン・オフを通じて日時情報を保持できるよう、多くの場合は小型バッテリーで駆動されます。

### 接続の概要

<Tabs>
<TabItem value="Method 1" label="方法 1">

以下に示すように、**3V CR1220 コイン電池**をボード上の RTC ソケットに接続します。電池の**プラス（+）**側が上を向いていることを確認してください。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell-back.gif" alt="reComputer J401 の背面パネルにコイン電池を接続"/></div>

</TabItem>

<TabItem value="Method 2" label="方法 2">

以下に示すように、**JST コネクタ付き 3V CR2302 コイン電池**をボード上の2ピン 1.25mm JST ソケットに接続します：

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell.gif" alt="reComputer J401 にコイン電池を接続"/></div>

</TabItem>
</Tabs>

### 使用方法

- **ステップ 1：** 上記のように RTC バッテリーを接続します。

- **ステップ 2：** reComputer Industrial の電源を入れます。

- **ステップ 3：** Ubuntu デスクトップの右上にあるドロップダウンメニューをクリックし、`Settings > Date & Time` に移動します。Ethernet ケーブルでネットワークに接続し、**Automatic Date & Time** を選択して日時を自動的に取得します。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png" alt="reComputer J401 インターフェース試験の使用ステップ 13"/></div>

:::note
Ethernet 経由でインターネットに接続していない場合は、ここで日時を手動で設定できます。
:::

- **ステップ 4：** ターミナルウィンドウを開き、以下のコマンドを実行してハードウェアクロックの時刻を確認します。

```sh
sudo hwclock
```

以下のような出力が表示されますが、日時は正しくありません。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-RTC.png" alt="reComputer J401 でのリアルタイムクロックの設定またはテスト"/></div>

- **ステップ 5：** 以下のコマンドを入力して、ハードウェアクロックの時刻を現在のシステムクロックの時刻に合わせます。

```sh
sudo hwclock --systohc
```

- **ステップ 6：** インターネットから時刻を取得しないように、接続されている Ethernet ケーブルをすべて取り外し、ボードを再起動します。

```sh
sudo reboot
```

- **ステップ 7：** ハードウェアクロックの時刻を確認し、デバイスの電源を切っても日時が維持されていることを確認します。

- **ステップ 8：** 好みのテキストエディターを使用して、新しいシェルスクリプトを作成します。ここでは **vi** テキストエディターを使用します。

```sh
sudo vi /usr/bin/hwtosys.sh 
```

- **ステップ 9：** **i** を押して**挿入モード**に入り、以下の内容をファイル内にコピーして貼り付けます。

```sh
#!/bin/bash

sudo hwclock --hctosys
```

- **ステップ 10：** スクリプトを実行可能にします。

```sh
sudo chmod +x /usr/bin/hwtosys.sh 
```

- **ステップ 11：** systemd ファイルを作成します。

```sh
sudo nano /lib/systemd/system/hwtosys.service 
```

- **ステップ 12：** ファイル内に以下を追加します。

```sh
[Unit]
Description=Change system clock from hardware clock

[Service]
ExecStart=/usr/bin/hwtosys.sh

[Install]
WantedBy=multi-user.target
```

- **ステップ 13：** systemctl デーモンを再読み込みします。

```sh
sudo systemctl daemon-reload 
```

- **ステップ 14：** 新しく作成したサービスを起動時に開始するよう有効化し、サービスを開始します。

```sh
sudo systemctl enable hwtosys.service
sudo systemctl start hwtosys.service
```

- **ステップ 15：** スクリプトが systemd サービスとして起動し、実行されていることを確認します。

```sh
sudo systemctl status hwtosys.service
```

- **ステップ 16：** ボードを再起動し、システムクロックがハードウェアクロックと同期していることを確認します。

## ファン制御

nvfancontrol は、ユーザー空間で動作するファン速度制御デーモンです。nvfancontrol 設定ファイル内の温度とファン速度の対応表に基づいて、ファン速度を管理します。

nvfancontrol サービスには、Tmargin、キックスタート PWM、ファンプロファイル、ファン制御、ファンガバナーなどの基本要素があります。これらはすべて、ユーザーの好みに応じて設定ファイルから設定できます。この章では、以下の各セクションでそれぞれを説明します。

:::note
nvfancontrol.conf を変更する場合は、必ず[こちら](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)を読んでください。
:::

### 使用方法

<Tabs>
<TabItem value="Method 1" label="方法 1">

- **ステップ 1：** nvfancontrol の systemd サービスを停止します。

```
sudo systemctl stop nvfancontrol
```

- **ステップ 2：** nvfancontrol.conf を変更します。

```
vi /etc/nvfancontrol.conf 
```

:::note
nvfancontrol.conf を変更した後、`Ese` と `:q` を入力して終了します。
:::

- **ステップ 3：** ステータスファイルを削除します。

```
sudo rm /var/lib/nvfancontrol/status
```

- **ステップ 4：** nvfancontrol の systemd サービスを再起動します。

```
sudo systemctl restart nvfancontrol
```

</TabItem>

<TabItem value="Method 2" label="方法 2">

- **ステップ 1：**  root モードに入ります。

```
sudo -i
```

- **ステップ 2：**  nvfancontrol の systemd サービスを停止します。

```
sudo systemctl stop nvfancontrol
```

- **ステップ 3：**  PWM 値を変更します。

```
echo 100 > /sys/devices/platform/pwm-fan/hwmon/hwmon3/pwm1
```

:::note
値が大きいほどファンの回転速度は速くなります。PWM 値は 0～255 の範囲にしてください。**hwmon3** が使用環境のパスとは限らないため、実際のパスを確認してください。
:::

- **ステップ 4：**  回転数を確認します。

```
cat /sys/class/hwmon/hwmon0/rpm
```

</TabItem>
</Tabs>

## GPIO

**40ピンヘッダーの詳細を以下に示します：**

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>ヘッダーピン</th>
  <th>モジュールピン名</th>
  <th>モジュールピン</th>
  <th>SoC ピン名</th>
  <th>デフォルトの用途</th>
  <th>代替機能</th>
</tr>
</thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>メイン 3.3V 電源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>メイン 5.0V 電源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>I2C #1 データ</td>
      <td>-</td>
    </tr>
    <tr>
      <td>4</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>メイン 5.0V 電源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>I2C #1 クロック</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>7</td>
      <td>GPIO09</td>
      <td>211</td>
      <td>AUD_MCLK</td>
      <td>GPIO</td>
      <td>オーディオマスタークロック</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>UART #1 送信</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>9</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>UART #1 受信</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>11</td>
      <td>UART1_RTS*</td>
      <td>207</td>
      <td>UART1_RTS</td>
      <td>GPIO</td>
      <td>UART #2 送信要求</td>
    </tr>
    <tr>
      <td>12</td>
      <td>I2S0_SCLK</td>
      <td>199</td>
      <td>DAP5_SCLK</td>
      <td>GPIO</td>
      <td>オーディオ I2S #0 クロック</td>
    </tr>
    <tr>
      <td>13</td>
      <td>SPI1_SCK</td>
      <td>106</td>
      <td>SPI3_SCK</td>
      <td>GPIO</td>
      <td>SPI #1 シフトクロック</td>
    </tr>
    <tr>
      <td>14</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>15</td>
      <td>GPIO12</td>
      <td>218</td>
      <td>TOUCH_CLK</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>16</td>
      <td>SPI1_CSI1*</td>
      <td>112</td>
      <td>SPI3_CS1</td>
      <td>GPIO</td>
      <td>SPI #1 チップセレクト #1</td>
    </tr>
    <tr>
      <td>17</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>18</td>
      <td>SPI1_CSI0*</td>
      <td>110</td>
      <td>SPI3_CS0</td>
      <td>GPIO</td>
      <td>SPI #0 チップセレクト #0</td>
    </tr>
    <tr>
      <td>19</td>
      <td>SPI0_MOSI</td>
      <td>89</td>
      <td>SPI1_MOSI</td>
      <td>GPIO</td>
      <td>SPI #0 マスター出力/スレーブ入力</td>
    </tr>
    <tr>
      <td>20</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>21</td>
      <td>SPI0_MISO</td>
      <td>93</td>
      <td>SPI1_MISO</td>
      <td>GPIO</td>
      <td>SPI #0 マスター入力/スレーブ出力</td>
    </tr>
    <tr>
      <td>22</td>
      <td>SPI1_MISO</td>
      <td>108</td>
      <td>SPI3_MISO</td>
      <td>GPIO</td>
      <td>SPI #1 マスター入力/スレーブ出力</td>
    </tr>
    <tr>
      <td>23</td>
      <td>SPI0_SCK</td>
      <td>91</td>
      <td>SPI1_SCK</td>
      <td>GPIO</td>
      <td>SPI #0 シフトクロック</td>
    </tr>
    <tr>
      <td>24</td>
      <td>SPI0_CS0*</td>
      <td>95</td>
      <td>SPI1_CS0</td>
      <td>GPIO</td>
      <td>SPI #0 チップセレクト #0</td>
    </tr>
    <tr>
      <td>25</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>26</td>
      <td>SPI0_CS1*</td>
      <td>97</td>
      <td>SPI1_CS1</td>
      <td>GPIO</td>
      <td>SPI #0 チップセレクト #1</td>
    </tr>
    <tr>
      <td>27</td>
      <td>I2C0_SDA</td>
      <td>187</td>
      <td>GEN2_I2C_SDA</td>
      <td>I2C #0 データ</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>28</td>
      <td>I2C0_SCL</td>
      <td>185</td>
      <td>GEN2_I2C_SCL</td>
      <td>I2C #0 クロック</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>29</td>
      <td>GPIO01</td>
      <td>118</td>
      <td>SOC_GPIO41</td>
      <td>GPIO</td>
      <td>汎用クロック #0</td>
    </tr>
    <tr>
      <td>30</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>31</td>
      <td>GPIO11</td>
      <td>216</td>
      <td>SOC_GPIO42</td>
      <td>GPIO</td>
      <td>汎用クロック #1</td>
    </tr>
    <tr>
      <td>32</td>
      <td>GPIO07</td>
      <td>206</td>
      <td>SOC_GPIO44</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>33</td>
      <td>GPIO13</td>
      <td>228</td>
      <td>SOC_GPIO54</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>34</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>35</td>
      <td>I2S0_FS</td>
      <td>197</td>
      <td>DAP5_FS</td>
      <td>GPIO</td>
      <td>オーディオ I2S #0 フィールド選択</td>
    </tr>
    <tr>
      <td>36</td>
      <td>UART1_CTS*</td>
      <td>209</td>
      <td>UART1_CTS</td>
      <td>GPIO</td>
      <td>UART #1 送信許可</td>
    </tr>
    <tr>
      <td>37</td>
      <td>SPI1_MOSI</td>
      <td>104</td>
      <td>SPI3_MOSI</td>
      <td>GPIO</td>
      <td>SPI #1 マスター出力/スレーブ入力</td>
    </tr>
    <tr>
      <td>38</td>
      <td>I2S0_DIN</td>
      <td>195</td>
      <td>DAP5_DIN</td>
      <td>GPIO</td>
      <td>オーディオ I2S #0 データ入力</td>
    </tr>
    <tr>
      <td>39</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>40</td>
      <td>I2S0_DOUT</td>
      <td>193</td>
      <td>DAP5_DOUT</td>
      <td>GPIO</td>
      <td>オーディオ I2S #0 データ出力</td>
    </tr>
  </tbody>
</table>
</div>

### UART

UART は汎用非同期送受信器の略です。2つのデバイス間でシリアル通信を行うための通信プロトコルです。UART 通信では、データ送信用（TX）とデータ受信用（RX）の2本のピンを使用します。非同期方式であるため、デバイス間でクロック信号を共有せずにデータを送信します。UART は、マイクロコントローラーやセンサー、異なる電子デバイス間の通信など、さまざまな用途で一般的に使用されます。

#### 接続概要

UART インターフェースは以下のピンを使用します。また、J401 の別の UART インターフェースを使用することもできます：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>ヘッダーピン</th>
      <th>モジュールピン名</th>
      <th>モジュールピン</th>
      <th>SoC ピン名</th>
      <th>デフォルトの用途</th>
      <th>代替機能</th>
    </tr>
  </thead>
  <tbody>
<tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>UART #1 送信</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>UART #1 受信</td>
      <td>GPIO</td>
    </tr>
  </tbody>
</table>
</div>
以下のように J401 を UART で TTL に接続します：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>J401 ヘッダーピン</th>
      <th> 用途</th>
      <th>USB-TTL 変換器</th>
      <th>用途</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>6</td>
      <td>グランド</td>
      <td>GND</td>
      <td>グランド</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>U_RX</td>
      <td>UART_RX</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>U_TX</td>
      <td>UART_TX</td>
    </tr>
  </tbody>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-UART-connect.gif" alt="reComputer J401 の UART 接続セットアップ"/></div>

#### 使用方法

- **ステップ 1：** Windows ノートパソコンに [PuTTy](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html) をインストールし、以下のように PuTTy を設定します：

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-windows-uart-set.png" alt="reComputer J401 向けの Windows UART ターミナル設定"/></div>

- **ステップ 2：** Jetson に PuTTy をインストールし、ターミナルを開いて（ALT+Ctrl+T）、以下のコマンドを入力します。

```
sudo apt install putty
```

- **ステップ 3：** Windows の PuTTy から Jetson に「こんにちは、Linux」を送信し、Jetson の PuTTy から Windows に「こんにちは、Windows」を送信します。

:::note
ボーレートが 115200 に設定されていることを確認してください。
:::

結果は以下のとおりです：

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-uart-result.gif" alt="reComputer J401 での UART 通信結果"/></div>

### I2C

I2C は集積回路間通信の略です。システム内の複数の集積回路間で通信を可能にする、広く使用されているシリアル通信プロトコルです。I2C は、データ用（SDA）とクロック用（SCL）の2本の双方向ラインを使用します。I2C バスに接続されたデバイスはマスターまたはスレーブとして動作でき、複数のデバイスが互いに通信できます。I2C は、そのシンプルさと柔軟性、組み込みシステムや電子デバイス内のセンサー、メモリチップ、その他の周辺機器など、さまざまなデバイスを接続できることから広く利用されています。

#### 接続概要

I2C インターフェースは以下のピンを使用します。また、J401 の別の I2C インターフェースを使用することもできます：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>ヘッダーピン</th>
      <th>モジュールピン名</th>
      <th>モジュールピン</th>
      <th>SoC ピン名</th>
      <th>デフォルトの用途</th>
      <th>代替機能</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>メイン 5.0V 電源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>I2C #1 データ</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>I2C #1 クロック</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>グランド</td>
      <td>-</td>
    </tr>
    </table>
</div>

以下のように J401 を [Grove 3軸デジタル加速度センサー](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer-1-5g.html)に I2C で接続します：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>J401</th>
      <th>用途</th>
      <th>Grove 3軸デジタル加速度センサー</th>
      <th>用途</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>5V 電源</td>
      <td>Vcc</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>SDA</td>
      <td>I2C_SDA</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>SCL</td>
      <td>I2C_SCL</td>
    </tr>
        <tr>
      <td>6</td>
      <td>グランド</td>
      <td>GND</td>
      <td>グランド</td>
    </tr>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-connect.gif" alt="reComputer J401 の I2C 接続セットアップ"/></div>

#### テスト

ターミナルを開いて（ALT+Ctrl+T）、以下のコマンドを入力します：

```
i2cdetect -y -r 7
```

:::note
コマンド ```i2cdetect -y -r x``` のチャンネルは、環境によって異なる場合があります。
:::

以下のような結果が表示されます。I2C に接続する前はチャンネル 7 に I2C デバイスが検出されませんでしたが、接続後はアドレス 0x19 の I2C デバイスが検出されました：

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-test.png" alt="reComputer J401 の I2C テストコマンド出力"/></div>

:::info
汎用 IO ピンを論理制御に使用する場合は、[こちらの Wiki](/ja/reComputer_Jetson_GPIO)を参照してください。
:::


## CAN

reComputer J401 シリーズは CAN インターフェースを備えており、CAN 信号は SOM から TTL/CMOS レベルで直接出力されます。これは非標準の差動信号であり、標準 CAN バスに接続するには外部 CAN トランシーバーが必要です。CAN FD フレーム形式に対応し、データ長の拡張と高速なデータ転送が可能なため、産業オートメーション、ロボット工学、自動車の試作など、信頼性の高いリアルタイム通信を必要とする用途に適しています。


#### 接続の概要

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.jpg" alt="reComputer J401 の CAN インターフェイス接続概要"/></div>


#### 使用方法

**ステップ 1.** can0 を設定して有効にします：

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```

**ステップ 2.** 通信テストを行います。ターミナルを開いて信号を受信します。
```bash
candump can0
```
**ステップ 3.** 別のターミナルを開いて信号を送信します。
```bash
cansend can0 123#abcdabcd
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.png" alt="reComputer J401 での CAN インターフェイスの使用またはテスト"/></div>

#### CAN FD

**ステップ 1.** can0 を設定して有効にします：
```bash
# Install can-utils Tools 
sudo apt update && sudo apt install can-utils -y

# Enable CAN0 interface (FD mode, 5Mbps data segment rate) 
sudo ip link set can0 up type can bitrate 500000 dbitrate 2000000 fd on
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd1.png" alt="データセグメントレート 5Mbps で CAN0 を FD モードで有効化"/></div>

**ステップ 2.** 別のターミナルを開いて信号を送信します。
```bash
cansend can0 123#1122334455667788
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd2.png" alt="データセグメントレート 5Mbps での CAN0 FD モードの確認"/></div>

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
