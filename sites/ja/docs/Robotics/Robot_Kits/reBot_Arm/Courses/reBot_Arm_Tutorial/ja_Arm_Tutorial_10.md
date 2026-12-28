---
description: Seeed Physical AI Beginner's Course の第10章 — LeRobot とは何か、リーダー／フォロワーアームの役割分担、Robot と Teleoperator のプラグインアーキテクチャ、カメラ／CAN／アームのデータフロー、および DM と RS の設定差分について説明します。
title: 第10章 - LeRobot と reBot アームのシステムアーキテクチャ
hide_title: true
keywords:
  - reBot
  - LeRobot
  - Teleoperation
  - Leader Arm
  - Follower Arm
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_10
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-19
  author: ZhuYaoHui
createdAt: '2026-09-19'
updatedAt: '2026-09-28'
url: https://wiki.seeedstudio.com/ja/robotics/rebot_physical_ai_course_chapter_10/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">ステージ 3 · 第10章</span>
    <h1>LeRobot と reBot Arm のシステムアーキテクチャ</h1>
    <p>リーダー／フォロワーアーム、LeRobot プラグイン、カメラデータを、遠隔操作、収集、学習、デプロイの流れで追います。</p>
    <div className="hero-actions">
      <a href="#overview">章の概要</a>
      <a href="#data-flow">データフロー</a>
    </div>
  </div>
</section>

<a id="overview"></a>
<a id="why-lerobot"></a>

## 10.1 LeRobot とは何か、なぜ必要なのか

第9章では、模倣学習の概念的なフレームワーク（デモンストレーション、データ、モデル、クローズドループ）を整理しました。しかし実際にこのパイプラインを動かそうとすると、すぐに些細だが具体的な多くの問題に直面します：

- カメラフレームと関節角度のタイムスタンプをどのように揃えるか？
- 何十ものエピソードにわたる画像・状態・行動を、どのようなフォーマットで保存するか？
- 学習済みモデルを Hugging Face Hub でどのように共有・ダウンロードするか？
- データ収集・学習・推論という 3 つのコードベースが、どのように同じアーム制御ロジックを共有するか？

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-10/ch10-01.png" alt="Reinventing the wheel" />
</div>

もし皆が毎回「車輪の再発明」をしていたら、ロボット学習はごく少数の研究室だけの遊びのままでしょう。LeRobot は、これを解決するために Hugging Face が構築したオープンソースフレームワークです。PyTorch で実績のある模倣学習アルゴリズム（ACT、smolVLA、GR00T など）を実装し、標準的なロボットデータセット形式を定義し、テレオペレーションとデータ収集から学習、実機デプロイまでをカバーする完全なコマンドラインツールチェーンを提供します。

<a id="leader-follower"></a>

## 10.2 リーダーアームとフォロワーアーム

- 模倣学習の第一歩は「人間がロボットにお手本を見せる」ことです。では、人間はどうやってリーチ 750 mm のアームに、精密な把持動作を「教える」のでしょうか？ 実機を手で直接動かすのは危険なうえ、滑らかでないデータになってしまいます。
- その答えがマスタースレーブ型テレオペレーションです。構造が似た軽量で柔軟なデモ用アームを「入力デバイス」として使い、人間がリーダーを動かすと、フォロワーがリアルタイムで追従します。

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-10/ch10-02.png" alt="Leader arm and follower arm" />
</div>

- **リーダーアーム（leader / teaching arm）:** 人間が手に持って動かすアームです。**位置を読むだけ**で、自身の関節角度をリアルタイムに読み取り、コンピュータへ送信します。力を出力する必要がないため、軽量で低コストなサーボ構成を採用できます。
- **フォロワーアーム（follower / execution arm）:** 実際に作業を行うアームです。リーダーから関節角度を受け取り、高出力の関節モータを駆動して追従し、実際の把持動作を完了します。

これは、クレーン運転席の操作レバーとクレーンアーム本体の関係に似ています。オペレータは軽いレバー（リーダー）を動かし、重い荷物を持ち上げるのは外のアーム（フォロワー）です。レバーのあらゆる動きが、リアルタイムでクレーンアームの動きに「翻訳」されます。

## 10.3 プラグインアーキテクチャ

<a id="plugins"></a>

