---
description: このガイドでは、購入オプション、組み立て、キャリブレーション、ソフトウェア設定など、reBot Arm B601-RS の使用開始に必要な手順を説明します。
title: B601-RS クイックスタート
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - ロボットアーム
  - ロボット
  - Lerobot
  - Pinocchio
  - 6 自由度
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_b601_rs_getting_started
translation:
  skip: [zh-CN]
last_update:
  date: 2026-08-17
  author: LiuJunjie
createdAt: '2026-05-26'
updatedAt: '2026-10-30'
url: https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/
---

import '/src/css/rebot-wiki-style.css';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-RS クイックスタート

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>6 自由度ロボットアーム · 複数モーター対応 · 運動学ソルバー · 軌道計画 · 完全オープンソース</strong>
</p>

<div align="center">
  reBot Arm プロジェクトは [GitHub](https://github.com/Seeed-Projects/reBot-DevArm) でオープンソースとして公開されています。ぜひリポジトリにアクセスしてスターを付けてください！リポジトリには完全な BOM が含まれています。このガイドでは、B601-RS の組み立てから操作までを説明します。
</div>

<GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />

## プロジェクト紹介

**reBot-DevArm（reBot Arm B601 DM および reBot Arm B601 RS）**は、身体性知能の学習を始めやすくすることを目指したロボットアームプロジェクトです。私たちは**「真のオープンソース」**を重視し、コードだけでなく、以下のすべてを惜しみなくオープンソースとして公開しています：

- 🦾 **2 種類のモーターに対応したオープンソースのロボットアーム**：同じ外観を持つ RoboStride モーター版と Damiao モーター版のすべてのオープンソースファイルを提供します。
- 🛠️ **ハードウェア設計図**：板金部品と 3D プリント部品のソースファイル。
- 🔩 **BOM（部品表）**：すべてのネジの仕様と購入リンクまで詳しく記載。
- 💻 **ソフトウェアとアルゴリズム**：Python SDK、ROS1/2、Isaac Sim、LeRobot など。

## 安全に関する免責事項とリスクの注意

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm safety disclaimer and risk notice in Chinese" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm safety disclaimer and risk notice in English" />
  </figure>
</div>

## 電源について

1. ロボットアームには標準で電源が付属していません。ご自身でバッテリーを接続するか、当社のオープンソースの [48V 12.5A MeanWell 電源](https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-RS-p-6873.html)を購入するか、[Amazon](https://www.amazon.com/LRS-600-48-Switching-Upgrade-Version-SE-600-48/dp/B0BV5XFYNS/ref=sr_1_1?crid=2MK5Y1UI66CW9&dib=eyJ2IjoiMSJ9.FAt8rrpVeLIbeU2px5Bpe3WU2xsHpE3Kw1Fc6ZdPBFrIpRsaASOwU1dL9jPUNnpXO5u67hvlSXTsKCXH7jehZ8VWfiSFbcHmsVhJY_ua86iPUltJFeWlT9LIXphFER27jHWGnaJb2NdRIpPBMVdae8qgIllUI1J-Q8pZranpyjkkiJP2RmiEdhUBXTvvH3-vhk8z2uhf7BJrGW7hjRbjyCO7WHwwBQ3tMcnEKwto2doy9qus35djHRzODSFPbMuiA66PdgPuib4VL1aQghehDEiceMIpTUiCHHeRHfpB71M._yrosm8mVfpUq-5PjNTLSaYPgv8Dot6YbQTaGULjlLQ&dib_tag=se&keywords=LRS-600-48&qid=1781762081&s=electronics&sprefix=lrs-600-48%2Celectronics%2C351&sr=1-1) で購入できます。無名メーカーや安全性の確認できない販売元から電源を購入しないでください。それに起因するリスクや結果は、各自の責任となります。

家庭用電源の電圧が 220V の場合は、電源装置側面の電圧切替スイッチを 230V に設定してください。家庭用電源の電圧が 110V の場合は、115V に切り替えてください。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>220V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/230V.jpg" alt="Power supply voltage selector set to 230V" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>110V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/115V.jpg" alt="Power supply voltage selector set to 115V" />
  </figure>
  <figure className="rebot-power-gallery-item rebot-power-gallery-item--wide">
    <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100054289-gallery-6.jpg" alt="MeanWell power adapter for reBot Arm B601-RS" />
  </figure>
</div>

### 電源の組み立て

電源の組み立て経験がある場合は、[GitHub リポジトリ](https://github.com/LAN-GER/reBot-DevArm/tree/main/hardware/reBot_B601_RS)にある B601-RS 48 V 電源の筐体設計、手順、BOM を参照してください。

組み立て参考動画：

   <div class="video-container">
     <iframe width="900" height="600" src="https://www.youtube.com/embed/5GitUWT9gx0?si=I_dnd2bSNHbB95BW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   </div>

## 組み立てガイド

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>reBot Arm の組み立て</h4>
      <p className="rebot-step-label">ステップ 1</p>

<Tabs>
<TabItem value="unassembled" label="未組み立て版">

<div class="video-container">
  <iframe width="900" height="600" src="https://www.youtube.com/embed/Bv60NPO0TRo?list=PLpH_4mf13-A38iXew5DxqswGLjPQ0BflR&amp;index=6" title="reBot Arm B601-RS assembly video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- 組み立てる前に、以下の説明をよくお読みください。組み立てを円滑に進め、十分な実践経験を得るために、焦らず集中して、以下の重要なポイントを必ず守ってください：
  1. このキットには多数のネジや構造部品が含まれており、外観が似ているものもあります。ネジの仕様と部品の型番をよく確認し、固定する前に取り付け方向を確認してください。
  2. 動画は 4 月上旬に撮影されました。その後、部品に軽微な変更が加えられる場合がありますが、動画に従って組み立てる際の品質には影響しません。最終的な部品は実際に出荷されるものを基準としてください。
  3. ネジの取り付けと取り外しを容易にするため、オープンソースの BOM には標準ネジが指定されています。ただし、キットに付属するネジにはネジロック剤が塗布されています。お好みの工具や電動ドライバーを使用することもできます（電動ドライバーの準備を強く推奨します）。電動工具を使用する場合は、過大なトルクによってネジ穴がつぶれ、部品を取り外せなくなる修復不能な損傷を防ぐため、必ずトルクを低〜中程度（3〜6 kgf·cm）に設定してください。ネジ穴がつぶれそうな兆候が見られた場合は、直ちにネジを交換するか、位置を合わせ直して再試行してください。ネジ穴がつぶれたネジロック剤付きのネジはネジ抜き工具でも取り外せず、部品全体が使用不能になります。そのため、十分に注意して作業してください。
  4. 組み立て中は安全を最優先し、指を挟んだり押しつぶしたりしないようにしてください。お子様がこのプロジェクトに取り組む場合は、保護者が付き添ってください。

</TabItem>
<TabItem value="assembled" label="組み立て済み版">

ロボットアームのケーブルを接続し、MotorBridge Studio を使用してモーターパラメーターを書き込み、ゼロ位置を設定します。

この手順については、以下の reBot Arm B601-RS の開封・使用開始動画を参照してください。

以下の図のようにモーター 1 とモーター 2 を接続します。

<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_m1m2_c.jpg" alt="Connect Motor 1 and Motor 2 on the reBot Arm B601-RS" />
</div>

放電モジュールを使用する場合は、まず[放電モジュールの配線手順](#放電モジュール)を参照してください。以下の図は、モジュールを使用しない標準構成を示しています。

次に、以下の図のように USB-CAN 変換モジュール、電源・信号分岐基板、XT30 電源ケーブル、XT30 2+2 ケーブルを接続し、PCAN の DIP スイッチを **120R** に設定します。XT30 2+2 ケーブルのもう一方の端をモーター 1 に接続し、電源ケーブルを 48 V 電源に接続します。

<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_connecting_cable.jpg" alt="Connect the USB-to-CAN module and power cables to the reBot Arm B601-RS" />
</div>

</TabItem>
</Tabs>

</div>
</section>
</div>

### フレキシブルグリッパーの取り付け

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/y6GfyjJf9cA?si=fbkTdCW3nsamFYbE" title="Flexible gripper installation" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## アームの接続

:::warning
**安全上の注意：**
JST、XT30、その他のケーブルを接続または取り外す前に、電源を切ってください。すべてのケーブルが正しく接続されていることを確認してから電源を入れてください。
B601 RS と B601 DM は外観が似ています。必ず区別してください。
:::


### reBot Arm 102（リーダーアーム）の取り付けと接続

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>reBot Arm 102 を取り付ける</h4>
      <p className="rebot-step-label">ステップ 1</p>

木工用クランプを使用して、reBot Arm 102 を平らなテーブルに固定します。ベースを軽く押して、動かないことを確認します。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>ケーブルを接続する</h4>
      <p className="rebot-step-label">ステップ 2</p>

接続は次の 2 系統で構成されます：

* **信号経路（アーム -> USB-C ケーブル -> コンピューター）**
  1. アームをコンピューターに接続するための USB-C ケーブルを用意します（**まだコンピューターには接続せず、シリアルポートのバインド手順に進んでから接続し、デバイスをスキャンしてください**）。

* **電源経路（アーム -> 12 V 2 A 電源 -> 電源タップ）**
  1. **12 V 2 A 電源アダプター**をアームの電源コネクターに接続します。
  2. アダプターを電源タップに接続して、アームの電源を入れます。



---

</div>
</section>

</div>

### B601 RS（フォロワーアーム）の取り付けと接続
<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-follower-wiring-overview-rs-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>B601 RS を取り付ける</h4>
      <p className="rebot-step-label">ステップ 4</p>

G クランプを使用して、B601 RS を平らなテーブルに固定します。アームを左右にゆっくり回して、ベースが動かないことを確認します。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>ケーブルを接続する</h4>
      <p className="rebot-step-label">ステップ 5</p>

放電モジュールを取り付ける場合は、[放電モジュールの接続](#放電モジュール)に進み、フォロワーアームを配線してください。PCAN の DIP スイッチを **120R** に設定します。

放電モジュールを使用しない標準配線の場合は、電源を切り、以下の信号経路と電源経路に従って接続します。

* **信号経路（アーム -> 信号分離ボード -> USB-CAN -> コンピューター）**
  1. XT30 2+2 ケーブルを使用して、アームのベースを信号分離モジュールに接続します。
  2. 2 ピンケーブルを切断します。一方の端を信号分離モジュールに接続し、もう一方の端の赤い線を USB-CAN の H に、黒い線を L に接続します。
  3. USB 延長ケーブルを介して USB-CAN の一端をコンピューターに接続します（**まだコンピューターには接続せず、シリアルポートのバインド準備ができてから接続し、デバイスをスキャンしてください**）。

* **電源経路（アーム -> 信号分離ボード -> 48 V 12.5 A 電源 -> コンセント）**
  1. XT30 2+2 ケーブルを使用して、アームのベースを信号分離モジュールに接続します。
  2. 電源用 XT30 ケーブルを使用して、信号分離モジュールを 48 V 12.5 A 電源に接続します。
  3. 電源をコンセントに接続します。アームが固定され、ケーブルが正しく接続され、周囲に障害物がないことを確認してから、電源を入れます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

動画に従って、ロボットアームの組み立てに必要な事前準備が完了しました。次に、モーター ID の書き込みとロボットアームのキャリブレーションの手順を紹介します。

動画とテキストのチュートリアルを参照してください。ロボットアームを操作する前に、原点を再度リセットする必要があります。

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/llSa6qn3yrY?si=hMuZKVDY9yqx3qHx" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

</div>
</section>

</div>

### 放電モジュールの接続（オプション） {#discharge-module}

アームが減速すると、モーターから電源にエネルギーが回生されます。[B601-RS 放電モジュール](https://www.seeedstudio.com/Rebotic-Bleeder-Module-for-reBot-Arm-B601-RS-p-6987.html)は、このエネルギーを制動抵抗器で消費し、過電圧によるシャットダウンのリスクを低減します。

:::warning
ケーブルを接続または取り外す前に、電源を切ってください。B601-RS には**48 V 電源と 48 V 放電モジュール**を使用してください。写真の **24 V** 版は、ポートの位置を示すためだけに掲載しています。24 V モジュールを 48 V 電源に接続しないでください。
:::

モジュールを開梱し、電源入力（**PWR IN**）、アーム出力（**PWR OUT**）、**CAN IN** の各端子を確認します。白い制動抵抗器の線 2 本は、**R−** と **R+** に接続したままにします。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/ports.webp" alt="Power and signal input, arm output and CAN IN terminals on the discharge module" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

配線方法を 1 つ選択します。PCAN アダプターに **H** と **L** の端子がある場合は、直接接続します。信号・電源分離ボードを引き続き使用する場合は、モジュールの入力に **SIG IN** と表示され、**XT30（2+2）**コネクターに対応していることを確認します。両端がストレートコネクターのケーブルがもう 1 本必要です。

<Tabs>

<TabItem value="pcan" label="PCAN に直接接続">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>CAN の線を差し込む</h4>
    <p className="rebot-step-label">ステップ 1</p>

ケーブルキットから黒い絶縁線を 2 本取り出します。ドライバーで **CAN IN** の **H** と **L** のネジを緩めます。各端子に線を 1 本ずつ差し込みます。反対側の端に H と L のラベルを付け、区別できるようにします。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/loosen-can.webp" alt="Loosening the CAN IN terminal screws" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/can-wires.webp" alt="Black wires inserted into the H and L terminals" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>線を固定して PCAN アダプターを接続する</h4>
    <p className="rebot-step-label">ステップ 2</p>

両方のネジを締め、各線を軽く引っ張って固定されていることを確認します。反対側の端を PCAN アダプターに接続し、**H を H に**、**L を L に**合わせます。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/secure-can.webp" alt="Tightening the H and L terminal screws" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/pcan.webp" alt="Two black signal wires between CAN IN and the PCAN adapter" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>電源ケーブルとアームのケーブルを接続する</h4>
    <p className="rebot-step-label">ステップ 3</p>

電源を切ったまま、**XT30** 電源ケーブルを **PWR IN** に差し込みます。**XT30（2+2）**電源・信号ケーブルを使用して、**PWR OUT** をアームのベースにあるモーター 1 に接続します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/xt30-input.webp" alt="XT30 power plug entering PWR IN" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/direct-wiring.webp" alt="Completed direct connections from the PCAN adapter, supply and arm to the module" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>
</div>

</TabItem>

<TabItem value="splitter" label="分離ボードを使用">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>電源・信号ケーブルを 2 本用意する</h4>
    <p className="rebot-step-label">ステップ 1</p>

両端がストレートコネクターの **XT30（2+2）**ケーブルを 2 本使用します。電源を切った状態で、上記の標準配線の手順に従って電源と USB-CAN アダプターをボードに接続します。ボードとアームがすでにケーブルで接続されている場合は、アーム側を抜き、次のステップで再利用します。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/straight-cables.webp" alt="Two XT30 (2+2) cables with straight connectors at both ends" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>ボードをモジュールの入力に接続する</h4>
    <p className="rebot-step-label">ステップ 2</p>

1本目のケーブルを、ボードの **XT30 (2+2)** 出力からモジュールの **PWR IN / SIG IN** に接続します。このケーブルは電源と CAN 信号の両方を伝送します。**CAN IN** のねじ端子は使用しません。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-input.webp" alt="First cable plugged into PWR IN / SIG IN on the module" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/splitter.webp" alt="Other end of the first cable connected to the splitter board output" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>モジュールの出力をアームに接続する</h4>
    <p className="rebot-step-label">ステップ 3</p>

2本目のケーブルを **PWR OUT** からアームの根元にあるモーター 1 に接続します。ケーブルをたどり、**分岐ボード → 放電モジュール → アーム**の順に接続されていることを確認します。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-wiring.webp" alt="Discharge module wired between the splitter board and the arm base" width={750} height={563} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>
</div>

</TabItem>

</Tabs>

**電源を入れる前に**、電源電圧がモジュールとアームの両方に適合していることを確認してください。入力と出力の接続を確認し、すべてのプラグと端子がしっかり固定されていることを確認します。アームを固定し、作業範囲内に障害物がないことを確認してから電源を入れてください。USB ケーブルのコンピューター側は、シリアルポートのバインド時まで接続しないでください。

## MotorBridge を使用してアームをキャリブレーションし、初回動作を完了する

:::tip

1. **MotorBridge** プラットフォームをご活用ください。このワンストップソリューションは、[Damiao](https://www.seeedstudio.com/DIP-Servo-Motor-24V-120RPM-Brushless-98-9mm-4P-L56-W56-H46mm-p-6660.html)、[RobStride](https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html)、[HighTorque](https://www.seeedstudio.com/Hightorque-HTDW-4438-30-NE-Gear-Motor-p-6482.html)、[MyActuator](https://www.seeedstudio.com/Myactuator-X4-P36-Planetary-Actuator-p-6469.html)、Hexfellow など、対応機種が拡大し続けているモーターや、reBot などの継続的に更新されるロボットアームをサポートしています。初心者にも使いやすく、開発者向けに Web UI の機能に対応した Python SDK を提供します。

2. reBot 向けの MotorBridge の機能には、ワンクリックでのゼロ点キャリブレーション、パラメーターの書き込み、ドラッグ＆ドロップによるモーター制御、組み込みのモデル可視化機能があります。

3. MotorBridge は **Windows、Ubuntu、macOS** に対応しています。

:::

:::tip

1. 仮想マシンではデモを安定して動作させるための十分な性能が得られず、設定上の問題が発生する可能性があります。可能な限り Ubuntu の実機を使用してください。

   **Ubuntu 24.04 LTS** のインストールを推奨します。

2. （ベータ版）エージェントにロボットアームの初期化を依頼できます。次のプロンプトを送信してください：

```text
Please follow the process in AGENTS.md (https://github.com/Welt-liu/reBot-B601-Agent-Guide/blob/main/en/AGENTS.md) to help the user complete the initialization of a new robotic arm.
```

組み立て済みキットを購入した場合は、モーター ID の設定手順でエージェントに次のように伝えてください：「組み立て済みキットを購入しました。モーター 1～7 をスキャンし、オンラインであることを確認してください。モーター ID は書き換えないでください。」

3. エージェントは CLI コマンドでモーター ID を書き込みますが、この Wiki では Web UI を使用します。どちらの方法でも動作します。

:::

### ソフトウェアのセットアップとキャリブレーションの手順

以下の手順を順番に実行して Miniforge をインストールし、reBot 開発用の独立した Python 環境を作成します。

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Miniforge をインストールする</h4>
      <p className="rebot-step-label">ステップ 1</p>

お使いのオペレーティングシステムに対応する Miniforge をダウンロードしてインストールします：

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Jetson\Raspberry Pi">

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

インストール中は、<kbd>Enter</kbd> を押して続行し、利用規約に同意するために `yes` を入力します。Conda を初期化するかどうかを尋ねられたら、`yes` を入力します。

ターミナルを再起動し、`conda --version` でインストールを確認します。

:::tip `conda` が見つからない場合
Miniforge を読み込み、Bash を初期化します：

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init bash
```

:::

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-MacOSX-$(uname -m).sh"
bash Miniforge3-MacOSX-$(uname -m).sh
```

インストール中は、<kbd>Enter</kbd> を押して続行し、利用規約に同意するために `yes` を入力します。Conda を初期化するかどうかを尋ねられたら、`yes` を入力します。

ターミナルを再起動し、`conda --version` でインストールを確認します。

:::tip `conda` が見つからない場合
Miniforge を読み込み、現在の macOS バージョンのデフォルトシェルである Zsh を初期化します：

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init zsh
```

:::

</TabItem>
<TabItem value="windows" label="Windows">

[Miniforge のリリースページ](https://github.com/conda-forge/miniforge/releases)を開き、最新の `Miniforge3-Windows-x86_64.exe` を探してダウンロードします。

:::tip ターミナル用に Conda を初期化する
**Git Bash ユーザーの場合：** `conda` が見つからない場合は、まず Conda を読み込みます：

```bash
# Temporary: replace <install_path> with the actual path
source <install_path>/etc/profile.d/conda.sh

# Permanent: add it to bashrc once
echo 'source <install_path>/etc/profile.d/conda.sh' >> ~/.bashrc
source ~/.bashrc
```

PowerShell の場合は、次のコマンドで Conda を初期化します：

```bash
conda init powershell
```

:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>base 環境の自動有効化を無効にする（任意）</h4>
      <p className="rebot-step-label">ステップ 2</p>

Miniforge が Conda を初期化すると、新しいターミナルを開くたびに `(base)` 環境が自動的に有効になります。システム環境で開始したい場合は、base 環境の自動有効化を無効にします：

```bash
conda config --set auto_activate_base false
```

**確認：** 現在のターミナルを閉じ、新しいターミナルを開きます。接頭辞 `(base)` が表示されなくなっているはずです。必要に応じて `conda activate rebot` で reBot 環境を手動で有効にします。

**デフォルトに戻す：** `conda config --set auto_activate_base true` を実行すると、base 環境の自動有効化が再び有効になります。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>Python 環境を作成する</h4>
      <p className="rebot-step-label">ステップ 3</p>

Python 3.12 環境を作成します：

```bash
conda create -y -n rebot python=3.12
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>環境を有効にする</h4>
      <p className="rebot-step-label">ステップ 4</p>

reBot 用に新しいターミナルを開くたびに、次のコマンドを実行します：

```bash
conda activate rebot
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Motorbridge をインストールする</h4>
      <p className="rebot-step-label">ステップ 5</p>

reBot の仮想環境を有効にした後、次のコマンドを実行して motorbridge をインストールします：

:::tip macOS ユーザーへの注意
macOS での遠隔操作中にフレームレートが低下する場合、WCH CH34x ドライバーのバージョンが古いことが原因の可能性があります。**macOS 10.14 以降**には、`AppleUSBCHC0M` ドライバーが標準搭載されています。古いドライバーをアンインストールして macOS 標準のドライバーに切り替えることで、フレームレートの改善が期待できます。
:::

```bash
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">6</span>
<div className="rebot-step-content">
      <h4>PCAN-USB を設定する</h4>
      <p className="rebot-step-label">ステップ 6</p>

ロボットアームとの通信のために、PCAN-USB デバイスを CAN バス上で 1Mbps で動作させます。

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Raspberry Pi">

```bash
# The kit includes PCAN-USB, which should normally show up as can0 or can1
sudo modprobe peak_usb
ip -br link

# If can0 appears, set the bitrate
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

:::tip 注意
ドライバーのインストール後に PCAN デバイスのファームウェアが正しくない場合は、以下のセクションを展開し、PCAN ファームウェアをダウンロードして、復旧手順に従ってください。
:::

<details className="rebot-demo-details">
<summary>PCAN ファームウェアのダウンロードとドライバーの修復手順 - Ubuntu</summary>

Ubuntu ユーザーはこのガイドを参照してください

1.> 📦 [クリックして USB2CAN.zip をダウンロード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.USB2CAN を BOOT に切り替えます

3.ステップ 1 の USB2CAN.zip を展開し、USB2CAN.zip 内の flash_pcan_ubuntu.sh と pcan_canable_hw.bin を同じディレクトリに配置してください

[クリックして flash_pcan_ubuntu.sh をダウンロード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_ubuntu.sh)

別のコンピューターから転送する場合（例：scp）：

```text
scp flash_pcan_ubuntu.sh pcan_canable_hw.bin seeed@your_Ubuntu_IP:~/Downloads/
```

または、USB フラッシュドライブにコピーして Ubuntu マシンに接続するだけでも構いません。ファイルが ~/Downloads、現在のディレクトリ、または /tmp にあれば、スクリプトが自動的に検出します。

4.実行します：

```text
bash flash_pcan_ubuntu.sh
```

パスワードを入力し、完了するまで待ちます

完了後、「120R」に戻します

USB を接続し直します。

</details>

</TabItem>

<TabItem value="Jetson" label="Jetson">

ファイルをダウンロードします：[peak-linux-driver-9.2.0.tar.gz](https://www.peak-system.com/quick/PCAN-Linux-Driver?_gl=1*1shem7p*_up*MQ..*_gs*MQ..&gclid=CjwKCAjwj7HTBhBiEiwA8s35OkNgKcwSr95URUncy5ADLlO-AjdZSFxtqTgof7UY2-LgkXWyoHMX3RoC0i4QAvD_BwE&gbraid=0AAAAAD_YjBa3gnuD4t8dG6dxnFEdZOcTz)

- brltty を削除する
Jetson では、brltty がリーダーの使用する USB シリアルポートを占有する場合があります。まず削除します：

```bash
sudo apt remove -y brltty
```

- 依存関係をインストールする

```bash
sudo apt update
sudo apt install -y \
    build-essential \
    gcc \
    g++ \
    make \
    libpopt-dev \
    can-utils \
    ethtool
```

現在のカーネルヘッダーディレクトリが存在することを確認します：

```bash
ls -l /lib/modules/$(uname -r)/build
```

- PEAK SocketCAN ドライバーをコンパイルする
PEAK Linux Driver 9.2.0 をダウンロードして展開し、ソースディレクトリに移動します：

```bash
tar -xvf peak-linux-driver-9.2.0.tar.gz
cd ~/peak-linux-driver-9.2.0
```

以前のビルド成果物を削除します：

```bash
make clean
```

netdev モードでコンパイルします：

```bash
make netdev
```

netdev モードでは、PCAN-USB が Linux SocketCAN ネットワークインターフェースとして登録されます。
単に `make` を実行**しないでください**。単独の `make` は chardev モードでビルドしますが、LeRobot と motorbridge-cli は SocketCAN インターフェースを使用します。

- ドライバーをインストールして読み込む
ドライバーをインストールします：

```bash
sudo make install
sudo depmod -a
```

pcan カーネルモジュールを読み込みます：

```bash
sudo modprobe pcan
```

起動時の自動読み込みを有効にします：

```bash
echo pcan | sudo tee /etc/modules-load.d/pcan.conf
```

ドライバーが読み込まれていることを確認します：

```bash
ip -br link | grep can
```

期待される出力：

```
can0             DOWN           <NOARP,ECHO>
can1             DOWN           <NOARP,ECHO>
.....
```

- ロボットアームに対応する PCAN インターフェースを確認する

```bash
for i in /sys/class/net/can*; do [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"; done
```

ここに表示されるインターフェースは PEAK PCAN-USB デバイスです。例：

```
can2
```

- `pcan_refresh` コマンドを永続化する
Linux の環境変数は再起動後に保持されず、PCAN インターフェースの番号も変わる場合があります。より確実な方法は、更新関数を永続的に定義し、ターミナルを開いた後に実行することです。

関数を `~/.bashrc` に追加します：

```bash
grep -q '^pcan_refresh()' ~/.bashrc || cat >> ~/.bashrc <<'EOF'

pcan_refresh() {
    local iface
    iface=$(sudo setup-pcan-if) || return 1
    export PCAN_IF="$iface"
    echo "PCAN_IF=$PCAN_IF"
}
EOF
```

```bash
source ~/.bashrc
```

再起動後または PCAN-USB の再接続後に、これを実行します：

```bash
pcan_refresh
```

成功すると、次のように出力されます：

```
PCAN_IF=can1
```

以降のすべてのコマンドでは、`can1` や `can2` を直接指定する代わりに `$PCAN_IF` を使用します。

```bash
sudo modprobe peak_usb
ip -br link

# If $PCAN_IF appears, set the bitrate
sudo ip link set $PCAN_IF down 2>/dev/null
sudo ip link set $PCAN_IF type can bitrate 1000000 restart-ms 100
sudo ip link set $PCAN_IF up
```

</TabItem>
<TabItem value="macos" label="macOS">

`libPCBUSB.dylib` を読み込めない場合は、まず PCBUSB をインストールします：

```zsh
curl -L -o macOS_Library_for_PCANUSB_v0.13.tar.gz \
  https://raw.githubusercontent.com/tianrking/motorbridge/main/third_party/pcan/macos/macOS_Library_for_PCANUSB_v0.13.tar.gz
tar -xzf macOS_Library_for_PCANUSB_v0.13.tar.gz
cd PCBUSB
sudo ./install.sh
```

`install.sh` は `libPCBUSB.dylib` のみを作成します。motorbridge のネイティブローダーは `dlopen` で `PCBUSB` という名前をそのまま使用するため、このシンボリックリンクを追加します。これがないと、`libPCBUSB.dylib` の ctypes チェックが成功しても、アームへの接続は `load PCBUSB failed` というエラーで失敗します：

```zsh
sudo ln -sf /usr/local/lib/libPCBUSB.dylib /usr/local/lib/PCBUSB
```

motorbridge-gateway が実行時に PCBUSB を検出できるように、`DYLD_FALLBACK_LIBRARY_PATH` を設定します。`DYLD_LIBRARY_PATH` よりも FALLBACK を優先してください。後者はプロセス全体の dyld のデフォルト検索順序を上書きし、無関係なソフトウェアに問題を引き起こす可能性があります。`conda activate rebot` を実行するたびに自動的に有効になるよう、conda 環境にアクティベーションスクリプトを作成します：

```bash
mkdir -p "$CONDA_PREFIX/etc/conda/activate.d"
cat > "$CONDA_PREFIX/etc/conda/activate.d/env_vars.sh" << 'EOF'
export DYLD_FALLBACK_LIBRARY_PATH="/usr/local/lib${DYLD_FALLBACK_LIBRARY_PATH:+:$DYLD_FALLBACK_LIBRARY_PATH}"
EOF

echo $DYLD_FALLBACK_LIBRARY_PATH
```

任意：sudo を使用しない場合（共有マシン）は、`~/.local/lib` にインストールします。motorbridge のソースツリーがある場合：

```bash
./scripts/setup_pcbusb_macos.sh --user-local
ln -sf "$HOME/.local/lib/libPCBUSB.dylib" "$HOME/.local/lib/PCBUSB"
```

conda のアクティベーションスクリプトで、`/usr/local/lib` の代わりに `$HOME/.local/lib` を指定します。

準備が整っているか確認します。まず PCAN アダプターを接続します。`ctypes.CDLL('libPCBUSB.dylib')` は有効な実行時チェックではありません。motorbridge はその名前を読み込まないためです。

```zsh
# Check Python package and CLI are ready
python3 -c "import motorbridge; print('motorbridge OK')"
motorbridge-cli --help

# Native loader dlopens the bare name PCBUSB
python3 -c "import ctypes; ctypes.CDLL('PCBUSB'); print('PCBUSB load OK')"

# Real runtime check (can0 maps to PCAN_USBBUS1 on macOS)
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
```

:::tip 注意
ドライバーのインストール後に PCAN デバイスのファームウェアが正しくない場合は、以下のセクションを展開し、PCAN ファームウェアをダウンロードして、復旧手順に従ってください。
:::

<details className="rebot-demo-details">
<summary>PCAN ファームウェアのダウンロード &amp; ドライバーの修復手順 - macOS</summary>

Mac ユーザーはこのガイドを参照してください

1.> 📦 [クリックして USB2CAN.zip をダウンロード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.USB2CAN を BOOT に切り替えます

3.手順 1 の USB2CAN.zip を展開し、flash_pcan_mac.sh と（USB2CAN.zip 内の）pcan_canable_hw.bin を同じディレクトリに配置してください

[クリックして flash_pcan_mac.sh をダウンロード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_mac.sh)

別のコンピューターから転送する場合（例：scp）：

```text
scp flash_pcan_mac.sh pcan_canable_hw.bin seeed@your_MAC_IP:~/Downloads/
```

または、USB フラッシュドライブにコピーして Mac に接続するだけでも構いません。ファイルが ~/Downloads、現在のディレクトリ、または /tmp にあれば、スクリプトが自動的に検出します。

4.実行します：

```text
bash /Users/"your_username"/Downloads/flash_pcan_mac.sh "/Users/"your_username"/Downloads/pcan_canable_hw.bin"
```

上記のコマンドは、ファイルが Mac のダウンロードフォルダーに配置されていることを前提としています。実際のパスに合わせて調整してください

パスワードを入力し、完了するまで待ちます

完了後、「120R」に戻します

USB を接続し直します。

</details>

</TabItem>
<TabItem value="windows" label="Windows">

[PEAK-System_Driver-Setup.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/PEAK-System_Driver-Setup.zip) をダウンロードし、PCAN-USB ドライバーをインストールします。

:::tip 注意
ドライバーのインストール後にデバイスマネージャーで **PCAN-USB** が検出されない場合は、以下のセクションを展開し、PCAN ファームウェアをダウンロードして、復旧手順に従ってください。
:::

<details className="rebot-demo-details">

<summary>PCAN ファームウェアのダウンロード &amp; ドライバーの修復手順 - Windows</summary>

ドライバーのインストール後も PCAN-USB が動作せず、デバイスマネージャーに下図の **PCAN-USB** デバイスが表示されない場合は、PCAN ファームウェアパッケージをダウンロードし、以下の手順に従って DFU ドライバーをインストールしてファームウェアを書き直してください。

![デバイスマネージャーで検出された PCAN-USB](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/01-pcan-usb-device.png)

> 📦 [USB2CAN.zip をダウンロード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

### DFU ドライバーをインストールする

1. ダウンロードしたパッケージを展開します。`Dfu tool` フォルダーと `pcan` フォルダーが含まれています。

![パッケージから展開された Dfu tool フォルダーと pcan フォルダー](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/02-extracted-folders.png)

2. `Dfu tool` フォルダーを開き、`.exe` インストーラーを実行します。インストール後、ドライバーのインストールパスを控えます。例：

```text
C:\Program Files (x86)\STMicroelectronics\Software\DfuSe v3.0.6\Bin\Driver
```

![DfuSe インストーラーとドライバーのインストールパス](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/03-dfuse-install-location.png)

3. USB2CAN モジュールの DIP スイッチを **BOOT** に設定し、モジュールをコンピューターに接続します。

![USB2CAN の DIP スイッチを BOOT に設定](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/04-usb2can-boot-switch.jpg)

4. **Device Manager** を開き、**Other devices → STM32 BOOTLOADER** を見つけて右クリックし、**Update driver**、**Browse my computer for drivers** の順に選択します。

![デバイスマネージャーの STM32 BOOTLOADER](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/05-stm32-bootloader.png)

![Browse my computer for drivers を選択](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/06-update-driver.png)

5. 先ほど控えた DfuSeDemo ドライバーのパスを場所の欄に貼り付け、**Include subfolders** を選択して **Next** をクリックします。

![DfuSeDemo ドライバーのパスを入力し、Include subfolders を選択](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/07-driver-path.png)

6. USB2CAN モジュールを取り外して再接続します。**STM Device in DFU Mode** として認識されれば、ドライバーの更新は成功です。

7. **DfuSeDemo** を開き、USB2CAN モジュールが正しく検出されることを確認します。

![DfuSeDemo が USB2CAN モジュールを正しく検出](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/08-dfuse-detects-usb2can.png)

### PCAN ファームウェアの書き込み

1. DfuSeDemo で **Upgrade or Verify Action → Choose...** をクリックし、展開した `pcan` フォルダーからファームウェアを選択します。
2. **Upgrade** をクリックし、確認ダイアログで **Yes** をクリックして、ファームウェアの書き込みが完了するまで待ちます。その後、DfuSeDemo を閉じることができます。

![DfuSeDemo で PCAN ファームウェアを選択し、Upgrade をクリック](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/09-select-pcan-firmware.png)

![ファームウェアのアップグレードが完了](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/10-firmware-upgrade-complete.png)

### デバイスの復旧と確認

USB2CAN モジュールを取り外し、DIP スイッチを **120R** に設定してから、コンピューターに再接続します。デバイスマネージャーを開きます。デバイスが **PCAN-USB** として認識されていれば、問題は解決しており、このガイドを続行できます。

![デバイスマネージャーで PCAN-USB が正常に検出された状態](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/11-pcan-usb-recognized.png)

</details>

</TabItem>

</Tabs>
<!-- ### 3. モーター ID の書き込み

:::tip 組み立て済みキットをご利用の場合は、この手順をスキップしてください
:::

ドライバーを使用してすべてのモーターケーブルを取り外し、1 台のモーターを USB-CAN モジュールに接続します。

次のコマンドを実行して、モーターが検出されるかスキャンします。工場出荷時の ID は 127 の場合があります。

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 126 --end-id 127 --timeout-ms 300
```

モーターの現在の ID を確認したら、変更コマンドを実行します（注意：複数のモーターを同時に接続すると、すべての ID が上書きされるため、同時に接続しないでください）：

```bash
# Example: Change ID 127 to 5
motorbridge-cli id-set --vendor robstride --channel can0 --motor-id 127 --new-motor-id 5
```

すべてのモーター ID の書き込みが完了するまで、上記の手順を繰り返します。その後、すべてのモーターケーブルを接続し、次のコマンドを実行して最終確認を行います。7 台のモーターが検出されれば完了です。

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
``` -->


</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">7</span>
<div className="rebot-step-content">
      <h4>MotorBridge Gateway によるゼロ点の書き込みとデバッグ</h4>
      <p className="rebot-step-label">ステップ 7</p>

#### モーターのリセット前に

モーターパラメーターを設定する前に、以下の準備事項と安全規則を確認してください：

- 固定用クランプを 2 個（サイズ 3 インチ以上）と、48V XT30 出力のスイッチング電源を用意してください（信頼できるメーカーの製品を選び、粗悪な電源は使用しないでください）。
- デバッグおよび動作中は、1 メートル以上の安全距離を保ってください。
- モーターの活線挿抜は行わないでください。XT30 2+2 コネクターを抜き差しする前に、電源を切ってください。
- モーターに過負荷や過速度をかけないでください。起動前に配線と締結部品を確認し、湿度が高い場所、高温の場所、ほこりの多い場所では使用しないでください。
- 装置の暴走を防ぐため、プログラムパラメーターと非常停止機能を適切に設定してください。
- **上記の規則を必ず厳守してください。規則に従わない操作や人的ミスによって生じたリスクおよび損失について、販売者は責任を負いません。**


#### Web UI によるゼロ点の書き込みとデバッグ

ブラウザーで [motorbridge-studio](https://motorbridge.github.io/motorbridge-studio/) を開き、Help オプションをクリックして、オペレーティングシステムとドライバーボードに対応するコマンドをコピーします。IP アドレスとポート番号を確認し、ターミナルで Enter キーを押して実行します。


```bash
motorbridge-gateway --bind 127.0.0.1:9002  
```

macOS：

```bash
motorbridge-gateway --bind 127.0.0.1:9002 
```

または

```bash
DYLD_FALLBACK_LIBRARY_PATH=/usr/local/lib motorbridge-gateway --bind 127.0.0.1:9002 
```

#### RS モーター制御パラメーターの初期化

:::warning 初回使用前にパラメーターの初期化を完了してください

reBot Arm B601-RS のサンプルのほとんどは MIT モードで動作します。ネイティブの位置（`pos_vel`）モードでは、位置ループゲイン `loc_kp` と最大速度 `vel_max` を直接使用します。その動作は、速度ループゲイン `spd_kp` と加速度パラメーター `acc_rad` の影響も受けます。推奨される B601-RS パラメーターが初期化されていない場合や、各関節に保存されたパラメーターが一致していない場合、位置モードで応答、速度、加減速の動作に異常が生じることがあります。

まず、[MotorBridge Studio](https://motorbridge.github.io/motorbridge-studio/) の **Robot Model** で `rebot-arm-robstride` を選択し、スキャンして関節 1～7 がすべてオンラインであることを確認してから、上記のロボットアームのゼロ点校正を完了します。その後、次の手順を実行します：

1. **Read Parameters** をクリックして、オンラインのすべての関節に現在保存されているパラメーターを読み取ります。この操作はデータの読み取りのみを行い、モーターを変更しません。制御パラメーターの読み取りが成功したことがページに表示されるまで待ち、現在の値を記録として保存します。
2. **Apply Default Template** をクリックし、reBot Arm RobStride のデフォルトパラメーターテンプレートが関節 1～7 に適用されたことがページに表示されるのを確認します。この操作は推奨値をページに読み込むだけで、モーターにはまだ書き込みません。

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/en_b601_rs_motorbridge_read_params.png" alt="Read the B601-RS motor parameters and apply the default template" />
</div>

3. **Write Parameters** をクリックします。ロボットアームが安全に支えられ、周囲に人や障害物がないことを確認してから、ダイアログで書き込みを確定します。パラメーターの書き込み中は、電源を切ったり、モーターケーブルを抜き差ししたりしないでください。

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/en_b601_rs_motorbridge_write_params.png" alt="Confirm writing the B601-RS motor parameters" />
</div>

4. 書き込みが完了すると、MotorBridge Studio はパラメーターを自動的に読み戻します。書き込み後の読み戻し検証で値が一致したことがページに表示されれば、初期化は成功です。

:::

</div>
</section>
</div>

</div>
