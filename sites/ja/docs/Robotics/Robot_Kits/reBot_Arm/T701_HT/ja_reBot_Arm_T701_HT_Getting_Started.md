---
title: reBot Arm T701 HT クイックスタート
sidebar_label: クイックスタート
description: reBot Arm T701 HT を開梱して組み立て、Ubuntu に SDK をインストールし、関節のフィードバックを確認してゼロ位置を設定し、デモを実行します。
keywords:
  - reBot
  - T701 HT
  - OpenArm-HT-A1
  - 双腕ロボット
  - Python SDK
slug: /rebot_t701_ht_getting_started
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-14'
url: https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT クイックスタート

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-T701-HT-p-7044.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701"
  fallbackCount={35}
  ariaLabel="Star reBot Arm T701 on GitHub"
/>

## プロジェクトの紹介

reBot Arm T701 は、フィジカル AI、ロボット学習、実環境でのデータ収集を目的とした、Seeed Studio のオープンソース双腕ロボットプラットフォームです。reBot Arm B601 のオープンソース設計を基に構築されており、データ収集と両腕の協調作業の研究を単一のプラットフォームで行えます。

- **双腕構成。** 2 本の 7 自由度アームを 1 つの胴体に取り付けます。関節は CAN バスモーターで駆動し、各アームにそれぞれグリッパーが付いています。
- **ビジョンとエッジコンピューティング。** RealSense D405 手首カメラ、D435i 頭部カメラ、NVIDIA Jetson Orin コンピューティングモジュールの取り付け箇所を備えています。**Basic 版にはカメラは付属していません。**
- **オープンソースリソース。** CAD ファイル、部品表（BOM）、組み立てガイド、ソフトウェアは、プロジェクトのロードマップに従って段階的に公開されます。

## 安全に関する免責事項とリスクの注意

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm safety disclaimer and risk notice in Chinese" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm safety disclaimer and risk notice in English" />
  </figure>
</div>

{/*
## 電源について

- **要対応** 電源の型番、定格出力、コネクタの仕様、入手方法を追加します。
*/}

## ロボットの開梱と組み立て

お使いの T701 モデルを選択して、開梱と組み立ての動画をご覧ください。

<Tabs>
<TabItem value="basic" label="ベーシック">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/x3CkpDcxyFI"
    title="reBot Arm T701 Basic unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>

<TabItem value="pro" label="プロ">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/D7Cj482WSlQ"
    title="reBot Arm T701 Pro unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>
</Tabs>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### 同梱品の確認

キャリングケースを開き、ロボットの部品と締結部品を梱包明細書と照らし合わせて確認します。

:::note[Basic 版にはカメラは付属していません]
お届けした内容については、梱包明細書を参照してください。
:::

<div align="center">
  <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/10-unpacking.webp" alt="Open carrying case showing both arms, the torso column, the covers, and the cameras in the pictured configuration" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### 両腕を胴体支柱に取り付ける

1. 胴体支柱と右腕を取り出します。両方の写真で赤丸で囲まれた 4 つの取り付け穴を合わせます。
2. 付属の **M6 ネジ** 4 本を使って、右腕を支柱に固定します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>胴体支柱の取り付け穴</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-torso-holes.webp" alt="Four mounting holes circled in red on the side of the torso column" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>右腕の取り付けプレートにある対応する穴</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-arm-holes.webp" alt="Four mounting holes circled in red on the right arm's metal mounting plate" loading="lazy" />
  </figure>
</div>

右腕を固定したら、支柱への取り付け状態を上と横から確認します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>取り付けた右腕の上面図</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-top.webp" alt="Top view of the right arm mounting plate and upper screws" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>取り付けた右腕の側面図</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-side.webp" alt="Side view of the right arm mounting plate and lower screws" loading="lazy" />
  </figure>
</div>

電源を切り離した状態で、胴体支柱の側面から伸びる **XT30 2+2 ケーブルハーネス**を、下図の右腕のコネクタに接続します。支柱の反対側にも同じ方法で左腕を取り付け、接続します。

<div align="center">
  <img width={680} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-arm-connector.webp" alt="Routing of the XT30 2+2 cable harness from the torso column to the arm connector" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### カメラブラケットの取り付け（Basic）

<section aria-labelledby="install-d405-wrist-camera-bracket">

#### D405 手首カメラブラケットの取り付け {#install-d405-wrist-camera-bracket}

