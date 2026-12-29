---
description: メインストリームとサブストリームのエンコードを設定し、明るさ、露出、昼夜切り替えを調整して、reCamera Pro で暗い場所でも実用的な画像を取得します。
title: 画質と低照度
keywords:
  - reCamera
  - reCamera Pro
  - 画質
  - 低照度
  - 露出
  - 昼夜
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_image_quality
sku: 10003420
sidebar_position: 2
sidebar_label: '画質の調整と低照度撮影のテスト'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_image_quality/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 画質と低照度

Web UI を使用して、reCamera Pro の動画エンコード方法や、低照度時および昼夜の動作を含む画像の見え方を調整します。すべての設定はライブビューページにあります。左側にプレビューウィンドウ、右側に設定エリアが表示されます。

## 基本設定：動画エンコード

**Basic Settings** では、メインストリームとサブストリームのエンコードパラメータを個別に設定します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_5SsPulbjjc.jpg" />

| パラメータ | 説明 |
|---|---|
| Resolution | 動画の出力解像度。例：1920×1080（1080P） |
| Encoding Format | 動画コーデック。例：H.264 |
| Frame Rate (FPS) | 動画のフレームレート。例：30 FPS |
| GOP | キーフレームの間隔。キーフレームが生成される頻度 |
| Bitrate Control Mode | ビットレートの制御方式。例：VBR（可変ビットレート） |
| Max Bitrate | 動画ストリームの最大ビットレート。単位は Kbps |
| Bitrate Quality | エンコードの品質レベル |

用途に応じて、設定するストリームを選択します：

- **メインストリーム** — 高画質プレビュー、動画保存、AI 分析。
- **サブストリーム** — 低帯域幅でのプレビュー、リモート視聴、マルチチャンネルアクセス。

変更後、**Save Video Settings** をクリックして適用します。**Reset** をクリックすると、パラメータを元に戻すか、再入力できます。

このページには **Audio Settings** と **Audio Storage Settings** のスイッチもあり、必要に応じて音声の収録と保存を有効または無効にできます。

## 表示設定：向きと昼夜

**Display Settings** では、カメラの画像表示方法を調整します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_B1NHc7CXGa.jpg" />

| パラメータ | 説明 |
|---|---|
| Flip | 設置方向に合わせて画像を反転 |
| Rotate | 回転角度。例：0° |
| Video Standard | 映像規格。例：PAL（50HZ） |

昼夜の切り替えも同じページで設定します：

| パラメータ | 説明 |
|---|---|
| Switch Mode | 昼夜モードの切り替え方法。例：自動 |
| Switch Threshold Sensitivity | 切り替えを実行する明るさの感度 |
| Switch Hysteresis Time | 頻繁な切り替えを防ぐため、元に戻すまでの待機時間 |

## 低照度時の画像調整

基本的な画像調整エリアでは、プロファイルを選択し、次の項目を調整できます：

- 明るさ
- コントラスト
- 彩度
- シャープネス
- 色相
- 露出モード
- ゲインモード

低照度時の実用的なヒント：

1. 暗い場面でカメラが露出時間を長くできるように **Exposure Mode** を設定します。動く被写体のモーションブラーに注意してください。
2. **Gain** は必要な分だけ上げます。ゲインを高くするとノイズが増え、AI の検出精度も低下します。
3. 24 時間 365 日稼働する設置環境では、適度なしきい値と十分なヒステリシス時間を設定し、昼夜の切り替えを**自動**にします。
4. デフォルトのテストシーンだけで判断せず、実際の設置場所の照明条件（屋内、屋外、逆光、夜間）で画像を再確認します。

{/* TODO(verify): add a 0.3 lux sample frame (no fill light) captured on production firmware, and confirm recommended exposure/gain values and minimum firmware version for low-light scenes */}

変更後、**Save Display Settings** / **Save Configuration** をクリックして適用します。

## 関連ページ

- [プレビュー、キャプチャ、手動録画](/ja/recamera_pro_live_preview/)
- [検出の設定：クラス、しきい値、レート](/ja/recamera_pro_ai_inference/)
- [外部プレーヤーでストリームを視聴する（RTSP）](/ja/recamera_pro_rtsp/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
