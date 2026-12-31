---
description: 'reCamera Pro の運動回数カウントと動作ヒント：対応する動作、カメラの設置、導入手順、カウントの確認、WebSocket と MQTT のデータ'
title: 'reCamera Pro の運動回数カウントと動作ヒント'
sidebar_label: '運動回数カウントと動作ヒント'
keywords:
  - 運動回数カウント
  - 姿勢推定
  - MediaPipe Pose
  - 関節角度
  - 動作ヒント
  - solution-cli
  - reCamera Pro
  - RV1126B
image: https://sensecraft-statics.seeed.cc/solution-app/recamera_pro/icons/rehab-posture-analysis.png
slug: /solutions/rehab-posture-analysis
sidebar_position: 3
last_update:
  date: 12/31/2026
  author: seeed-solutions-hub
createdAt: '2026-10-30'
updatedAt: '2026-12-31'
url: https://wiki.seeedstudio.com/ja/solutions/rehab-posture-analysis/
generated_from: sensecraft-solutions@rehab_posture_analysis
---

:::caution[利用上の注意]
回数・角度・ヒントは運動の参考用であり、医療診断ではありません。追跡できるのは 1 人で、頭と足を画面に入れてください。

スクワットの回数は動画で確認したもので、カメラの前の人では未確認です。カメラの近くに座って手を上げると、誤って数えることがあります。
:::

## このソリューションでできること

reCamera Pro 上で MediaPipe Pose を動かし、1 人の 33 点を追跡して関節角度と回数を計測します。結果はライブ映像に重ねて表示し、WebSocket と MQTT でも出力します。姿勢解析にクラウドは不要です。

| 動作 | 数える条件 | ヒント |
|---|---|---|
| 肩の外転 | 腕を 140°（変更可）まで上げて下ろす | 肩のすくみ、体の横の傾き |
| アームカール | 肘を 75° 未満まで曲げ、140° を超えて伸ばす | 肘の開き、体の後ろへの傾き |
| 座位での膝伸展 | 膝を伸ばし、110° 未満まで戻す | 伸展が 150° に届かない、後ろにもたれる |
| スクワット・立ち座り | 膝を 120° まで曲げ、148° を超えて伸ばす（3D で計測） | 前傾しすぎ（正面と横） |

左右は別々に数え、両側を同時に動かすと 1 回です。動作中に歩く、立ち上がる、座る場合は数えません。