| 品目 | 数量（両腕分） | 備考 |
| --- | ---: | --- |
| [D405 手首カメラブラケット（STEP）](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D405_Wrist_Camera_Bracket.step) | 2 個（各腕に 1 個） | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/camera-bracket-reference.png" width={240} alt="CAD rendering of the gripper-mounted bracket for the D405 wrist camera" /> |
| [RealSense D405 深度カメラ](https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html) | 2 個（各腕に 1 個） | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/1/-/1-100000540-realsense-d405-3d-camera.jpg" width={240} alt="RealSense D405 depth camera" loading="lazy" /> |
| M3 × 8 六角穴付きボルト | 4 本（各腕に 2 本） | 造形したブラケットを手首アセンブリに固定 |
| M3 × 6 六角穴付きボルト | 4 本（各腕に 2 本） | D405 カメラを造形したブラケットに固定 |

**ブラケットの取り付け手順**

写真は片腕を示しています。もう一方の腕にも同じ手順を繰り返します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>1. 片腕の緑色の手首カバーにあるネジを緩めます。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-01-loosen-wrist-cover-screws.jpg" alt="Screws on both sides of the green wrist cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>2. 緑色の手首カバーを取り外します。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-02-remove-wrist-cover.jpg" alt="Wrist assembly with both halves of the green cover removed" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>3. M3 × 8 六角穴付きボルト 2 本で、3D プリントしたブラケットを手首アセンブリに固定します。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-03-secure-wrist-camera-bracket.jpg" alt="White printed bracket mounted to the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>4. 緑色の手首カバーを手首アセンブリに取り付け直します。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-04-refit-wrist-cover.jpg" alt="Fitting the green cover back around the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>5. 緑色の手首カバーのネジを締めます。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-05-tighten-wrist-cover-screws.jpg" alt="Green wrist cover secured with the white bracket protruding from it" loading="lazy" />
  </figure>
</div>

</section>

<section aria-labelledby="install-d435i-head-camera-bracket">

#### D435i ヘッドカメラブラケットの取り付け {#install-d435i-head-camera-bracket}

| 品目 | 数量 | 備考 |
| --- | ---: | --- |
| [D435i ヘッドカメラブラケット（STEP）](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D435i_Head_Camera_Bracket.step) | 1 | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435-bracket-preview.png" width={240} alt="CAD rendering of the D435i head camera bracket" /> |
| [Intel RealSense D435i 深度カメラ](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) | 1 | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/i/n/intel_realsense_d435i_34_1_1.jpg" width={240} alt="Intel RealSense D435i depth camera" loading="lazy" /> |
| M3 × 10 皿ねじ | 4 | 3D プリントしたブラケットを胴体支柱に固定 |
| M3 × 8 皿ねじ | 2 | D435i カメラを 3D プリントしたブラケットに固定 |

**ブラケットの取り付け位置**

まず、D435i カメラを 3D プリントしたブラケットに固定します。次に、組み立てたブラケットとカメラを、下図に示す胴体支柱の前面の位置に固定します。

<div align="center">
  <img width={420} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435i-head-camera-bracket-location.jpg" alt="D435i head camera bracket on the front of the torso column" loading="lazy" />
</div>

</section>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### 肩カバーの取り付け

1. 緑色のカバーの上半分と下半分を、それぞれ肩を囲むように組み合わせます。
2. 赤丸で示した位置に、付属の**中短 M3 ねじ**を挿入します。片側に 4 本ずつ、合計 8 本使用します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>肩カバーの上半分と下半分</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-shoulder-cover-parts.webp" alt="Two green semicircular shoulder cover pieces" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>取り付けた肩カバー</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/14-shoulder-cover-fit.webp" alt="Red box marking the position of the assembled green shoulder cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>肩カバーのねじ位置、上面図</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-top.webp" alt="Two shoulder cover screws circled in red in the top view" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>肩カバーのねじ位置、側面図</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-side.webp" alt="Shoulder cover screw circled in red in the side view" loading="lazy" />
  </figure>
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### 胴体カバーの取り付け

