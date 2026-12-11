---
description: ACT、π シリーズ、汎用 VLA モデルの中核となる手法を、デモンストレーション、学習、デプロイに関する LeRobot チュートリアルとともに探ります。
title: フィジカル AI 論文の徹底解説と実践的な再現
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - SO101
  - ロボットアーム
  - フィジカル AI
  - コース
  - チュートリアル
  - SO-ARM101
  - LeRobot
  - Hugging Face
  - アーム
  - ロボティクス
  - 論文の徹底解説
  - 実践的なデプロイ
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_getting_started
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-10-16'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/ja/robotics/paper_reading_getting_started/
---

import '/src/css/paper-reading-style.css';

<div className="paper-reading-page">

  <aside className="paper-reading-support" aria-label="Support the open-source project">
    <div>
      <strong>無料コースをオープンソースとともに</strong>
      <p>このコースは完全無料です。私たちの活動を応援するために、オープンソースのロボットアームにスターを付けてください！</p>
    </div>
    <a href="https://github.com/Seeed-Projects/reBot-DevArm/" target="_blank" rel="noopener noreferrer">⭐ GitHub でスターを付ける</a>
  </aside>

  <section className="paper-reading-intro" aria-labelledby="paper-reading-title">
    <span className="paper-reading-eyebrow">SEEED STUDIO · AI ロボティクス</span>
    <h1 id="paper-reading-title">フィジカル AI 論文の徹底解説と実践的な再現</h1>
    <p className="paper-reading-lead">最先端のフィジカル AI 研究を探り、Seeed のロボットアームを使って主要なモデルとアルゴリズムを詳しく解説します</p>
    <p>SeeedStudio の AI ロボティクスチームが丁寧に開発した<strong>ずっと無料のコース</strong>です。<strong>商用利用と再現が可能な、100% オープンソースの reBot ロボットアーム</strong>と組み合わせて学べます。コースを修了して、次世代のロボティクス専門家を目指しましょう！</p>
    <ul className="paper-reading-badges" aria-label="Course features">
      <li>ずっと無料</li>
      <li>100% オープンソース · 商用利用可能</li>
      <li>実践的 · 再現可能</li>
    </ul>
  </section>

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ ノーコード · 環境構築不要</span>
    <p className="sensecraft-banner__title">環境構築を省略して、1つのアプリで reBot Arm と LeRobot を実行</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics は、SO-ARM101、reBot Arm 102 + B601-RS、B601-DM に対応した Seeed のノーコードプラットフォームです。ガイド付きのインターフェースからアームの接続、キャリブレーション、デモンストレーションの収集、学習、推論を実行できます。Python 環境もターミナルも不要です。</p>
    <ul className="sensecraft-banner__points">
      <li>✅ 6ステップのガイド付きワークフロー</li>
      <li>✅ クラウド学習 — ローカル GPU 不要</li>
      <li>✅ Windows / macOS クライアント</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">SenseCraft Robotics へ ↗</a>
    <a className="sensecraft-banner__link" href="/ja/sensecraft_robotics/">ソフトウェアガイド</a>
  </div>
