---
description: 'reComputer Super のインターフェース：CSI、USB、M.2 Key M および E、Mini PCIe、RTC、Ethernet、LED、ファン、CAN。ピン配置、配線、動作確認済みコマンド。'
title: reComputer Super のハードウェアとインターフェースの使用方法
keywords:
  - reComputer Super
  - インターフェースの使用方法
  - Jetson
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super2.webp
slug: /recomputer_jetson_super_hardware_interfaces_usage
last_update:
  date: 11/06/2026
  author: Zibo
createdAt: '2025-05-29'
updatedAt: '2026-11-09'
url: https://wiki.seeedstudio.com/ja/recomputer_jetson_super_hardware_interfaces_usage/
---

<div align="center">
  <img alt="reComputer Super, bare carrier board beside the assembled unit showing the front ports" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super.png"/>  
</div>

reComputer Super には、4 つの MIPI CSI カメラポート、USB 3.2 および USB 2.0 Type-C、M.2 Key M および Key E、Mini PCIe、RTC、CAN、Ethernet、40 ピン拡張ヘッダーが搭載されています。以下の各セクションでは、各インターフェースの接続方法と、動作を確認するためのコマンドまたは確認方法を説明します。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Super-Bundle.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
</a></div>

## CSI カメラ

reComputer Super は、画像や動画の撮影用に標準の MIPI CSI カメラを 4 台サポートしています。以下の手順に従ってカメラを接続し、テストしてください。

### ハードウェアの接続

<div align="center">
  <img alt="MIPI CSI camera ribbon connected to the CSI slot inside the reComputer Super enclosure" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/sci.jpg"/>  
</div>

**ステップ 1.** reComputer Super の電源を切り、背面カバーを開きます。

**ステップ 2.** MIPI CSI カメラを reComputer Super ボードの適切な CSI ポートに接続します。

**ステップ 3.** カメラを固定し、接続が確実であることを確認します。

### 使用方法

:::note
CSI カメラを使用する前に、必要なカメラドライバーを含むバージョンの JetPack がインストールされていることを確認してください。
:::

:::info
**対象バージョン：** 以下のコマンドは、JetPack 6.x のカメラおよび GPIO ツールの構成に従っています。NVIDIA は後のリリースでカメラスタックの一部を変更したため、JetPack 7.2 では実行前に `nvgstcapture-1.0` がインストールされていることを確認してください。バイナリがない場合は、代わりに `gst-launch-1.0` と `nvarguscamerasrc` を使用してセンサーを動作させてください。
:::

**ステップ 1.** カメラがシステムに認識されているか確認します：

```bash
ls /dev/video*
```

**ステップ 2.** （任意）動画ユーティリティがまだインストールされていない場合は、インストールします：

```bash
sudo apt install v4l-utils
```

**ステップ 3.** 以下のコマンドを使用してカメラを起動し、映像ストリームを表示します：

```bash
nvgstcapture-1.0 --sensor-id=0
```

:::info
複数のカメラがある場合は、`--sensor-id` を適切な値に変更してください。
:::

<div align="center">
  <img alt="CSI camera preview window on the reComputer Super desktop" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/csi.png"/>
</div>

### 開発者向け CSI 設定