- アプリのソース：[github.com/Seeed-Studio/recamera-pro-ext-api](https://github.com/Seeed-Studio/recamera-pro-ext-api)
- 選定と導入：[実機導入ガイド](https://www.seeed.co.jp/solutions/reference-designs/rehab_posture_analysis/deploy)

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/rehab_posture_analysis/features-rom-1c741f39.gif" alt="ライブ映像上の骨格・関節角度・回数"/>
</div>

---

## 必要なハードウェア

| | デバイス | 構成 |
|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/g/a/gallery_img_1_1.png" alt="reCamera Pro" width="110" /> | [reCamera Pro (2GB)](https://www.seeedstudio.com/reCamera-Pro-2GB.html) | Rockchip RV1126B · 3 TOPS NPU<br/>2GB LPDDR4 |

---

## 導入

### 1. カメラの設置

- **高さ**：約 1 m、水平に置きます。天井から見下ろす設置は避けます。
- **距離**：2.5〜3 m。
- **画面**：頭と足を入れ、膝や足が机で隠れないようにし、強い逆光を避けます。
- **向き**：スクワットは正面・横・斜め・背面から撮影できます。カールはカメラに正対します。横からは肘の開きを正しく判定できません。
- **複数人**：最も大きく映る人から追跡します。新しい人は約 2 秒後に表示し、その間の動作も数えます。一時的に隠れても回数は保持し、離れた後は次の人が 0 から始まります。

### 2. アプリの導入

<div class="get_one_now_container" style="text-align: center; margin: 24px 0;">
    <a class="get_one_now_item" href="https://www.seeed.co.jp/solutions/reference-designs/rehab_posture_analysis/deploy" target="_blank" style="display: inline-flex; align-items: center; justify-content: center; background: #8fc31f; color: #ffffff !important; padding: 12px 28px; border-radius: 6px; font-weight: bold; text-decoration: none; font-size: 15px; box-shadow: 0 4px 12px rgba(143,195,31,0.35); line-height: 1.4;">
        <span style="color: #ffffff !important;">導入ガイドを見る 🖱️</span>
    </a>
</div><br />

```bash
npm install -g @seeed-studio/solution-cli
solution-cli doctor
solution-cli device scan
solution-cli hub get rehab_posture_analysis --locale ja
```

[導入ガイド](https://www.seeed.co.jp/solutions/reference-designs/rehab_posture_analysis/deploy)に沿って進めます。カメラの Web 画面は中国語と英語です。

1. カメラの Web 画面にログインし、**App Center → App Store** で **Rehab Posture Analysis** をインストールします。このときカメラのインターネット接続が必要です。
2. 導入ステップを実行し、動作を選んでアプリを起動します。動作中のほかのアプリは停止します。
3. アプリのカードで **Configure** を押し、**Result display** の **Browser rendering** をオンにして保存します。インストール直後はオフです。
4. `https://<camera_ip>/preview` を開き、骨格・回数・角度を確認します。

---

## カウントの確認

録画した人物の動画をアプリに入力し、手動の回数と比較しました。

| 動画 | 手動カウント | アプリのカウント |
|---|---|---|
| 交互ダンベルカール | 19 | 19 |
| バーベルカール（背後に他の人） | 4 | 4 |
| ダンベルカール・10 人（MM-Fit） | 104 | 106 |
| スクワット・正面（MM-Fit） | 10 | 10 |
| スクワット・斜め 1 | 4 | 4 |
| スクワット・斜め 2 | 2 | 2 |
| スクワット・横 | 6 | 7 |
| スクワット・背面 | 2 | 2 |

- ホスト PC での動画再生による測定、アプリ 0.4.1。余分な数は器具を持ち上げる・下ろす動作です。
- 同じ動画を reCamera Pro（ファームウェア V1.3.4）に入力した結果：交互カール 19 回、正面スクワット 10 回、横スクワットは 2 回の測定で 6 回と 7 回。
- 実カメラでのフレームレート：人がいないとき約 19 fps、人がいるとき約 15〜16.5 fps。
- 未確認：カメラの前で人が行うスクワット。
- MM-Fit データセットは [Zenodo](https://zenodo.org/records/7672767) で公開、CC BY 4.0。
- カウントには約 8 fps が必要です。下回る場合は、アプリ設定の「Debounce Frames」を 2 にします。
- 両肩の傾きが約 25° 未満の軽いすくみは、通常ヒントが出ません。

## モデル

MediaPipe Pose Landmarker（Full）、Google 公式の重み、Apache-2.0、再学習なし、RKNN FP16 に変換。[モデルカード](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20BlazePose%20GHUM%203D.pdf)を参照。

---

## データインターフェース

| インターフェース | アドレス | 備考 |
|---|---|---|
| WebSocket | `wss://<camera_ip>/ws/ai/results/v2` | カメラの Web ログインが必要 |
| RTSP | `rtsp://<camera_ip>:554/main` | カメラ映像（骨格なし）。ユーザー名とパスワードが必要 |
| MQTT | 自分のブローカー | 下記を参照 |

アプリは毎フレーム、骨格プリミティブと `rehab` イベント 1 件を出力します。

```json
{
  "kind": "rehab",
  "exercise": "bicep_curl",
  "reps": 11,
  "phase": "peak",
  "status": "COMPENSATION DETECTED",
  "valid": true,
  "rom_deg": 43.0,
  "peak_rom_deg": 71.0,
  "score": 85.0,
  "compensations": ["elbow_flare"],
  "edge": false
}
```

- `phase` と `status` は現在の段階と状態です。スクワットの `score` は常に `null`。背面から撮影したスクワットは動作を判定せず、`status` は `COUNTING`、`compensations` は空です。
- `edge` は、回数またはヒントが変わったフレームで `true` になります。

### MQTT

MQTT は初期状態でオフです。アプリの出力設定で有効にし、自分の MQTT ブローカーのアドレスを入力します。

- **トピック**：`recamera/rehab-posture-analysis/state`。`recamera` は変更できる基本トピックです。
- **内容**：既定の raw 形式は JSON 全体を送り、`rehab` イベントは `events` 配列に入ります。カスタムマッピングでは、動作・回数・段階・状態・角度・スコア・ヒントだけを送ります。