1. 両方の肩カバーを固定したら、胴体カバーを取り付け、側面のケーブルを対応する切り欠きに通します。ロボットに下図の **RealSense D435i** カメラが搭載されている場合は、前面カバーの開口部に合わせます。**Basic バージョンにはカメラは付属していません。**

   <div className="rebot-power-gallery">
     <figure className="rebot-power-gallery-item">
       <figcaption>前面カバーのカメラ開口部（Basic バージョンにはカメラは付属していません）</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-front.webp" alt="Red box marking where the D435i aligns with the opening in the front cover" loading="lazy" />
     </figure>
     <figure className="rebot-power-gallery-item">
       <figcaption>側面のケーブル用切り欠き</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-cable.webp" alt="Red circle marking the cable cutout on the side of the torso cover" loading="lazy" />
     </figure>
   </div>

2. 背面の赤丸で示した穴に、**付属の最も長い M3 ねじ**を 4 本挿入して胴体カバーを固定します。

   <div align="center">
     <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/17-torso-cover-screws-repaired.webp" alt="Four screw positions circled in red on the rear torso cover" loading="lazy" />
   </div>

  </div>
</div>

</div>

{/* - **TODO** ベースの固定とグリッパーの取り付けについて、それぞれ手順を追加する。 */}

## ロボットの接続

:::warning
配線する前に電源を切ってください。ロボットの電源を入れる前に、ロボットがしっかりと固定されていることを確認し、両腕の可動範囲全体に障害物がないようにしてください。
:::

1. 下図のように電源を接続します。
2. 丸い電源ボタンを押してロボットの電源を入れます。
3. USB データケーブルを使用して、コンピューターをメインボードの USB-C ポートに接続します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>電源接続</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-power-connection.jpg" alt="Power connector and cable at the base of the T701 HT" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>丸い電源ボタンとメインボードの USB-C ポート</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-type-c-mainboard.jpg" alt="Round power button next to the mainboard and a USB data cable plugged into the USB-C port" loading="lazy" />
  </figure>
</div>

## T701-HT SDK を使用したロボットのキャリブレーションと実行

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### SDK のインストール

**Ubuntu 22.04（x86_64）と Python 3.10** を推奨します。`motor_whl/` ディレクトリには、Linux x86_64 および ARM64 上の CPython 3.8～3.14 向けの `hightorque_robot` wheel が含まれています。

