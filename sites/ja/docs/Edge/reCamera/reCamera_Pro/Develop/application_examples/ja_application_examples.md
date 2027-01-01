---
description: reCamera Pro のアプリケーション例をシナリオ別にまとめたコレクションです。デバイス上で動作する Wiki デモと、seeed.cc の完全なソリューションページへのリンクカードを掲載しています。
title: アプリケーション例
keywords:
  - reCamera Pro
  - エッジ AI
  - アプリケーション例
  - デモ
  - RV1126B
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_application_examples
sidebar_position: 0
sidebar_label: 'アプリケーション例'
last_update:
  date: 12/28/2026
  author: Rick
---

# アプリケーション例

このページでは、reCamera Pro のアプリケーション例をシナリオ別にまとめています：

- **Wiki ガイド**は、この Wiki に掲載されている完全なチュートリアルへのリンクです。
- **ソリューションカード（↗）**は、[seeed.cc](https://www.seeed.cc/solutions) の元のソリューションページを新しいタブで開きます。そこでは、プリセット、導入手順、部品表、トラブルシューティングを含む完全なリファレンスデザインを確認できます。

カードのステータスに関する注記は、各ソリューションの現在の状態を示しています。導入前に必ずお読みください。

## 産業・外観検査

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/ja/recamera_pro_aoi_demo/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="AOI demo 4-station PCB inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>AOI デモ：4 ステーション PCB 部品検査</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>卓上 AOI ステーション：デバイス上での 34 クラスの PCB 部品検出、サーボ駆動のターンテーブル、合否を示す WS2812B LED リングを備えています。調整されていない汎用モデルを使用してワークフローを実演します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki ガイド</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/industrial-visual-inspection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/industrial-visual-inspection/banner-hero-84435629.jpg" alt="Industrial visual inspection solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>産業用外観検査</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>ソリューション概要：オールインワンの reCamera Pro 1 台で PCB の欠陥検査を実行できます。ホスト PC は不要です。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_assembly" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_assembly/edge_inspection_assembly_cover-59dff491.webp" alt="Assembly completeness inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>組み立て完全性検査</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>基板や組立品に必要な部品がすべて揃っているかを確認し、判定結果を Modbus TCP と MQTT で送信します。オールインワンの reCamera Pro または reComputer J3011 を使用できます。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_surface" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_surface/edge_inspection_surface_cover-f66bad1c.webp" alt="Surface defect detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>表面欠陥検出</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>reCamera Pro のプリセット（RV1126B NPU 上の YOLOX-Tiny INT8）で表面欠陥を検出し、結果を Modbus TCP および必要に応じて MQTT で送信します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
</div>

## セキュリティ・ケア

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/elderly-care-monitoring" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/elderly-care-monitoring/banner-hero-45636774.jpg" alt="Elderly care monitoring solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>高齢者ケアの見守り</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>ソリューション概要：reCamera Pro 1 台で転倒検出と音声による助けの呼びかけをローカルかつオフラインで処理し、クラウドに依存せずプライバシーに配慮が必要な場所を見守ります。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/fall_detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fall_detection/fall_detection_cover-a73fd501.webp" alt="Fall detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>転倒検出</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>デバイス上で姿勢に基づいて転倒を検出し、MQTT で警告を送信します（reCamera Pro App Center のプレビュー版）。補助的な警告のみを目的としており、認証済みの医療システムや人命安全システムではありません。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_security" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_security/edge_security_wiki_cover-5656315d.webp" alt="Edge security intrusion detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>エッジセキュリティ侵入検出</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>人物検出による侵入警告とローカルの警告ワークベンチを提供します。reCamera Pro（vision-generic）または 2002（vision-edge）モードを使用し、共有 MQTT ハブで集約します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
</div>

## 駐車場・交通

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-entry-exit-counting/parking_entry_exit_counting_cover-d0353e52.webp" alt="Parking entry and exit counting" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>駐車場の入出庫台数カウント</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Pro の RV1126B NPU で駐車場の出入口のラインを通過する車両をカウントします。外部ホストは不要で、駐車中の車両数と空き台数がシステムに送信されます。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-space-occupancy-detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-space-occupancy-detection/parking_space_occupancy_detection_cover-17db5541.webp" alt="Parking space occupancy detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>駐車スペースの使用状況検出</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>ウェブページ上で各駐車区画を枠で囲むと、各区画の使用中・空き状態が MQTT で通知され、案内表示、経路案内、料金請求に利用できます。区画ごとのセンサーは不要です。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-warning-contrast-background, #fff8e6)', color: 'var(--ifm-color-warning-contrast-foreground, #8a6d00)', border: '1px solid var(--ifm-color-warning, #e6c200)'}}>カメラ実機での検証待ち</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
</div>

## 小売・入退店

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/smart-retail-store" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/smart-retail-store/banner-hero-51dfb299.jpg" alt="Smart retail store solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>スマート小売店舗</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>ソリューションの概要：各ドアに reCamera Pro を1台設置し、GPIO で駆動するリレーを使った入退店認識に加え、店内の来店者数とヒートマップを分析します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/unmanned_store_access" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/unmanned_store_access/unmanned_store_access_cover-940b1181.webp" alt="Unmanned store access control" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>無人店舗の入退店管理</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>顔ライブラリによるドアの解錠：Pro は GPIO からリレーを駆動し、署名済みの顔ライブラリのバージョンをサーバーから同期します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-danger-contrast-background, #fdecec)', color: 'var(--ifm-color-danger-contrast-foreground, #a12622)', border: '1px solid var(--ifm-color-danger, #e05252)'}}>プレビュー — まだ導入できません</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
  <a href="/ja/recamera_pro_qr_code_barcode/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" alt="QR code and barcode recognition" style={{width: '100%', height: '150px', objectFit: 'contain', display: 'block', background: '#fff'}} />
    <div style={{padding: '12px'}}>
      <strong>QR コードとバーコードの認識</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>reCamera Pro で QR コードとバーコードを認識し、デバイスから直接、または Windows/Linux プロキシ経由でライブ映像を表示します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki ガイド</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/recamera_heatmap_grafana" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/recamera_heatmap_grafana/grafana-dashboard-e374aff6.png" alt="Retail heatmap Grafana dashboard" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Grafana を使った小売店舗のヒートマップ</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>reCamera Pro 4K の人数カウント、滞在状況、入退店イベントを MQTT 経由で送信し、コンピューターまたは reComputer R1100 上の Grafana + InfluxDB ヒートマップダッシュボードに表示します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc ソリューション ↗</p>
    </div>
  </a>
</div>

## クリエイティブ・インタラクション

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/ja/recamera_pro_imu_tilt_shake_detection/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" alt="Tilt and shake detection demo" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>傾きと揺れの検出</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>搭載された ICM-42670-P ジャイロスコープを使ってデバイスの傾きと揺れを検出し、検出時にスピーカーから音声警告を再生します。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki ガイド</p>
    </div>
  </a>
  <a href="/ja/recamera_pro_visual_wake_stt/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" alt="Visual wake and offline speech recognition" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>視線による起動とオフライン音声認識</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>視線をきっかけに起動し、完全にデバイス上で動作する2言語対応のストリーミング音声認識です。ターミナル、ウェブ、RTSP で状態を確認できます。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki ガイド</p>
    </div>
  </a>
</div>

## サポート

これらの例で問題が発生しましたか？デバイスのログを収集し、問題の内容（デバイスモデル、ファームウェア／アプリのバージョン、再現手順）を記載して、**[techsupport@seeed.io](mailto:techsupport@seeed.io)** までメールでお問い合わせください。ログの収集手順については、[サポート用のログを収集する](/ja/recamera_pro_qa/#サポート用のログを収集する)を参照してください。
