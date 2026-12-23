---
description: このガイドでは、購入方法、組み立て、キャリブレーション、ソフトウェア設定など、reBot Arm B601-DM の使用開始に必要な手順を説明します。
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
  reBot Arm プロジェクトは [GitHub](https://github.com/Seeed-Projects/reBot-DevArm) でオープンソースとして公開されています。ぜひリポジトリにアクセスしてスターを付けてください！リポジトリには完全な部品表が含まれています。このガイドでは、B601-DM の組み立てから操作までを説明します。
</div>

<GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />

## プロジェクト紹介

**reBot-DevArm（reBot Arm B601 DM および reBot Arm B601 RS）**は、身体性知能の学習を始めやすくすることを目指したロボットアームプロジェクトです。私たちは**「真のオープンソース」**を重視し、コードだけでなく、以下のすべてを惜しみなくオープンソースとして公開しています：

- 🦾 **2 種類のモーターに対応したオープンソースのロボットアーム**：同じ外観の RoboStride モーター版と Damiao モーター版のすべてのオープンソースファイルを提供します。
- 🛠️ **ハードウェア設計図**：板金部品と 3D プリント部品のソースファイル。
- 🔩 **BOM（部品表）**：すべてのネジの仕様と購入リンクまで詳しく記載。
- 💻 **ソフトウェアとアルゴリズム**：Python SDK、ROS1/2、Isaac Sim、LeRobot など。

:::tip
組み立て済みキットを購入した場合は、この記事の最後にある**ステップ 3** のチュートリアル動画に直接進み、動画に従ってください。モーター ID の書き込みやゼロ位置のキャリブレーションは不要です。

仮想マシンではデモの実行に必要な性能が不足し、設定上の問題も発生することが確認されています。ロボットアームの制御には Ubuntu の物理マシンを使用することを推奨します。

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

また、当社のオープンソースの 24V 14.6A MeanWell 電源用ケースを使用して、ご自身で組み立てることもできます。手順書と部品表は [GitHub リポジトリ](https://github.com/LAN-GER/reBot-DevArm/tree/main/hardware/reBot_B601_DM)でオープンソースとして公開されています（電源の組み立て経験がある開発者にのみ推奨します）。

組み立て参考動画：

   <div class="video-container">
     <iframe width="900" height="600" src="https://www.youtube.com/embed/DHFA2UfQzUo?si=GYy-Z38qTUW6KPqq" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   </div>

## ステップ 1：[組み立てガイド](https://youtu.be/rfTQoFCfnMc)

組み立て前に：

- 組み立てを円滑に進めるため、以下の説明をよくお読みください。
  1. このキットには、外観が似ているさまざまなネジや部品が含まれています。締め付ける前に仕様と向きを確認してください。
  2. 動画は 4 月上旬に撮影されました。細かな更新がある場合もありますが、組み立て方法は変わりません。実際に届いた部品を基準にしてください。
  3. 付属のネジにはネジロック剤が塗布されています。適切な工具または電動ドライバー（推奨）を使用してください。ネジ山をつぶさないよう、トルクを 3～6 kgf·cm に設定してください。ネジ山がつぶれた場合は直ちに作業を中止し、ネジを交換するか、位置を合わせ直してください。ネジ山がつぶれたネジロック剤付きのネジは取り外しが難しく、部品を損傷するおそれがあります。
  4. 組み立て中は安全に注意してください。指を挟んだり、けがをしたりしないようにしてください。お子様が作業する場合は大人が監督してください。

  :::tip
  注意：組み立て動画に登場するモーター 5 とモーター 6 の間の D4 * 7 は取り付ける必要がありません。これは動画の誤りです。reBot Arm B601-DM の DIY 版を購入した場合、7 本の D4 * 7 ネジで組み立てを完了できます。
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
B601 RS と B601 DM は外観が似ています。間違えないように注意してください。
:::


### reBot Arm 102（リーダーアーム）の固定と接続



<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>reBot Arm 102 の固定</h4>
      <p className="rebot-step-label">ステップ 1</p>

木工用クランプを使用して、reBot Arm 102 を平らなテーブルに固定します。ベースを軽く押して、動かないことを確認してください。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>ケーブルの接続</h4>
      <p className="rebot-step-label">ステップ 2</p>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>


接続は 2 つの経路で構成されます：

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
      <h4>B601 DM を取り付ける</h4>
      <p className="rebot-step-label">ステップ 3</p>

G クランプを使用して、B601 DM を安定した平らなテーブルに固定します。固定後、アームを左右にゆっくり回し、ベースが動かないことを確認します。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>ケーブルを接続する</h4>
      <p className="rebot-step-label">ステップ 4</p>

放電モジュールを取り付ける場合は、フォロワーアームの配線について[放電モジュールの接続](#放電モジュール)に進んでください。

放電モジュールを使用しない標準配線の場合は、電源を切り、以下の信号経路と電源経路に従ってください。

* **信号経路（アーム -> 信号・電源分離ボード -> USB-CAN ドライバーボード -> コンピューター）**
  1. XT30 2+2 ケーブルを使用して、最下部の最初のモーターを信号・電源分離ボードに接続します。
  2. 2 ピン JST ケーブルを使用して、信号・電源分離ボードを USB-CAN ドライバーボードに接続します。
  3. 3 ピン JST ケーブルを使用して、最下部の最初のモーターを USB-CAN ドライバーボードに接続します（これはデバッグ用ケーブルであり、接続しなくてもかまいません）。
  4. USB-CAN ドライバーボードをコンピューターに接続するための USB-C データケーブルを用意します（**まだコンピューターには接続せず、シリアルポートのバインドに進んでデバイスをスキャンする際に接続してください**）。

* **電源経路（アーム -> 信号・電源分離ボード -> 24 V 電源アダプター -> コンセント -> 電源オン）**
  1. XT30 2+2 ケーブルを使用して、最下部の最初のモーターを信号・電源分離ボードに接続します。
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

アームが減速すると、モーターから電源にエネルギーが戻されます。[B601-DM 放電モジュール](https://www.seeedstudio.com/Rebotic-Power-Discharge-Module-for-reBot-Arm-B601-DM-p-6988.html)は、このエネルギーをブレーキ抵抗器で消費し、過電圧によるシャットダウンのリスクを低減します。

:::warning
ケーブルを接続または取り外す前に、電源を切ってください。B601-DM には**24 V 電源と 24 V 放電モジュール**を使用してください。B601-RS で使用する 48 V 部品は B601-DM と互換性がありません。
:::

モジュールを開梱し、電源入力（**PWR IN**）、アーム出力（**PWR OUT**）、**CAN IN** の各端子を確認します。ブレーキ抵抗器の白い 2 本のワイヤーは、**R−** と **R+** に接続したままにします。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/ports.webp" alt="Power and signal input, arm output and CAN IN terminals on the discharge module" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

配線方法を 1 つ選択します。PCAN アダプターに **H** 端子と **L** 端子がある場合は、直接接続します。信号・電源分離ボードを引き続き使用する場合は、モジュールの入力に **SIG IN** と表示され、**XT30 (2+2)** コネクターに対応していることを確認します。両端がストレートコネクターのケーブルがもう 1 本必要です。

<Tabs>

<TabItem value="pcan" label="PCAN に直接接続">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>CAN ワイヤーを挿入する</h4>
    <p className="rebot-step-label">ステップ 1</p>

ケーブルキットから黒い絶縁ワイヤーを 2 本取り出します。ドライバーで **CAN IN** の **H** と **L** のネジを緩めます。各端子にワイヤーを 1 本ずつ挿入します。反対側の端に H と L のラベルを付けて、区別できるようにします。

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
    <h4>ワイヤーを固定して PCAN アダプターを接続する</h4>
    <p className="rebot-step-label">ステップ 2</p>

両方のネジを締め、各ワイヤーを軽く引いてしっかり固定されていることを確認します。反対側の端を PCAN アダプターに接続し、**H は H に**、**L は L に**合わせます。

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

電源を切ったまま、**XT30** 電源ケーブルを **PWR IN** に接続します。**XT30 (2+2)** 電源・信号ケーブルを使用して、**PWR OUT** をアームのベースにあるモーター 1 に接続します。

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

両端がストレートコネクターの **XT30 (2+2)** ケーブルを 2 本使用します。電源を切った状態で、上記の標準配線の手順に従って電源と USB-CAN アダプターをボードに接続します。ボードとアームを接続するケーブルがすでにある場合は、アーム側を抜き、次のステップで再利用します。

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

1 本目のケーブルで、ボードの **XT30 (2+2)** 出力をモジュールの **PWR IN / SIG IN** に接続します。このケーブルは電源と CAN 信号の両方を伝送します。**CAN IN** のネジ端子は使用しません。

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

2 本目のケーブルで、**PWR OUT** をアームのベースにあるモーター 1 に接続します。ケーブルをたどり、**分離ボード → 放電モジュール → アーム**の順になっていることを確認します。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-wiring.webp" alt="Discharge module wired between the splitter board and the arm base" width={750} height={563} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>
</div>

</TabItem>

</Tabs>

**電源を入れる前に**、供給電圧がモジュールとアームの両方に適合していることを確認してください。入力と出力の接続を確認し、すべてのプラグと端子がしっかり固定されていることを確認してください。アームを固定し、作業範囲内に障害物がないことを確認してから電源を入れてください。シリアルポートをバインドするまでは、USB ケーブルのコンピューター側を接続しないでください。

## ステップ 2：モーター ID のリセット

:::tip
ロボットアームを組み立てる際は、モーター 1 とモーター 2 の間のケーブルハーネスを忘れずに接続してください。正確な位置は下の画像で強調表示されています。3 ピンケーブルの接続先を切り替える前に、現在のモーターを無効にし、電源を切断してください。通電中の抜き差しや誤操作によってモーターのパラメーターに異常が生じるおそれがあります。

<div align="center">
    <img width={200}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1to2_ID_set.jpg" />
</div>
:::

### AI エージェント

:::tip
このセクションはベータ版です。使用中は安全上の注意事項を守ってください。AI の提案がこのドキュメントと異なる場合は、このガイドに従い、当社のエンジニアにサポートを求めてください。
:::

AI エージェントにこの作業を支援してもらいましょう。以下のプロンプトを AI アシスタントにコピーしてください：

```text

Please follow the workflow in AGENTS.md (https://github.com/Welt-liu/reBot-B601-RS-Skills/blob/main/en/AGENTS.md) to help me initialize the robotic arm.

```

### モーターをリセットする前に：

  モーターのパラメーターを設定する前に、以下の準備事項と安全規則を確認してください：

- 作業用クランプを 2 個（3 インチ以上）と、24V 15A の XT30 出力スイッチング電源を購入してください（信頼できるメーカーの製品を使用し、粗悪品は避けてください）。
- デバッグや操作中は 1m 以上の距離を保ってください。
- モーターを通電中に抜き差ししないでください。XT30 2+2 インターフェースを抜き差しする前に電源を切ってください。
- 過負荷や過速度を避け、起動前に配線と固定具を確認してください。湿気の多い場所、高温の場所、ほこりの多い場所を避けてください。
- 制御不能を防ぐため、適切なプログラムパラメーターと緊急停止を設定してください。
- **これらの規則を厳守してください。販売者は、違法な操作や個人の過失に起因するリスクや責任を負いません。**

### 準備リスト

#### ハードウェア

- [reBot Arm B601 DM ロボットアーム × 1](https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html)
- [USB-CAN アダプターボード × 1](https://www.seeedstudio.com/DM-CAN-USB-Driver-Borad-p-6706.html)
- [信号・電源分離ボード × 1](https://www.seeedstudio.com/XT30-2-2-Power-Separation-Board-p-6707.html)
- 木工用クランプ × 2
- USB-C ケーブル × 1
- [24V 15A 電源（XT30 出力）× 1](https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html)
- [電源コード（米国）](https://www.seeedstudio.com/reServer-AC-US-p-5052.html) \  [電源コード（EU）](https://www.seeedstudio.com/reServer-AC-EU-p-5051.html)

#### コンピューターの要件

- デュアルブートのパーソナルコンピューター（Windows + Ubuntu / macOS）

#### ソフトウェア

- [ソフトウェアのダウンロードリンク](https://github.com/dmBots/motor-debugging-tool)

#### モーター ID の書き込みと有効化テスト

以下の表のパラメーターに従って、各関節モーターの CAN ID とマスター ID を設定してください：

| モーター番号 | モーターモデル | CAN ID | マスター ID |
| :---: | :---: | :---: | :---: |
| モーター 1 | J4340P | 0x01 | 0x11 |
| モーター 2 | J4340P | 0x02 | 0x12 |
| モーター 3 | J4340P | 0x03 | 0x13 |
| モーター 4 | J4310 | 0x04 | 0x14 |
| モーター 5 | J4310 | 0x05 | 0x15 |
| モーター 6 | J4310 | 0x06 | 0x16 |
| モーター 7 | J4310 | 0x07 | 0x17 |

:::danger
以下はモーター 1 を使用した操作例です。各関節モーターの CAN ID とマスター ID が上の表に従って正しく設定されていることを確認してください。
:::
1.ホストソフトウェア **DM_Tools** を開き、対応する USB COM ポートを選択して、ボーレートを `921600` に設定します。接続に成功すると、`Serial` 画面に情報が表示されます。

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_damiao_tool_en.png" width="800" />
</div>

2.3 ピンケーブルを使用して、モーター 1 を USB-CAN アダプターボードに接続します。

3.接続後、`Parameter Settings` 画面を開きます。`Read Parameters` をクリックして現在のパラメーターを取得し、`CAN ID` を `0x01`、`Master ID` を `0x11` に設定します。

4.設定後、`Write Parameters` をクリックしてパラメーターを保存します。

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_damiao_tool_en.png" width="800" />
</div>

:::tip
左側のオレンジ色の枠内にある USB モードは、現在の設定画面でモーターのパラメーターを読み書きする際に使用する方法を示しています。
:::

5.`Debug` 画面に移動します。`CAN ID` と `Master ID` が正しく設定されていることを確認してから、`Enable` をクリックします。モーターのインジケーターが緑色に点灯し、モーターが有効になったことを示します。これでモーター 1 のテストは完了です。

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_damiao_tool_en.png" width="800" />
</div>

:::tip
テスト後は、忘れずに `Disable` をクリックして有効状態を解除してください。
:::

**各モーターの 3 ピンケーブル接続箇所と有効化時の状態**

| モーター 1 の設定 | モーター 2 の設定 | モーター 3 の設定 | モーター 4 の設定 | モーター 5 の設定 | モーター 6 の設定 | モーター 7 の設定 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/4_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/5_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/6_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/7_ID_set.jpg" width="120" /> |

| モーター 1 の有効化 | モーター 2 の有効化 | モーター 3 の有効化 | モーター 4 の有効化 | モーター 5 の有効化 | モーター 6 の有効化 | モーター 7 の有効化 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/4_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/5_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/6_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/7_Enable2.jpg" width="120" /> |

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/uXuzs1qmj6A?si=lfgXXlF1awhtnvaA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## ステップ 3：MotorBridge を使用したアームのキャリブレーションと初回動作

動画に従って、ロボットアームの組み立て、ゼロ点の初期化、モーター ID の設定などのセットアップ手順を完了したことと思います。これで、公開されている一連のチュートリアルやツールを本格的に活用する準備が整いました。

:::tip

1. オールインワンソリューションである **MotorBridge** プラットフォームをお試しください。[Damiao](https://www.seeedstudio.com/DIP-Servo-Motor-24V-120RPM-Brushless-98-9mm-4P-L56-W56-H46mm-p-6660.html)、[Robstride](https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html)、[Hightorque](https://www.seeedstudio.com/Hightorque-HTDW-4438-30-NE-Gear-Motor-p-6482.html)、[Myactuator](https://www.seeedstudio.com/Myactuator-X4-P36-Planetary-Actuator-p-6469.html)、Hexfellow など、対応モーターは拡大を続けています。また、reBot など、継続的に更新されるロボットアームにも対応しています。初心者向けに設計されており、開発者向けには同じ機能を実装した Python SDK も提供しています。

2. ワンクリックでのゼロ点設定、パラメーターの書き込み、UI のドラッグ＆ドロップによるモーター制御、組み込みのモデル可視化画面など、reBot ロボットアーム向け MotorBridge の新機能や詳細をお試しください。

3. このツールは **Windows、Ubuntu、macOS** オペレーティングシステムに完全対応しています。

:::

動画とテキストのチュートリアルを参照してください。ロボットアームを制御する前に、ゼロ点を再度リセットする必要があります。

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/SI1PRQYkhdg?si=E0m7uTF4IhCVZYl_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### ソフトウェアのセットアップとキャリブレーションの手順

以下の手順に従って Miniforge をインストールし、reBot 開発用の独立した Python 環境を作成します。

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Miniforge のインストール</h4>
      <p className="rebot-step-label">ステップ 1</p>

お使いのオペレーティングシステムに対応する Miniforge をダウンロードしてインストールします：

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Jetson\Raspberry Pi">

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

インストール中は、<kbd>Enter</kbd> キーを押して続行し、`yes` と入力して利用規約に同意します。Conda を初期化するかどうかを尋ねられたら、`yes` と入力します。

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

インストール中は、<kbd>Enter</kbd> キーを押して続行し、`yes` と入力して利用規約に同意します。Conda を初期化するかどうかを尋ねられたら、`yes` と入力します。

ターミナルを再起動し、`conda --version` でインストールを確認します。

:::tip `conda` が見つからない場合
Miniforge を読み込み、現在の macOS のデフォルトシェルである Zsh を初期化します：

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
      <h4>環境のセットアップ</h4>
      <p className="rebot-step-label">ステップ 2</p>

Python 3.12 を使用して仮想環境を作成します：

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
macOS での遠隔操作中にフレームレートが低下する場合、古い WCH CH34x ドライバーが原因である可能性があります。**macOS 10.14 以降**には、`AppleUSBCHC0M` ドライバーが標準搭載されています。古いドライバーをアンインストールして macOS 標準のドライバーに切り替えることで、フレームレートの改善が期待できます。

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
      <h4>reBot Arm の接続</h4>
      <p className="rebot-step-label">ステップ 4</p>

ロボットアームを USB ケーブルでコンピューターに接続し、電源を入れた後、シリアルポートのアクセス権限を 666 に設定する必要があります。（Windows システムでは権限の設定は不要なため、この手順を省略できます。）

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

ブラウザーで [motorbridge-studio](https://motorbridge.github.io/motorbridge-studio/) を開き、Help をクリックします。お使いのオペレーティングシステムとドライバーボードに対応するコマンドをコピーし、IP アドレスとポート番号を確認してから、ターミナルで Enter キーを押して実行します。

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

- この問題は通常、ID の設定中に誤ってパラメーターのキャリブレーションが実行され、モーターの慣性などの工場出荷時のパラメーターが上書きされた場合に発生します。次の場所から入手できる **DMTool-v2.1.9.4.exe（Windows 専用）**を使用してください：
https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DMTool-v2.1.9.4.exe
ホストソフトウェアを使用して、同じモデルの正常なモーターからすべてのパラメーターをエクスポートし、問題のあるモーターにインポートします。対応する CAN ID を更新し、書き込んだパラメーターを保存してから、ゼロ点キャリブレーションを行います。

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

- **DMTool-v2.1.9.4.exe（Windows 専用）**でゼロ点キャリブレーションを行う際は、CAN ID フィールドの横にある Read または Set ボタンをクリックしないでください。デバッグインターフェースは CAN バスを介して通信するため、Set をクリックすると CANBUS に接続されているすべてのモーターの CAN ID が同じになります。