## 10.3 プラグインアーキテクチャ：Robot プラグインと Teleoperator プラグイン

LeRobot の第一の設計原則は、「フレームワークは特定のハードウェアを知らず、インターフェースだけを定義する」ということです。ハードウェアはプラグインとして接続されます。

| | **Robot プラグイン** | **Teleoperator プラグイン** |
| :--- | :--- | :--- |
| 役割 | 実行者：アクションを受け取り、状態を報告 | 入力：人間の動作意図を読み取るだけ |
| データ方向 | 双方向（読み取り + 書き込み） | 単方向（読み取り専用） |
| コアメソッド | `get_observation()`, `send_action()` | `get_action()` |
| reBot システムにおける位置付け | B601 フォロワー（スレーブアーム） | reBot 102 リーダー（マスターアーム） |

一言で区別すると：**Robot は「実行」を担当し、Teleoperator は「読み取り」を担当します。**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-10/ch10-03.png" alt="Plugin architecture" />
</div>

<a id="data-flow"></a>

## 10.4 データフロー概要：カメラ、CAN、アーム

1 回の制御サイクルの中で、どのようなデータが、どのフォーマットで、どの経路を通って流れるのでしょうか？ 1 台のコンピュータに 3 種類の周辺機器が接続されており、それぞれ 3 本のデータパスに対応します：

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-10/ch10-04.png" alt="Data flow overview" />
</div>

<a id="workflows"></a>

## 10.5 4 つのワークフロー：同じシステムの 4 通りの使い方

ハードウェアとデータフローを理解したうえで、このステージの後半の章に出てくる 4 つのワークフローを見ると、**同じプラグインと同じ設定を使い、呼び出す LeRobot ツールだけが異なる**ことが分かります：

| ワークフロー | LeRobot ツール |
|---|---|
| テレオペレーション | `lerobot-teleoperate` |
| データ収集 | `lerobot-record` |
| 学習 | `lerobot-train` |
| 推論 & デプロイ | `lerobot-record`（ポリシー付き）または推論スクリプト |

- **テレオペレーションとデータ収集は同じハードウェアチェーンを使用**し、違いはデータを記録するかどうかだけです。
- **推論デプロイとデータ収集は、構造的には鏡像関係です。** 収集時にはアクションはリーダー（人間）から来ますが、推論時にはアクションはモデル（チェックポイント）から来ます。それ以外（カメラの読み取り、状態フィードバック、CAN コマンド、安全制限）はすべて同一です。これがプラグインアーキテクチャの利点であり、「意思決定者」を変えてもシステムを変える必要がありません。
- **テレオペレーションと推論デプロイ**はいずれも全ハードウェアが動作し、オンラインでアームを制御しますが、「誰が意思決定するか」が異なります。テレオペレーションでは意思決定者は人間であり、推論ではモデルです。

<a id="dm-vs-rs"></a>

## 10.6 DM と RS の設定差分

|  **比較項目**  |                    **B601-DM**                   |                **B601-RS**               |
| :-------------------: | :----------------------------------------------: | :--------------------------------------: |
|     PC 接続方法      |           Damiao USB2CAN シリアルブリッジ           |   SocketCAN 互換 USB-CAN アダプタ   |
|      デバイス名      |          `/dev/ttyACM*`（シリアルブリッジ）          |   `can0`（SocketCAN ネットワークインターフェース）   |
|     `--robot.type`    |             `seeed_b601_dm_follower`             |         `seeed_b601_rs_follower`         |
|     `--robot.port`    | `/dev/ttyACM0`（実際の列挙結果に依存） | `can0`（実際の列挙結果に依存） |
| `--robot.can_adapter` |                     `damiao`                     |                `socketcan`               |

2 つのバージョンの関係を一言でまとめると、**同じ骨格に、2 組の「心臓と神経」が載っている**ということです。機械構造、関節の命名、上位ソフトウェアのワークフローは同一で、違いはすべてモータと CAN 通信チェーンにあります — そしてここが、すべての LeRobot コマンドの中で最も設定ミスが起こりやすいパラメータでもあります。

これはつまり、後に出てくるテレオペレーション、データ収集、学習、評価の各コマンドは、どちらのアームでもまったく同じであり、対応するアーム名だけを置き換えればよいということです。

</div>
