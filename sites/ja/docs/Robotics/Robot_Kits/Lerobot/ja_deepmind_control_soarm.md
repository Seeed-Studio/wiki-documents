---
description: Google Antigravity と Google DeepMind Robotics プラグインを使用して AI エージェントで SO-101 を制御し、自然言語による対話、自動キャリブレーション、自律把持を組み合わせます。
title: Google Antigravity と DeepMind で SO-101 を制御する
slug: /so_arm101_google_deepmind_plugin_control
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-101
  - Google Antigravity
  - Google DeepMind
  - DeepMind Robotics
  - AI エージェント
  - 自動キャリブレーション
  - 自然言語制御
  - 自律把持
  - LeRobot
sku: 114993666,114993667
last_update:
  date: 12/02/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-12-02'
updatedAt: '2026-12-02'
url: https://wiki.seeedstudio.com/ja/so_arm101_google_deepmind_plugin_control/
---

import '/src/css/rebot-wiki-style.css';

# DeepMind で SO-ARM を制御する

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-101 robotic arm kit"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>SO-101 キットを入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

**SO-101** を **Google Antigravity** に接続し、**Google DeepMind Robotics プラグイン**をインストールすると、自然言語による対話を通じて**AI エージェント**にロボットアームのタスクを指示できます。エージェントが環境の確認、自動キャリブレーション、自律把持を案内します。Gemini 4 Hydrogen で SO-101 を制御することで、初期設定からピックアンドプレース作業の完了まで、データ収集なしでわずか 20 分で済み、従来の開発ワークフローよりも大幅に時間を短縮できます。

[ロボティクス向け Gemini 4 Hydrogen に関する Google Developers Blog の記事を読む](https://developers.googleblog.com/gemini-hydrogen-for-robotics/)

このチュートリアルでは、まずアームに手を振らせ、次にテーブルからバナナを拾い上げる例を通じて、対話による指示を SO-101 の物理的な動作に変換します。

## デモ動画

<div style={{width: '100%', maxWidth: '800px', aspectRatio: '16 / 9', margin: '0 auto'}}>
  <iframe
    src="https://www.youtube.com/embed/2J5zoJ_ghfk?autoplay=0"
    title="SO-101 with Google Antigravity and DeepMind AI Agent Video Demo"
    width="100%"
    height="100%"
    style={{border: 0, display: 'block'}}
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

[YouTube で見る](https://youtu.be/2J5zoJ_ghfk)

## 1. Google Antigravity をダウンロードする

[Google Antigravity のダウンロードページ](https://antigravity.google/download#antigravity-2)から、お使いのオペレーティングシステムに対応する Google Antigravity をダウンロードしてインストールします。AI エージェントとの対話や SO-101 の設定を行うワークスペースとして使用します。

## 2. DeepMind Robotics プラグインをインストールする

Google Antigravity でプラグインページを開き、**Robotics** を検索してプラグインをインストールします。これにより、AI エージェントが SO-101 の設定と制御に必要なロボティクスツールを使用できるようになります。

![Google Antigravity に SO-101 用の DeepMind Robotics プラグインをインストールする](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/1.webp)

## 3. AI エージェントのモデルを選択する

Gemini 4 Hydrogen 以降のモデルを選択します。新規ユーザーは、提供される試用枠で Gemini 4 Hydrogen を試すことができます。

![Google Antigravity で AI エージェントのモデルを選択する](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/2.webp)

## 4. 自然言語による対話で SO-101 を制御する

始める前に、SO-101 の環境に LeRobot がインストールされ、アームのキャリブレーションファイルを読み取れることを確認してください。

準備が整ったら、Google Antigravity に次のプロンプトを入力し、AI エージェントに SO-101 で手を振らせます。

```text
Connect to my SO-101 robotic arm and make it wave.
```

## 5. AI エージェントで自動キャリブレーションと把持を設定する

SO-101 に把持させたい物体、使用するプラグインリポジトリ、キャリブレーションマーカーの準備方法を AI エージェントに伝えます。以下の例ではバナナを使用します。まず自動キャリブレーションを依頼し、その後の対話で自律把持を設定することもできます。

<style>{`
  .deepmind-prompt pre,
  .deepmind-prompt pre code {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .deepmind-prompt pre code {
    display: block;
    float: none;
  }
`}</style>

<div className="deepmind-prompt">

```text
I want to use the Google DeepMind Robotics plugin in Google Antigravity so that an AI Agent can control my SO-101 and pick up a banana from the table. The plugin repository is https://github.com/google-deepmind/robotics-antigravity-plugin.git. I have already attached red triangular markers to the arm to help with calibration. Please guide me through environment checks, automatic calibration, and autonomous grasping.
```

</div>

### SO-101 にキャリブレーションマーカーを取り付ける

以下に示すように、赤い三角形のキャリブレーションマーカーを取り付けます。

![SO-101 の自動キャリブレーション用の赤い三角形マーカーの配置](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/3.webp)

### 上方カメラと手首カメラを設置する

- 上方に設置する RGB カメラ 1 台。
- 手首に取り付ける RGB カメラ 1 台。

## 6. 自動キャリブレーションを完了し、自律把持を開始する

自動キャリブレーションを開始する前に、テーブルの上を片付けます。AI エージェントによる SO-101 のキャリブレーションが完了するまで待ち、対象物と配置先の小道具を置きます。何を拾い上げ、どこに置くかをエージェントに伝えて自然言語による対話を続け、自律把持タスクを進めます。

## 参考資料

- [Google DeepMind Robotics プラグインリポジトリ](https://github.com/google-deepmind/robotics-antigravity-plugin)
- [SO-101 起動ガイド](https://github.com/google-deepmind/robotics-antigravity-plugin/blob/main/plugins/robotics/skills/so101-bringup/SKILL.md)