[T701-HT SDK リポジトリ](https://github.com/Seeed-Projects/reBot-Arm-T701-SDK)をクローンし、SDK のルートディレクトリに移動します。

```bash
git clone https://github.com/Seeed-Projects/reBot-Arm-T701-SDK.git
cd reBot-Arm-T701-SDK
```

特に指示がない限り、以下の SDK コマンドはこのディレクトリから実行してください。

Conda がインストールされていない場合は、Miniforge をインストールします。

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Conda を初期化し、新しいターミナルを開いて SDK のルートディレクトリに戻ります。次のコマンドは、`t701-ht` 環境を初めて作成するときにのみ実行してください。

```bash
conda create -n t701-ht python=3.10 pip
```

Python 3.10 環境を有効にし、同梱の 6.1.1 ドライバーと依存関係をインストールします。

```bash
conda activate t701-ht
python -I -m pip install --no-index --find-links=motor_whl hightorque_robot==6.1.1
python -I -m pip install -r requirements.txt
```

ロボットを接続していない状態で、依存関係、ドライバーのバージョン、デフォルトの URDF を確認します。最終行に `hightorque-robot 6.1.1, URDF nq=14` と表示されるはずです。

```bash
python -I -m pip check
python -I - <<'PYTHON'
from importlib.metadata import version
import hightorque_robot, numpy, osqp, pinocchio, scipy, yaml

driver = version("hightorque-robot")
if driver != "6.1.1":
    raise SystemExit(f"Expected hightorque-robot 6.1.1, got {driver}")
model = pinocchio.buildModelFromUrdf("T701-HT_URDF/urdf/T701-HT.urdf")
print(f"hightorque-robot {driver}, URDF nq={model.nq}")
PYTHON
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### 通信ボードの確認

このボードには**ファームウェア 6.0.0 以降**が必要です。Python ドライバーをインストールしても、ファームウェアは更新されません。

左腕を **CAN1** に、右腕を **CAN2** に接続します。最初の確認では、ボードを 1 枚だけ接続してください。`lsusb` の出力で `caf1:ffff` を探し、シリアルポートの詳細を確認します。

```bash
lsusb -d caf1:ffff
for port in /dev/ttyACM* /dev/ttyUSB*; do
    [ -c "$port" ] || continue
    udevadm info --query=property --name="$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
```

`udevadm` の出力で、`ID_VENDOR_ID=caf1` と `ID_MODEL_ID=ffff` を持つ `DEVNAME` エントリを探します。ドライバーは、一致するシリアルポートを列挙した順に `canport_id` を割り当てます。左腕は最初のポートを使用します。右腕は単独でテストする場合でも 2 番目のポートが必要です。ボードを再接続したり、別のボードを追加したりすると、順序が変わることがあります。次の手順でドライバーのログを使用して対応関係を確認してください。デバイスのファイル名だけではポートの順序を特定できません。

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### 関節とグリッパーの状態の読み取り

左腕には `1`、右腕には `2`、両腕には `3` を入力します。スクリプトがシリアルポートを開きます。起動ログで `[CanPort1] serial ->` と `[CanPort2] serial ->` の横にあるデバイスパスを確認します。選択した各腕の 7 つの関節すべてとグリッパーから、最新の測定値が報告されていることを確認します。`Ctrl+C` を押すと終了し、ブレーキが要求されます。対応関係が間違っている場合や、`无反馈`（フィードバックなし）と表示される場合は、キャリブレーションと動作テストを延期してください。配線を確認する前に電源を切ってください。

```bash
python scripts/t701_ht_read_state.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### ゼロ位置の設定

<div align="center">
  <img width={520} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-zero-pose.png" alt="T701-HT zero pose" loading="lazy" />
</div>

:::warning[アームを選択する前に姿勢を設定してください]

図のように関節とグリッパーを配置します。スクリプトを実行し、左アームには `1`、右アームには `2`、両方には `3` を入力します。**Enter キーを押して事前チェックに合格すると、スクリプトは保存済みのゼロ位置を現在の位置で直ちに上書きします。再確認はありません。** 状態の読み取りのみを行う場合は、前の手順を使用してください。

:::

両アームモードでは、スクリプトは書き込み前に両方のアームをチェックします。いずれかの事前チェックに失敗すると、両方の書き込みを中止します。チェックに合格した後は、2つの書き込みが独立して実行されるため、一方だけが成功する場合があります。各アームの結果を確認してください。成功後、スクリプトは `Ctrl+C` を押すまでリアルタイムのフィードバックを表示します。

```bash
python scripts/t701_ht_set_zero.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### デモの実行

:::warning[デモを実行する前に]
関節のゼロ位置を確認し、搭載物をすべて取り外して、アームの可動範囲内に障害物がないようにしてください。初回は片方のアームから始めてください。重力補償デモの開始時と停止時にはアームを支えてください。
:::

`scripts` ディレクトリに移動します。デモの開始後、左アームには `1`、右アームには `2`、両方には `3` を入力します。

```bash
cd scripts
```

#### 重力補償

選択したアームがフィードバックチェックに合格すると、デモは直ちに重力補償トルクを送信します。開始前にモーターと URDF の関節方向を確認してください。デモは測定角度に `joint_signs` を適用し、モデルのトルク `G(q)` をモーター座標に戻してから、制限をかけて送信します。

```bash
python t701_ht_gravity_compensation.py
```

アームを支え、`Ctrl+C` を押してブレーキを要求し、アームが停止したことを確認してください。

その他の例については、[Pinocchio による運動学とキーボード制御](https://wiki.seeedstudio.com/ja/rebot_t701_ht_pinocchio/)および [VR 遠隔操作](https://wiki.seeedstudio.com/ja/rebot_t701_ht_vr/)を参照してください。

ROS 2 のトピック、サービス、軌道アクション、RViz2、運動学シミュレーションについては、[ROS 2 SDK](https://wiki.seeedstudio.com/ja/rebot_t701_ht_ros2/)を参照してください。この SDK は、その手順に従って別途インストールしてください。

  </div>
</div>

</div>

## トラブルシューティング

- **`lsusb` の出力がない**。ボードの電源と USB-C データケーブルを確認してください。ファームウェアが 6.0.0 以降であることを確認してください。
- **関節のフィードバックがない**。電源を切ってから、左右のアームと CAN1 および CAN2 の接続を確認してください。電源を入れ、各アームを個別に読み取ってください。
- **シリアルポートへのアクセスが拒否される**。`groups` を実行して、`dialout` グループへの所属を確認してください。グループに参加した後、ログアウトして再度ログインしてください。