</div>

  <div className="paper-reading-directory">
    <section className="paper-reading-directory-panel" aria-labelledby="paper-reading-hands-on-title">
      <h2 id="paper-reading-hands-on-title">実践的なデプロイ</h2>
      <p>プラットフォームの準備とデータ収集から始め、手順に従って ACT を学習・デプロイします。その後、ACT から他のポリシーへの切り替えを学び、さまざまなアルゴリズムの再現ワークフローを段階的に習得します。</p>
      <ol className="paper-reading-directory-list">
        <li><a href="/ja/robotics/paper_reading_hardware_and_teleoperation/">ハードウェアとソフトウェアのセットアップ</a></li>
        <li><a href="/ja/robotics/hands_on_task_design/">タスク設計とデモンストレーションの計画</a></li>
        <li><a href="/ja/robotics/hands_on_camera_recording/">複数視点からのデータ収集</a></li>
        <li><a href="/ja/robotics/hands_on_dataset_quality/">データ品質：構造、同期、検証</a></li>
        <li><a href="/ja/robotics/hands_on_act_training/">ACT モデルの学習</a></li>
        <li><a href="/ja/robotics/hands_on_act_deployment/">ロボットへのデプロイと性能評価</a></li>
        <li><a href="/ja/robotics/hands_on_algorithm_switching/">ポリシーの切り替えとタスクの実行</a></li>
      </ol>
    </section>

    <section className="paper-reading-directory-panel" aria-labelledby="paper-reading-papers-title">
      <h2 id="paper-reading-papers-title">論文の徹底解説</h2>
      <p>基本的な模倣学習ポリシーから視覚・言語・行動モデルまで、トピック別に論文を読み解きます。</p>
      <h3>第1部 · 行動のチャンク化とマルチタスクポリシー</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/ja/robotics/paper_reading_act/">ACT — 低コストの双腕操作</a></li>
        <li><a href="/ja/robotics/paper_reading_multi_task_dit/">LBM / MultiTask DiT — マルチタスク事前学習</a></li>
      </ul>
      <h3>第2部 · 軽量 VLA モデルと効率的なデプロイ</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/ja/robotics/paper_reading_smolvla/">SmolVLA — 手頃な視覚・言語・行動モデル</a></li>
        <li><a href="/ja/robotics/paper_reading_evo1/">Evo-1 — 軽量 VLA</a></li>
        <li><a href="/ja/robotics/paper_reading_nat_vla/">NAT VLA — ストリーミング行動トークン</a></li>
      </ul>
      <h3>第3部 · π ロボット基盤モデル</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/ja/robotics/paper_reading_pi0/">π₀ — 汎用ロボット制御</a></li>
        <li><a href="/ja/robotics/paper_reading_pi0_fast/">π₀-FAST — 効率的な行動のトークン化</a></li>
        <li><a href="/ja/robotics/paper_reading_pi05/">π₀.₅ — オープンワールドでの汎化</a></li>
      </ul>
      <h3>第4部 · 汎用 VLA と異なるロボット形態への適応</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/ja/robotics/paper_reading_gr00t_n1/">NVIDIA GR00T — 適応とファインチューニング</a></li>
        <li><a href="/ja/robotics/paper_reading_eo1/">EO-1 — インターリーブ型マルチモーダル事前学習</a></li>
        <li><a href="/ja/robotics/paper_reading_wall_oss/">WALL-OSS — 身体性を伴う推論とロボット制御</a></li>
        <li><a href="/ja/robotics/paper_reading_lingbot_vla2/">LingBot-VLA 2.0 — 異なるロボット形態にわたる行動と未来の知覚</a></li>
        <li><a href="/ja/robotics/paper_reading_dm05/">DM0.5 — 過去のコンテキストと軌道の整合</a></li>
        <li><a href="/ja/robotics/paper_reading_g05/">G0.5 — 単一シーケンスでの推論と行動</a></li>
        <li><a href="/ja/robotics/paper_reading_fineart_vla/">FineART-VLA — サブタスクに導かれた双腕行動</a></li>
        <li><a href="/ja/robotics/paper_reading_molmoact2/">MolmoAct2 — 連続制御のための層ごとのコンテキスト</a></li>
        <li><a href="/ja/robotics/paper_reading_x_vla/">X-VLA — 異なるロボット形態にわたる学習のためのソフトプロンプト</a></li>
        <li><a href="/ja/robotics/paper_reading_wall_oss_05/">WALL-OSS-0.5 — 勾配を橋渡しとする行動学習</a></li>
      </ul>
      <h3>第5部 · 世界モデルと動画・行動学習</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/ja/robotics/paper_reading_vla_jepa/">VLA-JEPA — 動画による教師信号と潜在世界モデル</a></li>
        <li><a href="/ja/robotics/paper_reading_lingbot_va/">LingBot-VA — 因果的な世界モデリングとロボット制御</a></li>
        <li><a href="/ja/robotics/paper_reading_gr00t_2/">GR00T 2 — 世界と行動の共同モデリング</a></li>
        <li><a href="/ja/robotics/paper_reading_lawam/">LaWAM — ロボットの行動生成に先立つシーン変化の予測</a></li>
        <li><a href="/ja/robotics/paper_reading_fastwam/">Fast-WAM — 動画との共同学習と直接的な行動推論</a></li>
        <li><a href="/ja/robotics/paper_reading_long_wam/">Long-WAM — 履歴、未来予測、制御</a></li>
        <li><a href="/ja/robotics/paper_reading_flux3/">FLUX 3 Action — 共同予測と効率的な実行</a></li>
        <li><a href="/ja/robotics/paper_reading_cosmos3/">Cosmos 3 — オムニモーダルな世界・行動ポリシー</a></li>
        <li><a href="/ja/robotics/paper_reading_praxis_1/">Praxis-1 — 動画の事前学習からロボット制御へ</a></li>
      </ul>
      <h3>第6部 · 統一評価と研究のまとめ</h3>
      <span className="paper-reading-update-badge">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M3 12a9 9 0 0 1 15.36-6.36L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.36 6.36L3 16M8 16H3v5" />
        </svg>
        継続的に更新中
      </span>
    </section>
  </div>

</div>