以下のリファレンスは、`recomputer-orin-super-j401.conf` を使用する **Seeed JetPack 6.2 / L4T 36.4.3** BSP です。コネクターの対応関係は、Super J401 v1.0 の回路図および [Linux_for_Tegra の課題 #62](https://github.com/Seeed-Studio/Linux_for_Tegra/issues/62) に記載された JetPack 7.2 / L4T R39.2.0 での観察結果とも一致しています。インストール済みの BSP に対応するソースからオーバーレイをビルドしてください。これは、36.4.3 の DTBO を JetPack 7.2 で再利用できることを意味するものではありません。

#### ボード設定とソースファイル

以下のパスは、展開した Seeed BSP の `Linux_for_Tegra/` からの相対パスです：

| 項目 | ファイルまたは設定 |
| --- | --- |
| 書き込み対象 | `recomputer-orin-super-j401.conf`（ターゲット名：`recomputer-orin-super-j401`） |
| ベース DTB の例、Orin NX 16GB | `kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer-super.dtb` |
| デフォルトのカメラオーバーレイ | `OVERLAY_DTB_FILE` 内の `tegra234-p3767-camera-p3768-imx219-quad-seeed.dtbo` |
| ボード DTS | `source/hardware/nvidia/t23x/nv-public/nv-platform/tegra234-j401-p3768-0000+p3767-recomputer-super-common.dts` |
| カメラオーバーレイのソース | `source/hardware/nvidia/t23x/nv-public/overlay/tegra234-p3767-camera-p3768-imx219-quad-seeed.dts` |

この `.conf` は `p3768-0000-p3767-0000-a0.conf` を読み込み、モジュール SKU に対応する Super の `DTB_FILE` を選択し、それに応じて `TBCDTB_FILE` を設定します。また、Super J401 のピンマルチプレクサー／パッド電圧ファイルも選択します。通常の [2 カメラ用 J401 ターゲット](/ja/J401_carrierboard_Hardware_Interfaces_Usage#開発者向け-CSI-設定)ではなく、このキャリアボードのターゲットを使用してください。4 カメラ用オーバーレイを選択するだけでは、キャリアボードの設定は選択されません。

#### 物理コネクターと CSI の対応関係

4 つの 15 ピンコネクターは、それぞれ **2 本の CSI データレーン**を備えています。4 カメラとは 4 台の独立したカメラを意味し、コネクターごとに 4 レーンあるという意味ではありません。コネクターの参照情報は、[Super J401 v1.0 回路図](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)の 17～18 ページに記載されています。

| コネクター | CSI / DT モジュール | `tegra_sinterface` | `port-index` | `lane_polarity` | PWDN コントローラー / ライン |
| --- | --- | --- | --- | --- | --- |
| J12 | CSI0 / `module0` | `serial_a` | `0` | `"6"` | Tegra メイン GPIO `H,6` |
| J9 | CSI1 / `module1` | `serial_b` | `1` | `"6"` | `seeed_io_exp`、オフセット `4`（`CSI1_PWDN`） |
| J24 | CSI2 / `module2` | `serial_c` | `2` | 未指定 | Tegra メイン GPIO `AC,0` |
| J23 | CSI3 / `module3` | `serial_d` | `3` | 未指定 | `seeed_io_exp`、オフセット `0`（`CSI3_PWDN`） |

各センサーモードで `num_lanes = "2"` を使用し、センサー、NVCSI 入力、VI の各エンドポイントで `bus-width = <2>` を使用します。リファレンスでは A/B に `lane_polarity = "6"` を設定し、C/D ではそのプロパティを省略しています。A/B の極性設定をすべてのポートにコピーしないでください。

#### I²C マルチプレクサー、電源制御、カメラ番号

デフォルトの IMX219 センサーはすべてアドレス `0x10` を使用し、GPIO で制御される 2 つの I²C マルチプレクサーによって分離されています：

| コネクター | `/bus@0/` 以下のセンサーノード | 4 カメラ用オーバーレイの `devname` | `devnode` の目安 |
| --- | --- | --- | --- |
| J12 / CSI0 | `cam_i2cmux/i2c@0/rbpcv2_imx219_a@10` | `imx219 12-0010` | `video3` |
| J9 / CSI1 | `cam_i2cmux2/i2c@0/rbpcv2_imx219_b@10` | `imx219 10-0010` | `video1` |
| J24 / CSI2 | `cam_i2cmux/i2c@1/rbpcv2_imx219_c@10` | `imx219 11-0010` | `video2` |
| J23 / CSI3 | `cam_i2cmux2/i2c@1/rbpcv2_imx219_d@10` | `imx219 9-0010` | `video0` |

- `cam_i2cmux` は親として `&cam_i2c`（`i2c@3180000`）を使用し、`&gpio_aon TEGRA234_AON_GPIO(CC, 3)` によって選択されます。
- `cam_i2cmux2` は親として `&gen2_i2c`（`i2c@c240000`）を使用し、`&seeed_io_exp 1`（`CAM_MUX1_SEL`）によって選択されます。
- `seeed_io_exp` は `/bus@0/i2c@3160000/io_exp@38` で、互換文字列は `nxp,pca9554`、アドレスは `0x38` です。そのライン 4 と 0 は CSI1 と CSI3 の PWDN を制御します。このエキスパンダーに障害が発生すると、2 つ目のマルチプレクサーとこれらのセンサーの両方に影響する可能性があります。

リファレンスでは、マルチプレクサー選択とセンサーの `reset-gpios` 指定子に `GPIO_ACTIVE_HIGH` を使用しています。例えば、以下は独立したオーバーレイではなく、**既存の CSI1 センサーノード内のリセットプロパティ**です：

```dts
reset-gpios = <&seeed_io_exp 4 GPIO_ACTIVE_HIGH>;
```

Tegra GPIO マクロは、コントローラーを基準とする DT オフセット（`H,6` = 62、`AC,0` = 160、AON `CC,3` = 19）を符号化します。これらは Linux の `gpiochip` ラインオフセットではありません。これらの番号でセンサーラインを制御するのではなく、`gpioinfo` を使用して名前と所有状況を確認してください。

:::note
表の Linux I²C 番号は、4 カメラ用オーバーレイで想定される `devname` の値であり、課題 #62 と一致しています。実行中の BSP で確認してください。これらはマルチプレクサーの子インデックスではありません。`devnode` 文字列は目安であり、`/dev/videoN` の列挙を保証するものではありません。Argus の `sensor-id` はカメラの列挙順に従い（リファレンスのモジュール順は A、B、C、D）、センサーが欠けていると使用可能なインデックスが変わることがあります。I²C バス番号やビデオデバイス番号から Argus ID を推測しないでください。
:::

#### 4 カメラ用デバイスツリーの調整

4 カメラ用オーバーレイには、4 つのセンサーノード、センサーモード、NVCSI/VI グラフ、カメラモジュールが含まれています。各カメラについて、センサー出力 ↔ NVCSI 入力および NVCSI 出力 ↔ VI 入力の `remote-endpoint` リンクが相互に参照するようにしてください。コネクター表の `port-index` をセンサー、NVCSI 入力、VI の各エンドポイントに適用し、すべての `modeN` のインターフェースと極性を一貫して更新します。

完全な構成では、VI と NVCSI に `num-channels = <4>`、`tegra-camera-platform/num_csi_lanes = <8>` を使用します。`modules/moduleN/drivernode0/sysfs-device-tree` をセンサーパスに、`devname` を実際の I²C デバイスに合わせてください。カスタム構成からカメラを削除する場合は、そのセンサー、グラフ、モジュールの各エントリーを一貫して無効にしてください。

同じソースディレクトリには、`tegra234-p3767-camera-p3768-imx477-quad-seeed.dts` と `tegra234-p3767-camera-p3768-imx219-imx477-quad-seeed.dts` も用意されています。対応する完全な構成とそのセンサーモード表を出発点として使用してください。カスタムセンサーには、グラフに加えて、ドライバー、クロック／電源／リセットの設定、有効なピクセルタイミングが必要です。デフォルトの IMX219 カメラオーバーレイを置き換え、同じポートに競合するセンサー構成を重ねて適用しないでください。HDMI やその他のシステムオーバーレイは維持してください。

#### カメラオーバーレイのビルドと有効化

Ubuntu ホストに、必要に応じて `device-tree-compiler` と `cpp` をインストールします。**対応する `Linux_for_Tegra` BSP のルート**から以下を実行すると、カーネルを再ビルドせずに付属の IMX219 オーバーレイをコンパイルできます：

```bash
L4T_DIR="$PWD"
NV_SRC="$L4T_DIR/source/hardware/nvidia/t23x/nv-public"
CAMERA=tegra234-p3767-camera-p3768-imx219-quad-seeed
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
BASE_DTB="$L4T_DIR/kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer-super.dtb"
fdtoverlay -i "$BASE_DTB" -o "$BUILD_DIR/camera-check.dtb" \
  "$BUILD_DIR/$CAMERA.dtbo"
```

`dtc -I dtb -O dts` または `fdtget` で `camera-check.dtb` を調べ、合成されたグラフを確認します。マージが成功すると DT の構造とシンボルの解決が確認されますが、電気配線、センサーのタイミング、ストリーミングは検証されません。マージされたファイルはホスト側での確認用であり、起動時の BSP 設定全体を置き換えるものではありません。

ワークフローに合ったデプロイ方法を選択してください：

- **BSP の書き込み：** ビルドした DTBO を `Linux_for_Tegra/kernel/dtb/` に配置し、キャリアの `.conf` の `OVERLAY_DTB_FILE` にあるカメラのファイル名を置き換えて、対象デバイスの通常の書き込み手順を実行します。ホストの `.conf` を編集するだけでは、書き込み済みのデバイスは変更されません。
- **インストール済みのシステム：** DTBO を Jetson の `/boot/` にコピーし、`/boot/extlinux/extlinux.conf` をバックアップしてから、Jetson-IO でカメラを選択します：

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.before-csi
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
sudo /opt/nvidia/jetson-io/jetson-io.py
```

CSI ヘッダーの下にある **Camera IMX219 Quad Seeed** を選択し、設定を保存して再起動します。IMX477 の構成を使用する場合は、対応する IMX477 の項目を選択します。カスタムオーバーレイでは、`overlay-name` に一意の値を指定し、Jetson-IO が検出できるように適切な `compatible` と `jetson-header-name` のメタデータを保持します。ソースの `Jetson 24pin CSI Connector` という文字列は Jetson-IO のメタデータです。キャリアの物理カメラコネクタは 15 ピンです。

**有効な起動エントリを確認します。** リファレンス BSP では、Jetson-IO は `/boot/extlinux/extlinux.conf` の同じ `LABEL` に `FDT`（対応するボードの DTB）と `OVERLAYS`（選択した DTBO のパス）の両方を書き込みます。手動で設定する場合は、そのラベルに対応する `FDT` を明示的に指定してください。`OVERLAYS` 行だけでは適用されない場合があります。既存の `LINUX`、`INITRD`、`APPEND` と必要なカメラ以外のオーバーレイを保持し、復旧用に動作確認済みの起動ラベルを残してください。DTBO を `/boot/` にコピーするだけでは有効になりません。再起動後は、ファイル名に頼らず、以下の手順で稼働中のデバイスツリーを確認してください。

#### 稼働中の設定を確認する

これらのコマンドを **Jetson 上で**実行します。`device-tree-compiler`、`i2c-tools`、`v4l-utils` がない場合はインストールしてください：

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

sysfs の `of_node` リンクを使用して、I²C デバイスに対応するマルチプレクサの分岐とコネクタを特定します。プローブ順序を前提にせず、`media-ctl` でメディアエンティティと `/dev/videoN` の対応を確認してください。IMX477 の場合は、IMX219 の `*-0010` パスではなく `*-001a` を確認します。

NVIDIA Argus GStreamer プラグインがインストールされている場合、このヘッドレステストは列挙されたカメラの 1 つから 120 個のバッファをストリーミングし、利用可能なセンサーモードを表示します：

```bash
gst-launch-1.0 -v nvarguscamerasrc sensor-id=0 num-buffers=120 ! \
  'video/x-raw(memory:NVMM),format=NV12' ! fakesink sync=false
```

利用可能な他の Argus ID でも繰り返し、各ストリームがどの物理カメラから供給されているか確認します。caps または `sensor-mode` 設定を追加する際は、表示されたモードから解像度とフレームレートを選択してください。

| 症状 | 確認事項 |
| --- | --- |
| I²C 上にセンサーが表示されない／プローブに失敗する | 電源を切った状態でのケーブルの向き、電源レール、PWDN／リセット、マルチプレクサの親と選択、および正しいセンサードライバーを確認します。パワーダウン状態のセンサーは I²C スキャンに応答しない場合があります。`i2cdetect` に表示されないだけでは、配線不良の証拠にはなりません。 |
| センサーのプローブは成功するが、ビデオデバイスがない | 有効なセンサー／NVCSI／VI ノード、相互のエンドポイントリンク、一致するポートインデックスとレーン数を確認します。 |
| ビデオデバイスは存在するが、Argus で開けない | `tegra-camera-platform` のモジュールパス、存在する場合は `devname`、カメラの列挙、および `journalctl -u nvargus-daemon -b` を確認します。 |
| キャプチャがタイムアウトする、または破損したフレームが生成される | モードごとのインターフェース、レーンの極性、レーン数、センサーのクロック／タイミング、およびケーブルの状態を確認します。 |
| 再起動後も古いカメラ構成が残る | 選択された extlinux の `LABEL`、その `FDT`／`OVERLAYS`、および稼働中のデバイスツリーを確認します。起動設定から競合するカメラ構成を削除してください。 |

---

## USB

reComputer Super には、合計 4 つの USB 3.2 ポートと、デバッグ用の USB 2.0 Type-C ポートが 1 つあります。

### USB 3.2 ポート

Jetson のターミナルで `watch -n 1 lsusb -tv` を入力すると、USB ポートを確認できます。USB デバイスを接続すると、そのポートの詳細情報がここに表示されます。

<div align="center">
  <img alt="watch lsusb output listing the USB devices attached to the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/usb_lsusb.png"/>
</div>

また、`dd` コマンドを使用して USB ストレージデバイスの読み取り速度と書き込み速度をテストできます：

- **読み取り：**

  ```bash
  sudo dd if=/dev/sda of=/dev/null bs=1024M count=5 iflag=direct
  ```

 <div align="center">
  <img alt="dd read test output measuring read speed from a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_read.png"/>
</div>

- **書き込み：**

  ```bash
  sudo dd if=/dev/zero of=/dev/sda bs=1024M count=5 conv=fdatasync
  ```

<div align="center">
  <img alt="dd write test output measuring write speed to a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_w.png"/>
</div>

### USB 2.0 Type-C ポート

このシリアルポートを USB-C データケーブルで接続すると、PC 側で入出力のデバッグ情報を監視できます。

**ステップ1.** スイッチをデバッグモードに切り替えます。

<div align="center">
  <img alt="Debug and flash mode switch on the reComputer Super set to debug mode" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug.jpg"/>
</div>

**ステップ2.** USB データケーブルで PC を接続し、PC に [CP210X ドライバー](https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers?tab=downloads)をダウンロードします。

<div align="center">
  <img alt="Silicon Labs CP210x VCP driver download page" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/download_driver.png"/>
</div>

**ステップ3.** USB データケーブルで PC を接続し、ダウンロードしたファイルを展開して、PC にドライバーをインストールします。

<div align="center">
  <img alt="CP210xVCPInstaller_x64.exe selected in the extracted driver folder" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/install_driver.png"/>
</div>

**ステップ4.** Windows PC でデバイスマネージャーを開き、reComputer Super に割り当てられた COM ポート番号を確認します。"Ports (COM & LPT)" の下に "Silicon Labs CP210x USB to UART Bridge (COMX)" と表示されます。X は COM ポート番号です。

<div align="center">
  <img alt="Windows Device Manager showing the CP210x COM port under Ports" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug1.png"/>
</div>

**ステップ5.** シリアルポートツールを開き（ここでは MobaXterm を例として使用します）、新しいセッションを作成します。

<div align="center">
  <img alt="MobaXterm main window with the recent sessions list, including COM3" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png"/>
</div>

**ステップ6.** Serial ツールを選択します。

<div align="center">
  <img alt="MobaXterm session type chooser with Serial highlighted" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png"/>
</div>

**ステップ7.** 対応するシリアルポートを選択し、ボーレートを 115200 に設定して "OK" をクリックします。

<div align="center">
  <img alt="MobaXterm serial settings with the COM port and 115200 baud rate chosen" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/3.png"/>
</div>

**ステップ8.** ユーザー名とパスワードを使用して reComputer Super にログインします。

<div align="center">
  <img alt="Serial console logged into the reComputer Super through the debug port" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4.png"/>
</div>

## M.2 Key M

M.2 Key M は高速ソリッドステートドライブ（SSD）向けに設計されたインターフェースで、超高速のデータ転送を実現し、高性能なアプリケーションに最適です。

### 対応 SSD は以下のとおりです

- [128GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### ハードウェア接続

<div align="center">
  <img alt="NVMe SSD seated in the M.2 Key M slot on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd.jpg"/>  
</div>

### 使用方法

Jetson デバイスでターミナルを開き、以下のコマンドを入力して SSD の読み取り速度と書き込み速度をテストします。

```bash
#create a blank test file first
sudo touch /ssd/test
dd if=/dev/zero of=/home/seeed/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img alt="Terminal output of the dd write test measuring NVMe SSD throughput" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd_w.png"/>
</div>

:::danger
テスト完了後、`sudo rm /home/seeed/ssd/test` コマンドを実行してキャッシュファイルを削除してください。
:::

## M.2 Key E

M.2 Key E インターフェースは、Wi-Fi や Bluetooth などの無線通信モジュール向けに設計された小型の高速データインターフェースで、無線機能の拡張に使用されます。

### ハードウェア接続

<div align="center">
  <img alt="Wi-Fi module installed in the M.2 Key E slot with the antenna leads attached" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/wifi_c.png"/>
</div>

### 使用方法

Wi-Fi モジュールを取り付けてデバイスの電源を入れると、デバイスの Wi-Fi と Bluetooth の設定を行えます。

<div align="center">
  <img alt="Ubuntu desktop showing the Wi-Fi and Bluetooth indicators after installing the wireless module" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif"/>
</div>

また、以下のコマンドを使用してデバイスの動作状態を確認することもできます。

```bash
ifconfig
```

<div align="center">
  <img alt="ifconfig output listing the wireless interface on the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/wifi_ifconfig.png"/>
</div>

**Bluetooth：**

  ```bash
  bluetoothctl
  scan on
  ```

<div align="center">
  <img alt="bluetoothctl scan on starting discovery on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/bluetooth.png"/>
</div>

## Mini PCIe

reComputer Super には、LTE 4G モジュール用の Mini PCIe が搭載されています。

### ハードウェア接続

<div align="center">
  <img alt="Quectel EC25 4G module in the Mini PCIe slot with three antenna leads connected" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/mini_p.png"/>
</div>

:::note
SIM カードを取り外すには、カードを押し込んで内部のばねを作動させると、SIM カードがスロットから出てきます。
:::

### 使用方法

**ステップ1.** minicom をインストールします：

```bash
sudo apt update
sudo apt install minicom -y
```

**ステップ2.** 接続された 4G モジュールのシリアルコンソールに入り、AT コマンドを入力して 4G モジュールと通信できるようにします：

```bash
sudo minicom -D /dev/ttyUSB2 -b 115200
```

**ステップ3.** Ctrl+A を押してから E を押し、ローカルエコーを有効にします。

**ステップ4.** コマンド「AT」を入力して Enter キーを押します。「OK」という応答が表示されれば、4G モジュールは正常に動作しています。

<div align="center">
  <img alt="Serial terminal returning OK after the AT command is sent to the 4G module" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/22.jpg"/>
</div>

**ステップ5.** コマンド「ATI」を入力して、モジュール情報を確認します。

<div align="center">
  <img alt="Serial terminal returning the module information after the ATI command" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/23.png"/>
</div>

4G ネットワークを使用したインターネット接続

<div align="center">
  <img alt="Network settings showing the 4G connection carrying internet traffic" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4g2.png"/>
</div>

## RTC

reComputer Super は RTC インターフェースを備えており、システムの電源が切れている間も正確に時刻を保持します。

### ハードウェア接続

以下に示すように、3V CR1225 コイン電池をボード上の RTC ソケットに取り付けます。電池の**プラス（+）**側が上を向いていることを確認してください。

<div align="center">
  <img alt="CR1225 coin cell installed in the RTC socket on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc.jpg"/>
</div>

### 使用方法

**ステップ1.** 上記のように RTC 電池を取り付けます。

**ステップ2.** reComputer Super の電源を入れます。

**ステップ3.** Ubuntu デスクトップの右上にあるドロップダウンメニューをクリックし、`Settings > Date & Time` に移動します。Ethernet ケーブルでネットワークに接続し、**Automatic Date & Time** を選択して日付と時刻を自動的に取得します。

<div align="center">
  <img alt="Ubuntu Date and Time settings page used to enable automatic time setting" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png"/>
</div>

:::note
Ethernet 経由でインターネットに接続していない場合は、ここで日付と時刻を手動で設定できます。
:::

**ステップ4.** ターミナルウィンドウを開き、以下のコマンドを実行してハードウェアクロックの時刻を確認します：

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

<div align="center">
  <img alt="Terminal reading the RTC time from the nvvrs-pseq-rtc device" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time1(1).png"/>
</div>

**ステップ5.** ネットワーク接続を切断し、デバイスを再起動します。電源が切れてもシステム時刻が正常に保持されていることを確認できます。
<div align="center">
  <img alt="Terminal showing the system time kept by the RTC after the network is disconnected" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time2.png"/>
</div>

## Ethernet

reComputer Super には、10/100/1000M に対応した RJ45 ギガビット Ethernet ポートが 2 つあります。ETH0 はネイティブ Ethernet ポートで、もう一方の ETH1 は PCIe から変換されています。

<div align="center">
  <img alt="Two RJ45 Gigabit Ethernet ports labelled ETH0 and ETH1 on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth.jpg"/>
</div>

各 Ethernet ポートには 2 つの LED（緑と黄）があります：

- 緑色 LED：1000M/10G ネットワークに接続されている場合のみ点灯します。
- 黄色 LED：ネットワークの動作状態を示します。

Ethernet の速度をテストします：

```bash
iperf3 -c 192.168.254.100 -R
```

:::info
-c `<ip address>` はサーバーの IP アドレスを指定し、-R はリバースモードを意味します。
:::

<div align="center">
  <img alt="iperf3 reverse-mode client on the reComputer Super, receiving 942 Mbits/sec" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_a.png"/>
</div>

```bash
iperf3 -c 192.168.254.100
```

<div align="center">
  <img alt="iperf3 client output measuring Gigabit Ethernet throughput on the reComputer Super" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_p.png"/>
</div>

## LED インジケーター

reComputer Super には、電源状態とシステムの動作状況を示す 2 つの LED インジケーター（PWR と ACT）が搭載されており、デバイスの動作をリアルタイムで監視できます。

<div align="center">
  <img alt="PWR and ACT LED indicators on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/led.jpg"/>
</div>

## ファン

reComputer Super には、さまざまな電圧と冷却のニーズに対応するため、2 種類のファンコネクターが搭載されています：

- 4 ピンファンコネクター（5V PWM）× 1：低電圧・低消費電力の静音ファン向けに設計されており、PWM 速度制御に対応しています。システム温度に応じてファン速度を自動調整し、エネルギー効率の向上と騒音の低減を実現します。

- 4 ピンファンコネクター（12V PWM）× 1：標準的な 12V PWM ファンに対応し、精密な速度制御も可能なため、高性能な冷却が必要な用途に最適です。

### ハードウェア接続

<div align="center">
  <img alt="12V and 5V PWM fan connectors on the reComputer Super board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/fan.jpg"/>
</div>

:::note
詳細については、[こちら](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)をご確認ください。
:::

**ファン速度の設定：**

  ```bash
  sudo -i
  echo 100 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
  ```

また、jtop ツールを使用してファン速度を手動で設定することもできます。

## CAN

reComputer Super シリーズは CAN インターフェースを備えており、CAN 信号は SOM から TTL/CMOS レベルで直接出力されます。これは標準的な差動信号ではないため、標準 CAN バスに接続するには外部 CAN トランシーバーが必要です。CAN FD フレーム形式に対応し、データ長の拡張と高速なデータ転送が可能なため、産業オートメーション、ロボット工学、自動車の試作など、信頼性の高いリアルタイム通信を必要とする用途に適しています。

### ハードウェア接続

接続する配線の対応（R OUT ↔ RX、D IN ↔ TX）に注意し、CAN バストランシーバーを介して CAN_L と CAN_H に変換してください。

<div align="center">
  <img alt="CAN TX and RX pins wired to the CAN bus transceiver on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can1.png"/>
</div>

[reComputer Super のデータシート](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)に従って、CAN ヘッダーを CAN バストランシーバーに対応するように接続し、次に CAN バストランシーバーを [USB-CAN アナライザーアダプター](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html)に接続します。最後に、それを Jetson に接続してループバック通信テストを行います。

<div align="center">
  <img alt="Datasheet table for the CAN Bus Header listing the TX, RX, GND and 3V3 pins" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_port.png"/>
</div>


<div align="center">
  <img alt="USB-to-CAN analyzer wired to the CAN header on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_connect.png"/>
</div>

### 使用方法

**ステップ 1.** can0 を設定して有効にします：

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```
**ステップ 2.** 通信テストを行います。
ターミナルを開いて信号を受信します。
```bash
candump can0
```

**ステップ 3.** 別のターミナルを開いて信号を送信します。
```bash
cansend can0 123#abcdabcd
```
<div align="center">
  <img alt="cansend and candump output showing a CAN frame looped back on can0" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_loop.png"/>
</div>

## 拡張ポート

拡張ポートには 40 ピン拡張ヘッダーと 12 ピン制御・UART ヘッダーがあり、周辺機器や通信インターフェース向けの多様な接続オプションを提供します。

### 40 ピン拡張ヘッダー

<div align="center">
  <img alt="40-pin extension header on the reComputer Super carrier board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40pin3.jpg"/>
</div>

40ピン拡張ヘッダーは、GPIO、I2C、SPI、UARTなどのさまざまな機能を備えた汎用拡張インターフェースで、センサーや周辺機器、その他のモジュールを接続する際に便利です。

40ピンヘッダーの詳細を以下に示します：

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>ヘッダーピン</th>
  <th>信号</th>
  <th>BGAピン</th>
  <th>デフォルト機能</th>
</tr>
</thead>
<tbody>
<tr><td>1</td><td>3.3V</td><td>-</td><td>メイン3.3V電源</td></tr>
<tr><td>2</td><td>5V</td><td>-</td><td>メイン5V電源</td></tr>
<tr><td>3</td><td>I2C1_SDA</td><td>PDD.02</td><td>I2C #1 データ</td></tr>
<tr><td>4</td><td>5V</td><td>-</td><td>メイン5V電源</td></tr>
<tr><td>5</td><td>I2C1_SCL</td><td>PDD.01</td><td>I2C #1 クロック</td></tr>
<tr><td>6</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>7</td><td>GPIO09</td><td>PAC.06</td><td>汎用入出力</td></tr>
<tr><td>8</td><td>UART1_TXD</td><td>PR.02</td><td>UART #1 送信</td></tr>
<tr><td>9</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>10</td><td>UART1_RXD</td><td>PR.03</td><td>UART #1 受信</td></tr>
<tr><td>11</td><td>UART1_RTS</td><td>PR.04</td><td>UART #1 送信要求</td></tr>
<tr><td>12</td><td>I2S0_SCLK</td><td>PH.07</td><td>オーディオ I2S #0 クロック</td></tr>
<tr><td>13</td><td>SPI1_SCK</td><td>PY.00</td><td>SPI #1 クロック</td></tr>
<tr><td>14</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>15</td><td>GPIO12</td><td>PN.01</td><td>汎用入出力</td></tr>
<tr><td>16</td><td>SPI1_CS1</td><td>PY.04</td><td>SPI #1 チップセレクト #1</td></tr>
<tr><td>17</td><td>3.3V</td><td>-</td><td>メイン3.3V電源</td></tr>
<tr><td>18</td><td>SPI1_CS0</td><td>PY.03</td><td>SPI #1 チップセレクト #0</td></tr>
<tr><td>19</td><td>SPI0_MOSI</td><td>PZ.05</td><td>SPI #0 マスター出力 / スレーブ入力</td></tr>
<tr><td>20</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>21</td><td>SPI0_MISO</td><td>PZ.04</td><td>SPI #0 マスター入力 / スレーブ出力</td></tr>
<tr><td>22</td><td>SPI1_MISO</td><td>PY.01</td><td>SPI #1 マスター入力 / スレーブ出力</td></tr>
<tr><td>23</td><td>SPI0_SCK</td><td>PZ.03</td><td>SPI #0 クロック</td></tr>
<tr><td>24</td><td>SPI0_CS0</td><td>PZ.06</td><td>SPI #0 チップセレクト #0</td></tr>
<tr><td>25</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>26</td><td>SPI0_CS1</td><td>PZ.07</td><td>SPI #0 チップセレクト #1</td></tr>
<tr><td>27</td><td>ID_I2C_SDA (I2C0_SDA)</td><td>PDD.00</td><td>I2C #0 データ</td></tr>
<tr><td>28</td><td>ID_I2C_SCL (I2C0_SCL)</td><td>PCC.07</td><td>I2C #0 クロック</td></tr>
<tr><td>29</td><td>GPIO01</td><td>PQ.05</td><td>汎用入出力</td></tr>
<tr><td>30</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>31</td><td>GPIO11</td><td>PQ.06</td><td>汎用入出力</td></tr>
<tr><td>32</td><td>GPIO07</td><td>PG.06</td><td>汎用入出力</td></tr>
<tr><td>33</td><td>GPIO13</td><td>PG.00</td><td>システム予約済み</td></tr>
<tr><td>34</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>35</td><td>I2S0_LRCK (I2S0_FS)</td><td>PI.02</td><td>オーディオ I2S #0 フレーム同期</td></tr>
<tr><td>36</td><td>UART1_CTS</td><td>PR.05</td><td>UART #1 送信許可</td></tr>
<tr><td>37</td><td>SPI1_MOSI</td><td>PY.02</td><td>SPI #1 マスター出力 / スレーブ入力</td></tr>
<tr><td>38</td><td>I2S0_SDIN (I2S0_DIN)</td><td>PI.01</td><td>オーディオ I2S #0 データ入力</td></tr>
<tr><td>39</td><td>GND</td><td>-</td><td>グランド</td></tr>
<tr><td>40</td><td>I2S0_SDOUT (I2S0_DOUT)</td><td>PI.00</td><td>オーディオ I2S #0 データ出力</td></tr>
</tbody>
</table>
</div>


### 使用方法

簡単なGPIO制御の例
```bash
#install
sudo apt-get install gpiod

# Search for the corresponding number for the pin
sudo gpiofind PH.00
gpiochip0 43

#Set the pin to H, then press Enter to release.
sudo gpioset --mode=wait 0 43=1

#Set the Pin to L, then press Enter to release.
sudo gpioset --mode=wait 0 43=0

#gpio 0_119 Low level maintained for 2 seconds
sudo gpioset --mode=time -s 2 0 119=0

#input
sudo gpioget 0 43
```
**デフォルトで有効になっていないGPIOを設定する場合は、以下の手順を参照してください：**

40ピンヘッダーを有効にします：
```bash
  sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img alt="jetson-io.py main menu listing the 40-pin header configuration options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_1.png"/>
</div>

<div align="center">
  <img alt="Jetson Expansion Header Tool showing the 40-pin header pin map with the configurable options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_2.png"/>

</div>

<div align="center">
  <img alt="function selection list for the 40-pin header with uarta.cts and uarta.rts toggled" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_3.png"/>
</div>

保存して再起動します。

**オーバーレイ設定を使用して、制御できないGPIOを設定します：**

**ステップ1.** [オーバーレイパッケージ](https://files.seeedstudio.com/wiki/overlay.zip)をJetsonデバイスにダウンロードして展開します。
```bash
wget https://files.seeedstudio.com/wiki/overlay.zip
```
**ステップ2.** build.shとgpio-overlay.dtsをJetsonにコピーします。

**ステップ3.** `pio-overlay.dts`ファイルを編集し、必要なピンのピンマルチプレクサ定義を追加します。
:::info
詳細は[Jetson Orin NXおよびOrin Nanoシリーズのピンマルチプレクサ設定](https://developer.nvidia.com/downloads/jetson-orin-nx-and-orin-nano-series-pinmux-config-template)を参照してください。
:::

**ステップ3.**   オーバーレイ設定を有効にします。
```bash
sudo bash ./build.sh
#The following command needs to be executed only once.
sudo /opt/nvidia/jetson-io/config-by-hardware.py -n "seeed gpio config Overlay"
```
**ステップ4.** デバイスを再起動して設定を反映します。
```bash
sudo reboot
```
**ステップ5.** これで、変更したピンを`gpioset`で制御できます。
```bash
#For example px7
sudo gpioset --mode=wait 0 121=1
```


### 12ピン制御・UARTヘッダー

<div align="center">
  <img alt="12-pin button and LED header with its pin list: PC_LED, UART2, AC OK, SYS_RESET, FORCE_RECOVERY and PWR_BTN" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/12pin2.jpg"/>
</div>

12ピン制御・UARTヘッダーは、外部デバイスの接続と管理に必要な制御信号とUART通信インターフェースを提供します。

:::note
reComputer Superのピン機能はreComputer Classicと似ています。詳細については、[こちら](https://wiki.seeedstudio.com/ja/J401_carrierboard_Hardware_Interfaces_Usage/#GPIO)を参照してください。
:::

## HDMI

reComputer SuperにはHDMI 2.1 Type Aポートが搭載されており、7680x4320の解像度に対応しています。これにより、超高精細な映像を出力できます。

## よくある質問

**CSIポートは同時に何台のカメラを駆動できますか？**
4台です。このボードには4つのMIPI CSIカメラポートがあり、このページのテストでは`nvgstcapture`を使用してそのうちの1台の映像をプレビューします。複数のカメラを接続している場合は、`--sensor-id`を変更します。

**ETH0だけがネイティブインターフェースとして表示されるのはなぜですか？**
ETH1はPCIeから変換されているため、2つのポートは同じコントローラーを共有していません。どちらも10/100/1000 Mbpsでネゴシエーションしますが、モジュールから直接接続されているのはETH0だけです。

**RTCで時刻を保持するには電池が必要ですか？**
はい。3VのCR1225コイン電池をプラス側を上にしてRTCソケットに取り付けてください。取り付けない場合、ボードの電源を切ると時刻が保持されません。

**4GモジュールはATコマンドに応答しますが、インターネットに接続できません。**
`OK`という応答は、モジュールがシリアルポート上で動作していることを示すだけです。このページの4Gの手順に従って、ネットワーク設定からデータ接続を有効にし、その接続を通じて通信が行われていることを確認してください。

**40ピンヘッダーと12ピンヘッダーの違いは何ですか？**
40ピンヘッダーは標準のJetson GPIOを備え、`jetson-io.py`で設定します。12ピンヘッダーは周辺機器用の独立した制御・UARTヘッダーで、40ピンのピン配置には含まれません。

## 関連リソース

- [reComputer Super入門](/ja/recomputer_jetson_super_getting_started/)
- [reComputer SuperとClassicの比較：エッジ推論におけるAI性能](/ja/recomputer_jetson_super_performance/)
- [reComputerアンテナの取り付け](/ja/recomputer_antenna_installation/)
- [reComputer Super J4012製品ページ](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)
- [wiki-documentsリポジトリとディスカッション](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## リソース
- [ユーザーマニュアルとデータシート](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)
- [温度試験レポート](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_Super_Temperature_Test_Report.pdf)
- [回路図](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)
- [3Dファイル](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401.stp)
- [機械図面 - reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super.dxf)
- [機械図面 - reComputer Super PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super_PCBA.dxf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
