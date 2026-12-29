---
description: このガイドでは、購入オプション、組み立て、キャリブレーション、ソフトウェア設定など、reBot Arm B601-DM の使用開始に必要な手順を説明します。
title: B601-DM クイックスタート
keywords:
  - reBot
  - B601-DM
  - ロボットアーム
  - ロボット
  - Lerobot
  - Pinocchio
  - 6 自由度
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
slug: /rebot_b601_dm_getting_started
translation:
  skip: [zh-CN]
last_update:
  date: 2026-07-28
  author: LiuJunjie
createdAt: '2026-04-13'
updatedAt: '2026-10-30'
url: https://wiki.seeedstudio.com/ja/rebot_b601_dm_getting_started/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-DM クイックスタート

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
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
  reBot Arm プロジェクトは [GitHub](https://github.com/Seeed-Projects/reBot-DevArm) でオープンソースとして公開されています。ぜひリポジトリにアクセスしてスターを付けてください！リポジトリには完全な BOM が含まれています。このガイドでは、B601-DM の組み立てから操作までを説明します。
</div>

<GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />

## プロジェクト紹介

**reBot-DevArm（reBot Arm B601 DM および reBot Arm B601 RS）**は、身体性知能の学習のハードルを下げることを目的としたロボットアームプロジェクトです。私たちは**「真のオープンソース」**を重視し、コードだけでなく、以下のすべてを惜しみなくオープンソースとして公開しています：

- 🦾 **2 種類のモーターに対応したオープンソースのロボットアーム**：同じ外観の RoboStride モーター版と Damiao モーター版のすべてのオープンソースファイルを提供します。
- 🛠️ **ハードウェア設計図**：板金部品と 3D プリント部品のソースファイル。
- 🔩 **BOM（部品表）**：すべてのネジの仕様と購入リンクまで詳細に記載。
- 💻 **ソフトウェアとアルゴリズム**：Python SDK、ROS1/2、Isaac Sim、LeRobot など。

:::tip
組み立て済みキットを購入した場合は、この記事の最後にある**ステップ 3** のチュートリアル動画に直接進み、動画に従ってください。モーター ID の書き込みやゼロ位置のキャリブレーションは不要です。

仮想マシンではデモの実行に十分な性能が得られず、設定上の問題もあることが確認されています。ロボットアームの制御には Ubuntu を搭載した実機の使用を推奨します。

**Ubuntu 24.04 LTS** のインストールを推奨します。
:::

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

1. ロボットアームには電源が標準で付属していません。ご自身でバッテリーを接続するか、当社のオープンソースの [24V 14.6A MeanWell 電源](https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-DM-p-6874.html)を購入するか、[Amazon](https://www.amazon.com/MEAN-WELL-LRS-350-24-350-4W-Switchable/dp/B013ETVO12/ref=sr_1_1?crid=36B2HIB8MM2IT&dib=eyJ2IjoiMSJ9.vpZwmjb4m5KMNcsg2Kb7wr8DDWa-ryUqO5fConlxqlsGoTVB5HN2uBBnRNZI0kcACiaR5DKFiYWvIHLEUN3luZqJAzogeQkeT-fol0m835-oBBWSud1ixkGayrl5nRsF5KMgfvkwAIW949dTTpU2CWdNMrf8g43_vKWaytfX9SHeMJ1hmhS6Kab6fBgER6CgB47K_eEmoJj3KhrjJMtn980osDG-bCLniBcRAHThmXsVRVdpGPsmckGLLyaXrIGRG9plhKI-F7H8hfqW7vzGbwIV_bF8cFtRjdRm5Shtb0o.ekLYD0hsc1Uzji4qKl0Q0USpDTr92JEMQobBXl9lYD0&dib_tag=se&keywords=LRS-350-24&qid=1780021690&s=industrial&sprefix=lrs-350-24%2Cindustrial%2C696&sr=1-1&th=1) で購入できます。無名メーカーや安全性の確認できない販売元から電源を購入しないでください。それに起因するリスクや結果は、各自の責任となります。

2. 家庭用電源の電圧が 220V の場合は、電源側面の電圧切り替えスイッチを 230V に設定してください。家庭用電源の電圧が 110V の場合は、115V に切り替えてください。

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
    <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100029903-gallery-6_1.jpg" alt="MeanWell power adapter for reBot Arm B601-DM" />
  </figure>
</div>

### 電源の組み立て

また、当社のオープンソースの 24V 14.6A MeanWell 電源用筐体を選び、ご自身で組み立てることもできます。手順書と BOM は [GitHub リポジトリ](https://github.com/LAN-GER/reBot-DevArm/tree/main/hardware/reBot_B601_DM)でオープンソースとして公開されています（電源の組み立て経験がある開発者にのみ推奨します）。

組み立て参考動画：

   <div class="video-container">
     <iframe width="900" height="600" src="https://www.youtube.com/embed/DHFA2UfQzUo?si=GYy-Z38qTUW6KPqq" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   </div>

## ステップ 1：[組み立てガイド](https://youtu.be/rfTQoFCfnMc)

組み立て前に：

- 組み立てを円滑に進めるため、以下の説明をよくお読みください。
  1. このキットには、外観が似たさまざまなネジや部品が含まれています。固定する前に仕様と向きを確認してください。
  2. 動画は 4 月上旬に撮影されました。細かな更新がある場合もありますが、組み立て方法は変わりません。実際に届いた部品を基準にしてください。
  3. 付属のネジにはネジロック剤が塗布されています。適切な工具または電動ドライバーを使用してください（電動ドライバーを推奨）。ネジ山をつぶさないよう、トルクを 3～6 kgf·cm に設定してください。ネジ山がつぶれた場合は直ちに作業を中止し、ネジを交換するか、位置を合わせ直してください。ネジ山がつぶれたネジロック剤付きのネジは取り外しが難しく、部品を損傷するおそれがあります。
  4. 組み立て中は安全を確保してください。指を挟んだり、けがをしたりしないよう注意してください。お子様が作業する場合は大人が監督してください。

  :::tip
  注意：組み立て動画に登場するモーター 5 とモーター 6 の間の D4 * 7 は取り付ける必要がありません。動画の誤りです。reBot Arm B601-DM の DIY 版を購入した場合、7 本の D4 * 7 ネジで組み立てを完了できます。
  :::

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/rfTQoFCfnMc?si=KkEfY0NePxC96Xdu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

配線チュートリアル動画：

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/vVxCOfu5ZCE" title="reBot-B601-DM Wiring" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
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


### reBot Arm 102（リーダーアーム）の固定と接続



<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>reBot Arm 102 を固定する</h4>
      <p className="rebot-step-label">ステップ 1</p>

木工用クランプを使用して、reBot Arm 102 を平らなテーブルに固定します。ベースを軽く押して、動かないことを確認してください。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>ケーブルを接続する</h4>
      <p className="rebot-step-label">ステップ 2</p>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>


接続は次の 2 つの経路で構成されます：

* **信号経路（アーム -> USB-C ケーブル -> コンピューター）**
  1. アームをコンピューターに接続するための USB-C ケーブルを用意します（**まだコンピューターには接続せず、シリアルポートのバインドに進んでデバイスをスキャンする際に接続してください**）。

* **電源経路（アーム -> 12 V 2 A 電源アダプター -> 電源タップ -> 電源オン）**
  1. **12 V 2 A 電源アダプター**をアームの電源コネクターに接続します。
  2. アダプターを電源タップに接続して、アームの電源を入れます。

</div>
</section>

</div>

### B601 DM（フォロワーアーム）の取り付けと接続

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>B601 DM の取り付け</h4>
      <p className="rebot-step-label">ステップ 3</p>

G クランプを使用して、B601 DM を安定した平らなテーブルに固定します。固定後、アームを左右にゆっくり回し、ベースが動かないことを確認します。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>ケーブルの接続</h4>
      <p className="rebot-step-label">ステップ 4</p>

放電モジュールを取り付ける場合は、[放電モジュールの接続](#放電モジュール)に進み、フォロワーアームを配線してください。

放電モジュールを使用しない標準配線の場合は、電源を切り、以下の信号経路と電源経路に従って接続します。

* **信号経路（アーム -> 信号・電源分離ボード -> USB-CAN ドライバーボード -> コンピューター）**
  1. XT30 2+2 ケーブルを使用して、最下部のモーターを信号・電源分離ボードに接続します。
  2. 2 ピン JST ケーブルを使用して、信号・電源分離ボードを USB-CAN ドライバーボードに接続します。
  3. 3 ピン JST ケーブルを使用して、最下部のモーターを USB-CAN ドライバーボードに接続します（これはデバッグ用ケーブルであり、接続しなくてもかまいません）。
  4. USB-CAN ドライバーボードをコンピューターに接続するための USB-C データケーブルを用意します（**まだコンピューターには接続せず、シリアルポートのバインドに進んでデバイスをスキャンする際に接続してください**）。

* **電源経路（アーム -> 信号・電源分離ボード -> 24 V 電源アダプター -> コンセント -> 電源オン）**
  1. XT30 2+2 ケーブルを使用して、最下部のモーターを信号・電源分離ボードに接続します。
  2. 信号・電源分離ボードを **24 V 電源アダプター**に接続します。
  3. 電源アダプターをコンセントに接続します。アームが固定され、ケーブルが正しく接続され、周囲に障害物がないことを確認してから、電源を入れます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-connect-follower-dm-en.webp" />
</div>

</div>
</section>

</div>

### 放電モジュールの接続（オプション） {#discharge-module}

アームが減速すると、モーターから電源にエネルギーが回生されます。[B601-DM 放電モジュール](https://www.seeedstudio.com/Rebotic-Power-Discharge-Module-for-reBot-Arm-B601-DM-p-6988.html)は、このエネルギーをブレーキ抵抗器で消費し、過電圧によるシャットダウンのリスクを低減します。

:::warning
ケーブルを接続または取り外す前に、電源を切ってください。B601-DM には**24 V 電源と 24 V 放電モジュール**を使用してください。B601-RS で使用する 48 V の部品は B601-DM と互換性がありません。
:::

モジュールを開梱し、電源入力（**PWR IN**）、アーム出力（**PWR OUT**）、**CAN IN** の各端子を確認します。ブレーキ抵抗器の 2 本の白いワイヤーは、**R−** と **R+** に接続したままにしてください。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/ports.webp" alt="Power and signal input, arm output and CAN IN terminals on the discharge module" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>2 ピンケーブルを用意し、端子を緩める</h4>
    <p className="rebot-step-label">ステップ 1</p>

ケーブルキットから、赤と黒のワイヤーで構成され、両端にプラグが付いた**2 ピンケーブル**を取り出します。ドライバーを使用して、モジュールの **CAN IN** コネクターにある **H** と **L** の端子ネジを緩めます。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/module-and-cable.webp" alt="24 V discharge module, braking resistor and red and black two-wire cable with a 2-pin plug at each end" width={750} height={1000} loading="lazy" style={{width: "100%", maxWidth: 360, height: "auto"}} />
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>片方のプラグを切り取り、ワイヤーの被覆を剥く</h4>
    <p className="rebot-step-label">ステップ 2</p>

**プラグは片方だけ切り取ってください。**もう一方のプラグは USB-CAN ドライバーボード用にそのまま残します。切断した側の赤と黒のワイヤーを分け、それぞれの先端の被覆を少し剥きます。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/cut-connector.webp" alt="Cutting off one of the two 2-pin plugs" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/strip-wires.webp" alt="Stripped red and black wires with the 2-pin plug intact at the other end" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>CAN ワイヤーの接続と固定</h4>
    <p className="rebot-step-label">ステップ 3</p>

**CAN IN** の表示に従い、**赤いワイヤーを H** に、**黒いワイヤーを L** に差し込みます。両方のネジを締め、それぞれのワイヤーを軽く引いて、しっかり固定されていることを確認します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/can-h-l.webp" alt="Red wire inserted into H and black wire into L on CAN IN" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/secure-wires.webp" alt="Tightening the CAN IN terminal screws" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>24 V 電源ケーブルとアームの接続</h4>
    <p className="rebot-step-label">ステップ 4</p>

電源はコンセントから外したままにしてください。24 V 電源の **XT30** ケーブルを **PWR IN** に接続します。**XT30（2+2）**電源・信号ケーブルを使用して、**PWR OUT** をアームのベースにあるモーター 1 に接続します。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/xt30-input.webp" alt="XT30 plug from the 24 V supply connected to PWR IN" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/xt30-output.webp" alt="XT30 (2+2) cable from the arm connected to PWR OUT" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>USB-CAN ドライバーボードの接続</h4>
    <p className="rebot-step-label">ステップ 5</p>

残っている**2 ピンプラグ**を USB-CAN ドライバーボードの **2 ピンソケット**に差し込みます。下図のように、プラグが奥までしっかり差し込まれていることを確認します。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/usb-can-board.webp" alt="Remaining 2-pin plug connected to the DM USB-CAN driver board" width={750} height={1000} loading="lazy" style={{width: "100%", maxWidth: 360, height: "auto"}} />
</div>

  </div>
</section>
</div>

**電源を入れる前に**、電源電圧がモジュールとアームの両方に適合していることを確認してください。入力と出力の接続を確認し、すべてのプラグと端子がしっかり固定されていることを確認します。アームを固定し、作業範囲内に障害物がないことを確認してから電源を入れてください。USB ケーブルのコンピューター側は、シリアルポートのバインドまで接続しないでください。

## ステップ 2：モーター ID のリセット

:::tip
ロボットアームを組み立てる際は、モーター 1 とモーター 2 の間のケーブルハーネスを忘れずに接続してください。正確な位置は下図で強調表示されています。3 ピンケーブルの接続先を切り替える前に、現在のモーターが無効になっており、電源が切断されていることを確認してください。通電中の抜き差しや誤操作は、モーターパラメーターの異常を引き起こす可能性があります。

<div align="center">
    <img width={200}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1to2_ID_set.jpg" />
</div>
:::

### AI エージェント

:::tip
このセクションはベータ版です。使用中は安全上の注意事項を守ってください。AI の提案がこのドキュメントと異なる場合は、このガイドに従い、当社のエンジニアにサポートを求めてください。
:::

AI エージェントにこの作業を支援してもらうことができます。以下のプロンプトを AI アシスタントにコピーしてください：

```text

Please follow the workflow in AGENTS.md (https://github.com/Welt-liu/reBot-B601-RS-Skills/blob/main/en/AGENTS.md) to help me initialize the robotic arm.

```

### モーターをリセットする前に：

  モーターパラメーターを設定する前に、以下の準備事項と安全規則を確認してください：

- 工具用クランプ（3インチ以上）を2個と、24V 15AのXT30出力スイッチング電源を購入してください（信頼できるメーカーの製品を使用し、粗悪品は避けてください）。
- デバッグ中および動作中は1m以上の距離を保ってください。
- モーターの活線挿抜は禁止です。XT30 2+2インターフェースを抜き差しする前に電源を切ってください。
- 過負荷や過速度で使用しないでください。起動前に配線と締結部品を確認し、多湿、高温、粉塵の多い環境を避けてください。
- 暴走を防ぐため、プログラムのパラメーターと非常停止を適切に設定してください。
- **これらの規則を厳守してください。違法な操作や個人の過失によって生じたリスクや責任について、販売者は責任を負いません。**

### 準備リスト

#### ハードウェア

- [reBot Arm B601 DM ロボットアーム × 1](https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html)
- [USB-CANアダプターボード × 1](https://www.seeedstudio.com/DM-CAN-USB-Driver-Borad-p-6706.html)
- [信号・電源分離ボード × 1](https://www.seeedstudio.com/XT30-2-2-Power-Separation-Board-p-6707.html)
- 木工用クランプ × 2
- USB-Cケーブル × 1
- [24V 15A電源（XT30出力）× 1](https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html)
- [電源コード（米国）](https://www.seeedstudio.com/reServer-AC-US-p-5052.html) \  [電源コード（EU）](https://www.seeedstudio.com/reServer-AC-EU-p-5051.html)

#### コンピューターの要件

- デュアルブート対応のパソコン（Windows + Ubuntu / macOS）

#### ソフトウェア

- [ソフトウェアのダウンロードリンク](https://github.com/dmBots/motor-debugging-tool)

#### モーターIDの書き込みと有効化テスト

以下の表のパラメーターに従って、各関節モーターのCAN IDとマスターIDを設定してください。

| モーター番号 | モーターモデル | CAN ID | マスターID |
| :---: | :---: | :---: | :---: |
| モーター1 | J4340P | 0x01 | 0x11 |
| モーター2 | J4340P | 0x02 | 0x12 |
| モーター3 | J4340P | 0x03 | 0x13 |
| モーター4 | J4310 | 0x04 | 0x14 |
| モーター5 | J4310 | 0x05 | 0x15 |
| モーター6 | J4310 | 0x06 | 0x16 |
| モーター7 | J4310 | 0x07 | 0x17 |

:::danger
以下はモーター1を使用した操作例です。各関節モーターのCAN IDとマスターIDが上記の表に従って正しく設定されていることを確認してください。
:::
1.ホストソフトウェア**DM_Tools**を開き、対応するUSB COMポートを選択して、ボーレートを`921600`に設定します。接続に成功すると、`Serial`画面に情報が表示されます。

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_damiao_tool_en.png" width="800" />
</div>

2.3ピンケーブルを使用して、モーター1をUSB-CANアダプターボードに接続します。

3.接続後、`Parameter Settings`画面を開きます。`Read Parameters`をクリックして現在のパラメーターを取得し、`CAN ID`を`0x01`、`Master ID`を`0x11`に設定します。

4.設定後、`Write Parameters`をクリックしてパラメーターを保存します。

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_damiao_tool_en.png" width="800" />
</div>

:::tip
左側のオレンジ色の枠内にあるUSBモードは、現在の設定画面でモーターパラメーターの読み書きに使用する方法を示しています。
:::

5.`Debug`画面に移動します。`CAN ID`と`Master ID`が正しく設定されていることを確認してから、`Enable`をクリックします。モーターのインジケーターが緑色に点灯し、モーターが有効になったことを示します。これでモーター1のテストは完了です。

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_damiao_tool_en.png" width="800" />
</div>

:::tip
テスト後は、必ず`Disable`をクリックして有効状態を解除してください。
:::

**各モーターの3ピンケーブル接続箇所と有効化時の状態**

| モーター1の設定 | モーター2の設定 | モーター3の設定 | モーター4の設定 | モーター5の設定 | モーター6の設定 | モーター7の設定 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/4_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/5_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/6_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/7_ID_set.jpg" width="120" /> |

| モーター1の有効化 | モーター2の有効化 | モーター3の有効化 | モーター4の有効化 | モーター5の有効化 | モーター6の有効化 | モーター7の有効化 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/4_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/5_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/6_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/7_Enable2.jpg" width="120" /> |

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/uXuzs1qmj6A?si=lfgXXlF1awhtnvaA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## ステップ3：MotorBridgeを使用してアームをキャリブレーションし、初回動作を完了する

動画に従って、ロボットアームの組み立て、原点の初期化、モーターIDの設定などの準備が完了したことと思います。これで、公開されている一連のチュートリアルやツールを本格的に活用する準備が整いました。

:::tip

1. オールインワンソリューションである**MotorBridge**プラットフォームをお試しください。[Damiao](https://www.seeedstudio.com/DIP-Servo-Motor-24V-120RPM-Brushless-98-9mm-4P-L56-W56-H46mm-p-6660.html)、[Robstride](https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html)、[Hightorque](https://www.seeedstudio.com/Hightorque-HTDW-4438-30-NE-Gear-Motor-p-6482.html)、[Myactuator](https://www.seeedstudio.com/Myactuator-X4-P36-Planetary-Actuator-p-6469.html)、Hexfellowなど、対応モーターは拡大を続けています。また、reBotなどのロボットアームにも対応しており、対応機種は継続的に更新されています。初心者向けに設計されており、開発者向けには同じ機能を実装したPython SDKも提供しています。

2. ワンクリックでの原点設定、パラメーターの書き込み、UI上のドラッグ＆ドロップによるモーター制御、内蔵のモデル可視化画面など、reBotロボットアーム向けMotorBridgeの新機能や詳細をお試しください。

3. このツールは**Windows、Ubuntu、macOS**の各オペレーティングシステムに完全対応しています。

:::

動画とテキストのチュートリアルを参照してください。ロボットアームを制御する前に、原点を再度設定する必要があります。

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/SI1PRQYkhdg?si=E0m7uTF4IhCVZYl_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### ソフトウェアのセットアップとキャリブレーションの手順

以下の手順に従ってMiniforgeをインストールし、reBot開発用の独立したPython環境を作成します。

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Miniforgeのインストール</h4>
      <p className="rebot-step-label">ステップ1</p>

お使いのオペレーティングシステムに対応するMiniforgeをダウンロードしてインストールします。

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Jetson\Raspberry Pi">

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

インストール中は、<kbd>Enter</kbd>を押して続行し、`yes`と入力して利用規約に同意します。Condaを初期化するかどうかを尋ねられたら、`yes`と入力します。

ターミナルを再起動し、`conda --version`でインストールを確認します。

:::tip `conda`が見つからない場合
Miniforgeを読み込み、Bashを初期化します。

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

インストール中は、<kbd>Enter</kbd>を押して続行し、`yes`と入力して利用規約に同意します。Condaを初期化するかどうかを尋ねられたら、`yes`と入力します。

ターミナルを再起動し、`conda --version`でインストールを確認します。

:::tip `conda`が見つからない場合
Miniforgeを読み込み、現在のmacOSバージョンのデフォルトシェルであるZshを初期化します。

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init zsh
```

:::

</TabItem>
<TabItem value="windows" label="Windows">

[Miniforgeのリリースページ](https://github.com/conda-forge/miniforge/releases)を開き、最新の`Miniforge3-Windows-x86_64.exe`を探してダウンロードします。

:::tip ターミナル用にCondaを初期化する
**Git Bashユーザー：** `conda`が見つからない場合は、まずCondaを読み込みます。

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
      <h4>環境のセットアップ</h4>
      <p className="rebot-step-label">ステップ 2</p>

Python 3.12 で仮想環境を作成します：

```
conda create -y -n rebot python=3.12
```

次に仮想環境を有効化します。rebot を使用するためにシェルを開くたびに、この操作が必要です：

```bash
conda activate rebot
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>Motorbridge のインストール</h4>
      <p className="rebot-step-label">ステップ 3</p>

:::tip

**macOS ユーザーへの注意：**
macOS での遠隔操作中にフレームレートが低下する場合、古い WCH CH34x ドライバーが原因の可能性があります。**macOS 10.14 以降**には、`AppleUSBCHC0M` ドライバーが標準搭載されています。古いドライバーをアンインストールして macOS 標準のドライバーに切り替えることで、フレームレートの改善が期待できます。

:::

reBot の仮想環境を有効化した後、次のコマンドを実行して motorbridge をインストールします：

```bash
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>reBot アームの接続</h4>
      <p className="rebot-step-label">ステップ 4</p>

ロボットアームを USB ケーブルでコンピューターに接続し、電源を入れた後、シリアルポートのアクセス権限を 666 に設定する必要があります。（Windows では権限の設定は不要なため、この手順をスキップできます。）

```bash
sudo chmod 666 /dev/ttyACM*
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>MotorBridge の起動</h4>
      <p className="rebot-step-label">ステップ 5</p>

ブラウザーで [motorbridge-studio](https://motorbridge.github.io/motorbridge-studio/) を開き、Help をクリックして、オペレーティングシステムとドライバーボードに対応するコマンドをコピーします。IP アドレスとポート番号を確認し、ターミナルで Enter キーを押して実行します。

Windows の場合の例：

```bash
motorbridge-gateway -- --bind 127.0.0.1:9002 --vendor damiao --transport dm-serial --serial-port COM3 --serial-baud 921600 --model 4340P --motor-id 0x01 --feedback-id 0x11 --dt-ms 20
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/motorbridge_help.png" />
  </div>

</div>
</section>
</div>

</div>

## よくある質問

### 1. モーターの起動直後に大きな異音が発生する

- この問題は通常、ID の設定中に誤ってパラメーターのキャリブレーションが実行され、モーターの慣性などの工場出荷時の設定値が上書きされた場合に発生します。次の場所から入手できる **DMTool-v2.1.9.4.exe（Windows 専用）**を使用してください：
https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DMTool-v2.1.9.4.exe
ホストソフトウェアを使用して、同じモデルの正常なモーターからすべてのパラメーターをエクスポートし、故障したモーターにインポートします。対応する CAN ID を更新し、書き込んだパラメーターを保存してから、ゼロ点キャリブレーションを行います。

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/csbd_en.png" />
</div>

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/fix_param_en.png" />
</div>

[DM4310 のデフォルトパラメーター](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DM4310_Default_Parameters.txt)
[DM4340P のデフォルトパラメーター](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DM4340P_Default_Parameters.txt)

### 2. すべてのモーターの CAN ID が同じになっている

- **DMTool-v2.1.9.4.exe（Windows 専用）**でゼロ点キャリブレーションを行う際は、CAN ID フィールドの横にある Read または Set ボタンをクリックしないでください。デバッグインターフェースは CAN バスを介して通信するため、Set をクリックすると、CANBUS に接続されているすべてのモーターの CAN ID が同じになります。
