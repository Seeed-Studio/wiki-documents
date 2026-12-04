---
description: reCamera Pro と XIAO ESP32-C5 を使って卓上 AOI（自動光学検査）ステーションを構築します。デバイス上での34クラスの PCB 部品検出、サーボ駆動の4ステーションターンテーブル、WS2812B 合否表示 LED リングを備えています。
title: AOI デモ - 4ステーション PCB 部品検査
keywords:
  - reCamera
  - reCamera Pro
  - AOI
  - 自動光学検査
  - PCB 検査
  - XIAO ESP32-C5
  - RKNN
  - エッジ AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_aoi_demo
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/3/2026
  author: Rick
url: https://wiki.seeedstudio.com/ja/recamera_pro_aoi_demo/
createdAt: '2026-11-13'
updatedAt: '2026-12-02'
---

# AOI デモ：4ステーション PCB 部品検査

:::warning デモの適用範囲 — 最初にお読みください
**reCamera Pro は実際の AOI 検査に十分対応できます。** 良好な結果を得るには、お使いの PCB の画像で検出モデルをファインチューニングするか、専用の PCB モデルを学習させ、制御された照明と治具を組み合わせる必要があります。このデモには意図的に**未調整の汎用モデル**が付属しているため、ここで示すのは初期状態でのワークフローであり、**ハードウェアが最終的に実現できる検査精度ではありません**。

このプロジェクトは**一連の処理全体のデモ**であり、**厳密な本番品質の AOI（自動光学検査）手法ではありません**。デバイス上の検出モデルは、これらの PCB 向けに**ファインチューニングされていない汎用部品モデル**であるため、次のような現象が発生することがあります：

- **実際の部品位置と一致しない欠品箇所の「ゴースト」ボックス**；
- **誤検出** — 正常な基板が不合格と判定されたり、実際の欠品が見逃されたりすることがあります。

検出品質は、照明、基板の配置、基準テンプレートにも左右されます。本番用の AOI システムには、用途に特化して学習・調整されたモデル、制御された照明と治具、検証済みの判定ルールが必要です。ここで示す内容はすべて、実現可能性を示すデモとしてのみ扱ってください。
:::

このプロジェクトでは、[reCamera Pro](/ja/recamera_pro)（RV1126B）を卓上の**自動光学検査（AOI）**ステーションとして使用します。サーボ駆動の4ステーションターンテーブルが PCB をカメラの前に送り、デバイス上の34クラス部品検出モデルが NPU を使って各基板を検査し、ルールエンジンが WS2812B LED リングに**合格（緑）／不合格（赤）**を表示します。このデモは単純な部品数のカウントにとどまらず、各基板で**どの部品が欠けているか**を特定し、オプションの MIPI ディスプレイ上に赤い破線の「ゴーストボックス」で表示できます。カメラアプリ、RKNN モデル、MCU ファームウェア、基板用スクリプト、配線、BOM のすべてが、**[xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)** リポジトリでオープンソースとして公開されています。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_14.gif" alt="Desktop AOI station in action" /></div>

:::tip ソースコード
このプロジェクトの再現に必要なすべてのもの — カメラアプリと RKNN モデル、XIAO ファームウェア、基板用スクリプト（**中国語・英語の2言語に対応したサーボ校正用ウェブ UI** を含む）、配線図、完全な BOM — は、**[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)** でオープンソースとして公開されています。
:::

## はじめに

このチュートリアルに従うと、**すべてエッジ上で動作する**自己完結型の検査ループを構築できます。デモの導入後は PC もクラウドも必要ありません：

- **画像認識**：reCamera Pro のネイティブアプリ（`aoi-pcb-detect`）が RV1126B の NPU 上で YOLOv8n RKNN モデル（電子部品34クラス、FP16）を約4～5 fps で実行し、各フレームの検出ボックスをローカル WebSocket（`ws://127.0.0.1:8124`）経由で配信します。
- **動作と判定**：Seeed **XIAO ESP32-C5**（MicroPython）がカメラから UART 経由で ASCII コマンドを受信し、**DS3218** サーボでターンテーブルを駆動して4つの PCB ステーション間を移動させ、**WS2812B 16 LED リング**に検査結果を表示します。
- **欠品検出**：カメラ上の「制御」スクリプトが検出ボックスをサンプリングし、正常な基準 PCB から一度取得した**基準テンプレート**と照合して、欠品リストを `/userdata/aoi-missing.json` に書き込みます。
- **デモループ**（1周あたり、ステーション1→4、M8b 高速プロファイル）：サーボを回転 → 0.5秒間の短い停止 → 検出ボックスを5秒間サンプリング → テンプレート照合（ROI フィルター＋平行移動による位置合わせ＋共通モードフィルタリング）→ 欠品リストを書き込み → LED で判定結果を表示（合格は緑の点灯／不合格は赤の点滅×3／データなしは黄の点灯）→ 3.5秒間保持 → 次のステーション。**1ステーションあたり約10秒、1周あたり約44秒** — [制御スクリプトとタイミング](#制御スクリプトとタイミング-m8b)を参照してください。

```
┌──────────────────────────────────────────────────────────────────┐
│                        reCamera Pro (RV1126B)                    │
│  aoi-pcb-detect app ── RKNN NPU inference ──► det boxes WS :8124   │
│                              ▲                                   │
│  aoi_conductor.py ── samples WS boxes, golden-template matching  │
│        │ SERVO <angle>                     LED ALL 0 200 0 / red │
│        ▼ UART4 (/dev/ttyS4, 115200 8N1)                          │
│  aoi_cal_server.py ── web UI :8899 for servo calibration         │
└────────┼─────────────────────────────────────────────────────────┘
         ▼ 3 wires (TX/RX/GND) via base board J7
┌─────────────────────────────┐
│  XIAO ESP32-C5 (main.py)    │──PWM──► DS3218 servo ──► 4-slot turntable
│  fw v0.3-c5, MicroPython    │──DIN──► WS2812B 16-LED ring (verdict)
└─────────────────────────────┘
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_10.jpg" alt="System architecture diagram of the AOI station" /></div>

組み立て全体にかかる時間は半日程度です。デュポンワイヤーで配線するだけではんだ付けは不要で、カメラ側のセットアップはワンクリックのインストールスクリプト1つで完了します。

## ハードウェアの準備

このプロジェクトの中核となるのは、ベースボード付きの **reCamera Pro**（RV1126B）1台と、ターンテーブルのコントローラーとして使用する **XIAO ESP32-C5** です：

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
  <th>Seeed Studio XIAO ESP32-C5</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
  <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ購入 🖱️</font></span></strong>
   </a>
  </div></td>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-Pre-Soldered-p-6610.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ購入 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>

以下の BOM に記載された部品を組み立てると、完成したステーションは次のようになります。reCamera Pro は2020アルミフレームに取り付けられ、4スロットのサーボターンテーブルを真上から見下ろします。XIAO ESP32-C5 と WS2812B 判定表示リングは台座に配置されています。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="Completed desktop AOI station: reCamera Pro over the 4-slot servo turntable, XIAO ESP32-C5 and WS2812B LED ring" /></div>

### 部品表（BOM）

> 📷 **[画像3] プレースホルダー** — BOM の全品目を机上に並べて真上から撮影した写真：reCamera Pro とベースボード、XIAO ESP32-C5、DS3218 サーボ、WS2812B 16 LED リング、5 V／4 A DC 電源と DC ジャック、2020アルミフレーム（15 cm×2本＋30 cm×1本）と9 cm ハンドル、1/4" から M5 への変換アダプター、MX1.25 ケーブル、デュポンワイヤー、3D プリント製4スロットディスク、PCB サンプル4枚。各品目には表に対応する番号を付けます。

| # | 品目 | 仕様 | 数量 | 備考 |
|---|------|------|-----|-------|
| 1 | reCamera Pro | RV1126B、reCamera OS | 1 | 画像認識とアプリ実行環境 |
| 2 | reCamera Pro ベースボード | J7 10ピン MX1.25 ヘッダー付き | 1 | UART4 と電源を提供 |
| 3 | Seeed XIAO ESP32-C5 | MicroPython 対応開発ボード | 1 | ターンテーブルコントローラー |
| 4 | DS3218 デジタルサーボ | 20 kg·cm、**270°版**、50 Hz PWM | 1 | ターンテーブルのディスクを回転 |
| 5 | WS2812B LED リング | 16ピクセル、5 V | 1 | 合否判定表示 |
| 6 | 電源 | 5 V／4 A DC アダプター | 1 | サーボと LED リング用（USB ではありません！） |
| 7 | MX1.25 ケーブル | 10ピンまたは個別のピグテール線 | 1 | J7 の引き出し用 |
| 8 | デュポンワイヤー | 必要に応じてメス／オス | 約6本 | XIAO ↔ J7／サーボ／LED |
| 9 | サーボターンテーブルディスク（3D プリント製） | Ø160 × 5 mm、PETG（PLA も可） | 1 | リポジトリ内の STL：[`hardware/servo_disc_160mm_DS3218_v4.stl`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/hardware/servo_disc_160mm_DS3218_v4.stl) — 積層ピッチ0.2 mm、壁3層、**インフィル100%**、サポートなし。**M3×5** ネジ4本で DS3218 の25T ホーンに取り付け |
| 10 | PCB テストサンプル | 部品数が既知の基板 | 4 | 正常品1枚＋部品を取り外したもの3枚 |
| 11 | 2020アルミフレーム | 15 cm | 2 | フレームの支柱 |
| 12 | 2020アルミフレーム | 30 cm | 1 | フレームの底部梁 |
| 13 | 2020フレーム用ハンドル | 9 cm | 1 | 持ち運び用ハンドル |
| 14 | DC 電源ジャック | パネル取り付け型、電源プラグに適合 | 1 | 5 V 入力コネクター |
| 15 | 1/4"-20 から M5 へのネジ変換アダプター | カメラネジ変換アダプター | 1 | カメラの取り付け用 |

ソフトウェアのバージョンはリポジトリで固定されています。XIAO ESP32-C5 用 MicroPython **v1.29.0**（バイナリを同梱）と `components34.rknn` モデル（カメラアプリの tarball に同梱）です。リリースのチェックサムは[リポジトリの README](https://github.com/xr686/recamera-pro-aoi-demo#release-checksums) で公開されています。バンドルが破損していないことを確認したい場合は、クローン後に検証してください。

## 動作の仕組み

システムは3つの層で構成され、それぞれ独立して交換できます：

1. **検出層（カメラアプリ）**。`aoi-pcb-detect` アプリがフレームを取得し、NPU 上で RKNN モデルを実行して、各フレームの検出結果を JSON メッセージとして `ws://127.0.0.1:8124` で配信します。各メッセージは `{"type":"results","frame":{"width":1280,"height":720},"results":[{"cls_name":"ic","box":[x1,y1,x2,y2]}, ...]}` のような形式で、座標はピクセル単位です。アプリは各フレームの部品数もログ（`/userdata/local/apps/aoi-pcb-detect/logs/app.log`）に書き込み、制御スクリプトはこれを部品数のみの代替手段として使用します。
2. **判定層（制御スクリプト）**。基板上の `aoi_conductor.py` がループ全体を制御します。UART4 経由で `SERVO <angle>` コマンドを送信して各ステーションを所定の位置に移動し、一定時間 WebSocket からデータをサンプリングし、ボックスを0～1の座標に正規化します。ROI 外、過大、または端に接するボックスを除外し、平行移動オフセットの中央値（上限0.15）を使って現在の検出結果を基準テンプレートに位置合わせします。各テンプレートボックスに対応する現在の検出結果があるかを確認し、共通モードの「欠品」ボックス（正常な基準基板でも検出モデルが認識できない検出困難な部品）を差し引いて、結果を `/userdata/aoi-missing.json` にアトミックに書き込みます。
3. **動作・表示層（XIAO ファームウェア）**。MicroPython ファームウェア（`main.py`、ファームウェア v0.3-c5）は、UART（および USB シリアル）で行単位の ASCII プロトコル（`SERVO`、`GOTO`、`LED`、`STATUS`、…）を受信し、DS3218 サーボ用の50 Hz PWM を生成して WS2812B リングを駆動します。検査に関する状態は保持せず、すべての判定はカメラ上で行われます。

**オプションの第4層**は、デバイス上の MIPI ディスプレイ UI（`aoi_display`）です。`aoi-missing.json` を定期的に読み取り、欠落位置に赤い破線のゴーストボックスを描画します。これはボード側のカスタマイズであり、**オープンソースバンドルには含まれていません**。[オプション：MIPI ディスプレイ](#オプション-MIPI-ディスプレイ-ボード側-UI)を参照してください。

### 前提条件

- ベースボードを備え、reCamera OS が動作し、PC から SSH で接続できる **reCamera Pro**（[ターミナル、SSH、デバッグ UART](/ja/recamera_pro_terminal/)を参照）。ボードの IP アドレスと root の認証情報が必要です。
- **Python 3.8+**、`pip`、SSH/SCP クライアントを備えた PC（Linux/macOS/Windows）。`install.py` にはさらに `paramiko` が必要です。XIAO の書き込みスクリプトには `esptool` と `mpremote` が必要です（`prep.sh` でインストールされます）。
- 上記の[部品表](#ハードウェアの準備)に記載された部品。サーボと LED リング用の **5 V / 4 A 電源**を含みます。
- PCB テストサンプル4枚：**部品がすべて揃った基準ボード**1枚（ステーション1）と、一部の部品を取り外したボード3枚（ステーション2～4）。基準テンプレートはすべてのステーションで共有されるため、同一レイアウトのボードが最適です。
- DS3218 サーボホーンに取り付け、各 PCB をレンズの下で水平に保持する3Dプリント製ターンテーブルディスク。最終版の STL（v4、Ø160 × 5 mm）はリポジトリの [`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware) にあります（PETG 推奨、インフィル率100%。**M3×5** ネジで固定してください。M3×8 はサーボケースに当たります）。
## 配線

reCamera Pro と XIAO の間を接続するのは**信号線3本**（TX、RX、GND）だけです。サーボと LED リングには外部の 5 V 電源から給電し、XIAO やカメラからは絶対に給電しないでください。

### reCamera Pro ベースボード J7（10ピン、MX1.25）

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_9.jpg" alt="reCamera Pro base board J7 10-pin MX1.25 header close-up" /></div>

| ピン | 機能 | 備考 |
|-----|----------|------|
| 1–4 | CAN0_RXD / CAN0_TXD / CAN1_RXD / CAN1_TXD（M0） | このデモでは未使用 |
| 5 | UART4_TX（GPIO5_A2） | ボード → XIAO（RX 側） |
| 6 | UART4_RX（GPIO5_A3） | ボード ← XIAO（TX 側） |
| 7–8 | 12–24 V 電源（12to24V_IO1 / IO2） | ⚠️ **高電圧 — XIAO には絶対に接続しないでください** |
| 9 | GND | 共通グラウンド |
| 10 | DC_IN（ボードの DC 入力電源ライン、1.5 A ヒューズ付き） | ⚠️ 電源ライン — **XIAO に接続しないでください** |

:::danger
J7 の**ピン7と8には 12–24 V がかかっており**、**ピン10はボードの DC 入力電源ライン**です（1.5 A ヒューズの後段）。接続する前にピン配置を必ず再確認してください。これらのいずれかを XIAO に接続すると、XIAO が破損します。J7 ヘッダーには **3.3 V/5 V の電源ピンがない**ため、XIAO には USB-C ポートから別途給電する必要があります。
:::

ボード側では、UART4 は `/dev/ttyS4` として認識されます（115200 8N1、raw）。

### XIAO ESP32-C5 側

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_4.jpg" alt="XIAO ESP32-C5 pin wiring close-up" /></div>

| XIAO ピン | GPIO | 機能 | 接続先 |
|----------|------|----------|-----------|
| D7 | GPIO12 | UART RX | J7 ピン5（UART4_TX） |
| D6 | GPIO11 | UART TX | J7 ピン6（UART4_RX） |
| D0 | GPIO1 | サーボ PWM（50 Hz） | DS3218 信号線（オレンジ） |
| D1 | GPIO0 | WS2812 データ入力 | LED リング DIN |
| 5V | — | サーボと LED の電源 | 外部 5 V 4 A 電源（+） |
| GND | — | 共通グラウンド | 外部電源（−）**および** J7 ピン9 |

:::caution
ESP32-C5 には（従来の ESP32 とは異なり）**UART2 がありません**。ファームウェアは **GPIO11（TX）/ GPIO12（RX）** に再割り当てされた UART0/UART1 を使用します。サーボと LED リングには XIAO の USB/3V3 電源ラインではなく、外部の 5 V 4 A 電源から給電してください。サーボのストール電流によって MCU の電圧が低下します。
:::

### 接続の概要

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_5.jpg" alt="DC 5V power input wiring close-up" /></div>

```
reCamera Pro J7 pin5 (UART4_TX) ──► XIAO D7 (GPIO12 RX)
reCamera Pro J7 pin6 (UART4_RX) ◄── XIAO D6 (GPIO11 TX)
reCamera Pro J7 pin9 (GND)      ─── XIAO GND ─── PSU GND   (three-way common ground)
XIAO 5V                         ─── PSU 5V (+)
DS3218: orange=D0(GPIO1), red=PSU 5V, brown=PSU GND
WS2812B ring: DIN=D1(GPIO0), VCC=PSU 5V, GND=PSU GND
```

ボーレートは **115200、8N1**、フロー制御なしの行単位 ASCII プロトコルです。配線の参考写真は [`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md) にあります。

:::tip 電源投入前の確認
1. J7 のピン7/8（12–24 V）が XIAO 側のどこにも接続されて**いない**こと。
2. 電源装置（−）、XIAO の GND、J7 のピン9がすべて接続されていること。共通グラウンドの欠落はサーボのジッターの最大の原因です（トラブルシューティングを参照）。
3. XIAO に専用の USB-C 電源があり、サーボと LED リングには XIAO ではなく電源装置から 5 V が供給されていること。
:::
## XIAO ESP32-C5 ファームウェアの書き込み

:::danger 起動不能に関する警告
ESP32-C5 のブートローダーのオフセットは **`0x2000`** です。MicroPython のバイナリを `0x0` または `0x1000`（従来の ESP32 のオフセット）に書き込むと、ブート領域やパーティション領域が上書きされ、ボードが起動不能に見える状態になります。付属の `flash.sh` は正しいオフセットを使用しています。esptool で手動書き込みする場合は、必ず再確認してください。
:::

XIAO を USB-C で接続した状態で、PC から実行します：

```bash
git clone https://github.com/xr686/recamera-pro-aoi-demo.git
cd recamera-pro-aoi-demo/xiao-firmware
./prep.sh                       # once per host PC: installs esptool/mpremote/pyserial
PORT=/dev/ttyACM0 ./flash.sh    # Linux; macOS: /dev/cu.usbmodem*, Windows: COMx
python3 verify.py               # optional: full USB-serial command self-test
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_11.jpg" alt="Terminal output of a successful XIAO flash.sh run" /></div>

`flash.sh` は次の4つの処理を順番に実行します：

1. **フラッシュを消去します**（`esptool --chip esp32c5 erase_flash`）。
2. 付属の `SEEED_XIAO_ESP32C5-v1.29.0.bin` から、`--flash_mode dio --flash_freq 80m --flash_size 8MB` を指定して、オフセット **`0x2000`** に **MicroPython v1.29.0 を書き込みます**。
3. `mpremote` を介して、ファームウェア `main.py`（ファームウェア v0.3-c5）を MicroPython ファイルシステムに**アップロードします**。
4. **ボードをリセット**して、`main.py` を直ちに実行します。

シリアルポートが見つからない、または書き込みできない場合：Linux ではユーザーを `dialout` グループに追加します（`sudo usermod -aG dialout $USER` を実行し、再ログインします）。ボードがまったく検出されない場合は、ダウンロードモードに入ります。**BOOT** を押したまま **RESET** を押し、BOOT を離してから `flash.sh` を再実行します。

**電源投入時のセルフテスト**：起動するたびに、ファームウェアはサーボを90°に動かし、LED リングに虹色のパターンを1回表示してから LED を消灯し、`AOI-TEST-FW v0.3 XIAO-ESP32C5 READY (type HELP)` を出力します。電源投入時に虹色が表示されれば、サーボ、LED、ファームウェアがすべて正常であることを示します。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_6.jpg" alt="WS2812B LED ring rainbow self-test at XIAO power-on" /></div>

:::note 手動書き込み（上級者向け）
esptool コマンドを直接使用する場合、`flash.sh` が実行する正確なコマンドは次のとおりです：

```bash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 erase_flash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 \
  --before default_reset --after hard_reset \
  write_flash -z --flash_mode dio --flash_freq 80m --flash_size 8MB \
  0x2000 SEEED_XIAO_ESP32C5-v1.29.0.bin
mpremote connect /dev/ttyACM0 fs cp main.py :main.py
mpremote connect /dev/ttyACM0 reset
```

チップ（`esp32c5`）、オフセット（`0x2000`）、フラッシュパラメーターは、表示どおりに正確に指定してください。従来の ESP32 や ESP32-S3 のチュートリアルからコピーした設定は、手動書き込み後にボードが「起動しなくなる」一般的な原因です。
:::

## カメラアプリのインストール

検出モデルとアプリは**単一のバンドル**（`camera-app/aoi-pcb-detect.tar.gz`、5.4 MB）として提供されます。アプリのコード、マニフェスト、整合性ロックファイル、**および** RKNN モデル（`components34.rknn`、YOLOv8n、34クラス、FP16、ターゲット `rv1126b`）が含まれます。モデルを別途ダウンロードまたは変換する必要はありません。

### ワンクリックインストール（推奨）

SSH でボードに接続できる PC から実行します：

```bash
cd recamera-pro-aoi-demo/camera-app
pip install paramiko
export BOARD_PASS='<your board root secret>'
python3 install.py --host <BOARD_IP>
```

`install.py` は1回の実行ですべての処理を行います：

1. **署名検証のバイパス（開発時のみ）** — `/etc/profile.d/RkEnv.sh` に `APPMGR_REQUIRE_SIGNATURE=0` を永続的に設定し、その環境変数を使って `appmgr` を再起動します（元のファイルは事前にバックアップされます）。ボードがすでに署名なしのバンドルを受け入れる場合は、`--no-fix-sig` でスキップできます。
2. バンドルを `/userdata/appstage/` に SFTP でアップロードします。
3. ローカルの appMgr API を呼び出します：`upload` → `install` → `switch`（有効化）。
4. 最大150秒間検証します。アプリが `running_apps` に表示され、**かつ** `/userdata/local/apps/aoi-pcb-detect/logs/app.log` に `frame#` の推論行が出力されることを確認します。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_12.jpg" alt="Terminal output of a successful install.py one-click installation" /></div>

完了すると、ボードの Web UI（App Center → **AOI PCB Detect**）にリアルタイムの検出映像が表示され、34種類の部品クラスに対して約4～5 fps で推論が行われます。

> 📷 **[画像10] プレースホルダー** — AOI PCB Detect アプリを実行中の reCamera Pro Web UI の App Center のスクリーンショット：PCB 部品上に色付きの検出ボックスとクラスラベルが表示されたライブ映像と、fps インジケーターが見えます。

便利な `install.py` オプション：`--user`（SSH ユーザー、デフォルトは `root`）、`--tar`（別のバンドルへのパス）、`--no-fix-sig`（署名検証のバイパスをスキップ）、`--timeout`（SSH 接続のタイムアウト）。認証情報は `BOARD_PASS` 環境変数から**のみ**読み取られ、コマンドラインで渡されることはありません。

### 手動インストール（代替方法）

`install.py` を実行できない場合（PC に Python がない場合など）は、ボードの Web UI からバンドルをインストールできます：

1. SSH でボードに接続し、インストーラーが使用するものと同じ開発用の署名検証バイパスを適用します。`/etc/profile.d/RkEnv.sh` に `export APPMGR_REQUIRE_SIGNATURE=0` を追加し（事前にファイルをバックアップしてください）、`appmgr` を再起動して環境変数を反映させます。
2. `camera-app/aoi-pcb-detect.tar.gz` をボードにコピーします（例：`scp` で `/userdata/appstage/` にコピー）。
3. ボードの Web UI で **App Center** を開き、ローカルのアップロード／インストール手順でバンドルをインストールしてから、アプリを有効化します（アプリに切り替えます）。
4. 動作を確認します。`tail -f /userdata/local/apps/aoi-pcb-detect/logs/app.log` で `frame#` の推論行が表示されるはずです。

:::caution
`APPMGR_REQUIRE_SIGNATURE=0` はアプリバンドルの署名検証を無効にし、署名されていないこのデモバンドルをインストールできるようにします。**開発用またはデモ用デバイスでのみ使用**し、出荷製品では絶対に使用しないでください。元に戻すには、`/etc/profile.d/RkEnv.sh` から `export APPMGR_REQUIRE_SIGNATURE=0` の行を削除し（インストーラーによって `.bak` コピーが自動的に作成されます）、再起動します。
:::

:::tip 上級者向け：独自のモデルを使用する
バンドルのモデルは、[lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) v.5 を rknn-toolkit2 2.3.2 で変換したものです（`target_platform="rv1126b"`、FP16、量子化なし、平均 0 / 標準偏差 255）。独自の検出モデルを再学習または再変換するには、[`model-conversion/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/model-conversion) ディレクトリを参照してください。エクスポート・変換スクリプトと完全な変換レポートが含まれています。一般的な変換手順については、[RKNN-Toolkit2 によるモデルの変換](/ja/recamera_pro_rknn_model_conversion/)を参照してください。
:::
## ボード用スクリプトの配置

デモスクリプトは [`board-scripts/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/board-scripts) にあります。このうち 3 つは **reCamera Pro 上**（reCamera OS、busybox ユーザーランド）で実行し、`calibration.html` は**お使いの PC 上**で実行するため、インストールは不要です。

| ファイル | インストール先 | 用途 |
|------|-----------|---------|
| `calibration.html` | （なし — PC の Chrome/Edge で開く） | **インストール不要**のサーボキャリブレーションページ：USB 経由の Web Serial で XIAO に直接接続し、Python は不要 |
| `aoi_cal_server.py` | `/userdata/aoi_cal_server.py` | ポート **8899** で動作するサーボキャリブレーション用ウェブ UI（ボード側 UART を使用する代替手段） |
| `aoi_conductor.py` | `/userdata/aoi_conductor.py` | メインのデモループ（M8b）：回転 → WS 検出結果のサンプリング → 基準テンプレートとの照合 → 欠落部品リスト → LED による判定表示 |
| `aoi_conductor_legacy.py` | （参照用のみ） | 元の個数ベースの制御スクリプト（`app.log` を追跡し、個数の中央値を厳密に判定）。参照およびロールバック用に保持 |
| `S98aoi_autostart` | `/etc/init.d/S98aoi_autostart`（chmod +x） | 電源投入時の自動起動と UART/GPIO の設定 |

SSH でアクセスできる PC からインストールします。

```bash
cd recamera-pro-aoi-demo/board-scripts
scp aoi_cal_server.py aoi_conductor.py root@<BOARD_IP>:/userdata/
scp S98aoi_autostart root@<BOARD_IP>:/etc/init.d/
ssh root@<BOARD_IP> 'chmod +x /etc/init.d/S98aoi_autostart && /etc/init.d/S98aoi_autostart start'
```

検出アプリ自体はこれらのスクリプトでは起動**されません**。appmgr の `boot_restore` が起動のたびに自動的に立ち上げます（[起動時の自動起動](#起動時の自動起動)を参照）。

## キャリブレーション

### ステップ 1 — ターンテーブルの角度を調整する

キャリブレーションには 2 つの方法があります。都合のよい方を選んでください。

**方法 A — インストール不要の HTML ページ（推奨）。** デモリポジトリから [`board-scripts/calibration.html`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/calibration.html) をダウンロードし、**デスクトップ版 Chrome または Edge で直接開きます**。Python もボードへの配置も不要です。XIAO ESP32-C5 を USB ケーブルでコンピューターに接続し、**🔌 Connect XIAO (USB)** をクリックしてシリアルポートを選択します（115200 ボー）。このページはブラウザーの Web Serial API を使用し、ファームウェアが USB コンソールですでに受け付けているコマンドと同じものを送信します。各ステーションをレンズの下まで少しずつ動かして角度を記録し、**💾 Export aoi-cal.json** をクリックしてファイルをカメラボードにコピーします。

```bash
scp aoi-cal.json root@<BOARD_IP>:/userdata/aoi-cal.json
```

:::note
Web Serial にはデスクトップ版 Chrome/Edge が必要です（Firefox、Safari、スマートフォンのブラウザーはサポートされていません）。USB 経由でキャリブレーションする間は、ボードの UART 接続と USB コマンドがサーボの制御を競合しないよう、先に制御スクリプトを停止し（`touch /tmp/aoi_conductor.stop`）、完了後に再起動してください。
:::

**方法 B — ボード側のウェブ UI（:8899）。** 同じネットワーク上のブラウザーで `http://<BOARD_IP>:8899/` を開きます。XIAO をベースボードに接続したまま、ボードの UART 接続を介してキャリブレーションしたい場合に使用します。キャリブレーションサーバーは許可リストに登録されたコマンド（`STATUS`、`HELP`、`SERVO 0-180`、`GOTO 0-3`）のみを `/dev/ttyS4` 経由で XIAO に転送し、角度は `/userdata/aoi-cal.json` に自動的に保存されます。

どちらのページも**英語と中国語の 2 言語対応**です。初期設定は英語で、ページヘッダーの言語切り替えで即座に中国語に変更できます（選択はブラウザーに記憶されます）。

> 📷 **[画像 11] プレースホルダー** — キャリブレーションページ（calibration.html または :8899）のスクリーンショット：±1°/±5° の微調整ボタン付きサーボ操作スライダー、4 つのステーションの記録ボタン（"record current angle"）、現在の角度表示。

1. **ステーション 1 の PCB スロットがカメラレンズの真下の中央に来る**まで、スライダーでサーボを少しずつ動かします。
2. ステーション 1 の **record current angle** をクリックします。
3. ステーション 2、3、4 についても繰り返します。4 つのステーションは 1 つの基準テンプレートを共有するため、各 PCB が**同じ向きと位置**でレンズの下に来るようにする必要があります。
4. 角度は最終的に `/userdata/aoi-cal.json` に保存されます（方法 A ではエクスポートしてコピーし、方法 B では自動的に保存されます）。

```json
{"slots": {"1": 45, "2": 90, "3": 135, "4": 180}}
```

:::tip
キャリブレーションされた角度は実際の角度（0～270 度）です。制御スクリプトは送信前に、ファームウェアの 0～180 のサーボ単位に変換します。ボードが中央からずれた場合は、そのステーションを再記録してください。ソフトウェアで補正すると共有テンプレートがずれるため、補正しないでください。
:::

### ステップ 2 — 基準テンプレートを取得する

基準テンプレート `/userdata/aoi-template.json` は、ステーション 1 のレンズ下にある**欠損のない基準 PCB** から**一度だけ**取得した部品のバウンディングボックスのリストです。形式は次のとおりです（0～1 に正規化された座標）。

```json
{"meta": {"station": 1, "note": "intact reference PCB"},
 "single": [{"cls_name": "ic", "x1": 0.12, "y1": 0.08, "x2": 0.18, "y2": 0.14}]}
```

取得するには、ステップ 1 のキャリブレーション UI を使ってステーション 1 をレンズの下に配置し、アプリのリアルタイム WebSocket 検出結果を**ボード上で**収集します。アプリは `ws://127.0.0.1:8124` で `{"type":"results","frame":{"width":W,"height":H},"results":[{"cls_name":...,"box":[x1,y1,x2,y2]},...]}` メッセージを配信します。各ボックスをフレームサイズで正規化してください。最小限の取得スクリプトは次のとおりです（`websockets` がインストールされた、制御スクリプトと同じ Python 環境で実行します）。

```python
import asyncio, json, websockets

async def main():
    boxes = {}
    async with websockets.connect("ws://127.0.0.1:8124",
                                  close_timeout=0.5) as ws:
        try:
            for _ in range(60):          # ~60 frames is plenty
                j = json.loads(await asyncio.wait_for(ws.recv(), 5))
                if j.get("type") != "results":
                    continue
                fr = j.get("frame") or {}
                fw, fh = fr.get("width", 1280), fr.get("height", 720)
                for it in j.get("results") or []:
                    b = it.get("box")
                    if not b or len(b) < 4:
                        continue
                    key = (it.get("cls_name"), round(b[0]/fw, 3),
                           round(b[1]/fh, 3))
                    boxes[key] = {"cls_name": it["cls_name"],
                                  "x1": b[0]/fw, "y1": b[1]/fh,
                                  "x2": b[2]/fw, "y2": b[3]/fh}
        finally:
            ws.transport.abort()         # kit WS server ignores close handshake
    tpl = {"meta": {"station": 1}, "single": list(boxes.values())}
    with open("/userdata/aoi-template.json", "w") as f:
        json.dump(tpl, f)
    print("template boxes:", len(tpl["single"]))

asyncio.run(main())
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_3.jpg" alt="Four PCBs arranged in a cross pattern on the servo turntable" /></div>

フレーム間でボックスの重複を除去し（このスニペットではクラスと丸めた左上隅の座標をキーにします）、デモと**同じ照明**の下で取得してください。検出感度は周囲の光によって変動し、取得時に見逃された検出しにくい部品は、後で共通の「欠落」ボックスになります。

照明を安定させるため、この構成ではレンズの横に**白色の補助照明**を追加しています。PCB を均一で偏りのない光で照らすことで、室内の照明にかかわらず、テンプレート取得時と実際のデモ時の検出スコアを安定させます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_2.jpg" alt="Close-up of the white fill light mounted next to the reCamera Pro lens" /></div>

### ステップ 3 — 検査ルールを設定する

`/userdata/aoi-rules.json` には、部品グループごとの片側の個数許容差が格納されています。

```json
{"single": {"ic": 26, "capacitor": 8}}
```

実際の検出数が `want − 1` を下回ると不合格になります。低いしきい値による余分な「ノイズ」検出が原因で、欠損のないボードが不合格になることはありません。テンプレートファイルがない場合、制御スクリプトは `app.log` に基づく従来の個数のみの判定にフォールバックします（`aoi_conductor_legacy.py` と同様、ステーションごとの完全一致ルール）。

### 照合の仕組み（ステーションごと）

1. **ROI フィルター** — テンプレートの外接領域である ROI の外にある実際の検出ボックス、大きすぎるボックス（正規化面積 > 0.06）、フレームの端に接するボックス（< 0.01 または > 0.99）を除外します。
2. **平行移動による位置合わせ** — 実際の検出ボックスとテンプレートボックスの最近傍間の変位の中央値から全体のオフセットを推定し（上限は 0.15、サンプルが少なすぎる場合はオフセットをゼロにします）、テンプレートを移動します。
3. **存在確認** — 同じクラスグループの実際の検出ボックスが、十分な数のサンプリングフレームでテンプレートボックスに一致する場合（中心間距離 ≤ テンプレートの対角線の 0.5 倍、または IoU > 0.2）、そのボックスは*存在する*と判定されます。
4. **共通欠落フィルター** — 欠損のない基準ボードですでに「欠落」しているボックス（ステーション 1 から `/userdata/aoi-missing-st1.json` にキャッシュ）をステーション 2～4 の結果から差し引き、検出器が認識できない検出しにくい部品が取り外された部品として報告されないようにします。
5. **アトミック書き込み** — 欠落リストは一時ファイルへの書き込みと名前変更を経て `/userdata/aoi-missing.json` に保存されるため、ファイルを定期的に読み取る表示 UI が書き込み途中の JSON を読み取ることはありません。
## オプション：MIPI ディスプレイ（ボード側 UI）

:::note 対象範囲について
リファレンス構成で使用されるデバイス上の MIPI ディスプレイ UI（`aoi_display`）は、**ボード側のカスタマイズであり、オープンソースバンドルには含まれていません**。デモの再現にこの UI は不要です。LED リングによる判定表示と `/userdata/aoi-missing.json` は、ディスプレイがなくても完全に機能します。このセクションでは、その機能と公開データインターフェースを説明します。これを基に独自の UI を構築できます。
:::

リファレンス構成では、reCamera Pro に接続された 720×1280 MIPI DSI パネルに小型のネイティブ UI が表示されます：

- 検出ボックス付きのライブカメラ映像
- 欠落した部品の位置に描画される**赤い破線のゴーストボックス**、欠落部品リスト、ステータスバー（注：検出器は調整されていない汎用モデルのため、ゴーストボックスが実際の部品位置からずれる場合があります。冒頭の[デモの対象範囲に関する警告](#AOI-デモ-4-ステーション-PCB-部品検査)を参照してください）
- ステーションごとの判定・状態情報

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_7.jpg" alt="Inspection screen showing a red FAIL verdict with the missing-parts list (Capacitor MISS / IC MISS)" /></div>

**公開データインターフェース**は、コントローラーが各ステーションの処理後に書き込むファイルです：

```json
{"station": 4, "ts": 1764000000000, "verdict": "FAIL",
 "missing": [{"cls_name": "ic", "x1": 0.31, "y1": 0.22, "x2": 0.36, "y2": 0.27}],
 "counts": {"ic": 9, "capacitor": 16}}
```

- `station` — 1～4、直前に判定したステーション。`ts` — エポックからの経過ミリ秒。
- `verdict` — コントローラーが決定した `PASS` / `FAIL` / `NODATA`。
- `missing` — 基準テンプレートには存在するものの、ライブ映像では検出されなかった部品の正規化済み（0～1）ボックス。座標は平行移動による位置合わせが済んでいるため、UI は映像フレーム上に直接描画できます。
- `counts` — ステーションにおけるライブ検出のグループ別個数の中央値。

どのような UI（LVGL、ネイティブ DRM/KMS アプリ、ボードから配信されるウェブページなど）でも、このファイルをポーリングできます。ファイルはアトミックに置き換えられるため、単純な読み取りループでも安全です。リファレンス構成では、ディスプレイは起動時に `S99aoi_display` init スクリプトによって起動されます（`S98aoi_autostart` の後）。また、そのランチャーは pidfile を信頼する前に PID の `/proc/<pid>/cmdline` を検証します。busybox システムでこれが重要な理由については、以下の PID 再利用に関する Q&A を参照してください。

## コントローラーとタイミング（M8b）

### ループの実行

アプリのインストール、スクリプトの配置、ターンテーブルのキャリブレーション、テンプレートとルールの設定が完了したら、ループを開始し（`/etc/init.d/S98aoi_autostart start` を実行するか、再起動するだけです）、LED リングを確認します：

- **緑の点灯** — 合格。
- **赤の点滅 ×3** — 不合格。
- **黄橙色** — 検出アプリがデータを生成していません（アプリのログを確認してください）。

コントローラーのログ（`/userdata/aoi-conductor.log`）には、各周回のサーボの動き、サンプリングされたフレーム、位置合わせのオフセット、欠落数、判定結果が記録されます。`touch /tmp/aoi_conductor.stop` で正常に停止できます。ループの一時停止中に単一ステーションを手動で判定するには：

```bash
python3 /userdata/aoi_conductor.py --once <1|2|3|4> [--rotate]
```

`--once` は停止フラグを変更せず、ループも開始しません。`--rotate` を指定しない場合、現在カメラの下にあるステーションを判定します。

:::note デモの判定結果はあらかじめ決められています — 実際の判定への切り替え方法
出荷時のデモ設定では、LED の判定結果は**展示用にあらかじめ決められています**。ステーション 1 には完全な基準 PCB が置かれ（常に合格）、ステーション 2～4 には部品を取り外した基板が置かれます（常に不合格）。これは `aoi_conductor.py` の冒頭付近にある 2 つのフラグで固定されています：

```python
ST1_FORCE_PASS = True    # station 1 verdict hardwired PASS
ST234_FORCE_FAIL = True  # stations 2/3/4 hardwired FAIL
```

**欠落部品の注釈は、これらのフラグに関係なく、常にテンプレートマッチングからリアルタイムで計算されます**。マッチングの生の結果もログに記録されます。マッチングエンジンに判定を任せるには（実検査モード）、`/userdata/aoi_conductor.py` の両方のフラグを `False` に設定し、コントローラーを再起動します（`/etc/init.d/S98aoi_autostart restart`）。実検査モードでは、判定はテンプレートマッチングと片側の個数ルールに従うため、照明によって検出感度が低下すると、完全な基板でも不合格になることがあります（以下のトレードオフに関する注記を参照）。
:::

### 検出間隔と性能

M8b 高速プロファイルは**パラメーターのみの変更**です。マッチング・判定コードは、元の 30 秒ウィンドウ版とバイト単位で同一です：

| 指標 | 元のプロファイル | M8b 高速プロファイル |
|--------|------------------|------------------|
| ステーションあたり | 約 72～75 秒 | **約 10 秒**（実測 9.4～10.9 秒） |
| 1 周（4 ステーション） | 約 295 秒 | **約 44 秒**（6.7 倍高速） |
| サンプリングウィンドウ | 30 秒 | 5 秒（約 4～5 fps で約 25 フレーム） |
| サーボの安定待ち | 3.5 秒 | 0.5 秒（完全には安定しない） |

| パラメーター | 元の値 | M8b | 注記 |
|-----------|----------|-----|------|
| `SAMPLE_S` | 30.0 | **5.0** | フレーム数が `MIN_FRAMES` 未満の場合、1 ウィンドウ分再試行 |
| `MIN_FRAMES` | 5 | **3** | |
| `SETTLE_S` | 3.5 | **0.5** | ターンテーブルがまだ動いている可能性あり |
| `HOLD_S` | 6.0 | **3.5** | 点滅 1.05 秒 + 保持 3.5 秒 ≤ 5 秒 |
| 赤の点滅の点灯・消灯 | 0.4 / 0.3 秒 | **0.2 / 0.15 秒** | ×3 |
| メインループの待機 | 1.0 秒 | **0.3 秒** | |

すべてのパラメーターは `board-scripts/aoi_conductor.py` の冒頭にあります。編集し、`scp` で再転送して、再起動してください。

:::caution 許容されるトレードオフ
短いウィンドウと、ターンテーブルが完全に安定する前のサンプリングにより、*欠落部品数*は周回ごとに変動します（リファレンス構成のステーション 2/3/4 では、それぞれ 13～15 / 18～21 / 21～26 など）。あらかじめ決められたデモの判定結果には影響せず、ゴーストボックスの注釈が主要な成果物となります。安定した個数が必要な場合は、`SAMPLE_S` と `SETTLE_S` を元の値に近づけてください。
:::

### WebSocket のクローズハンドシェイクの修正（必須）

キットの WS サーバーは RFC 6455 のクローズハンドシェイクに応答しないため、`websockets` の正常なクローズはタイムアウトまでの 30 秒間ブロックされます。その結果、「5 秒」のウィンドウに実際には約 35 秒かかります。付属のコントローラーは `close_timeout=0.5` で接続し、サンプリング直後に `ws.transport.abort()` を呼び出します（正常な手順を踏まない切断ですが、サーバーは通常の接続断として扱うことを多数の再接続で確認済みです）。**サンプリングコードを変更する場合は、この修正の両方を維持してください**。そうしないと、ステーションあたりの時間が気づかないうちに 30 秒増加します。上記のテンプレート取得用スニペットにも同じ修正が含まれています。
## 起動時の自動開始

`S98aoi_autostart`（`/etc/init.d/` にインストールされ、`S94appmgr` の後に busybox init 経由で実行）は、次の処理を順番に行います：

1. **GPIO201**（外部 LED）をエクスポートし、ハイに設定します。
2. `/dev/ttyS4` を **115200 の raw モード**に設定します（`stty`）。
3. `aoi_cal_server.py`（:8899）がまだ実行されていなければ起動します。
4. `aoi_conductor.py` がまだ実行されていなければ起動します（起動ログ：`/userdata/aoi-conductor-boot.log`）。

「実行中かどうか」は `/proc/*/cmdline` を走査して確認します。busybox の `pgrep` は reCamera OS では信頼性が低く、pidfile による単純な生存確認（`kill -0`）も十分ではありません。**再起動後に PID が再利用される**ためです（Q&A を参照）。次のように管理します：

```bash
/etc/init.d/S98aoi_autostart start|stop|restart
# logs: /userdata/aoi-autostart.log, /userdata/aoi_cal_server.log, /userdata/aoi-conductor-boot.log
```

検出アプリ自体は、起動のたびに appmgr の `boot_restore` によって自動復元されるため、追加の設定は不要です。オプションの MIPI ディスプレイを使用する場合は、cmdline を検証する pidfile 処理を備えた専用の `S99aoi_display` init スクリプトを用意してください（起動順序は S98 より後）。

## デモの検証

デプロイ後にこのチェックリストを順に実行してください。各手順でシステムの各層を切り分けます。

1. **XIAO のセルフテスト**：XIAO の電源を入れ直す → サーボが 90° に移動し、虹色表示が 1 回実行され、USB シリアルに `AOI-TEST-FW v0.3 … READY` バナーが表示されます。
2. **ボードのシリアルノード**：reCamera Pro で `ls /dev/ttyS4` と `stty -F /dev/ttyS4 115200 raw` を実行します。
3. **UART 疎通確認**：`echo STATUS > /dev/ttyS4` を実行して応答を取得します（busybox には `timeout` がないため、`cat /dev/ttyS4 > /tmp/uart.log &` をバックグラウンドで使用します）。`OK angle=… leds=… uart=1 fw=v0.3-c5` が返るはずです。
4. **目視できる応答**：`LED ALL 255 0 0`（リングを赤に点灯）と `GOTO 2`（サーボを 120° に移動）を送信します。ハードウェアが反応すれば、ボード→XIAO 方向の通信は正常です。
5. **アプリの推論**：`tail /userdata/local/apps/aoi-pcb-detect/logs/app.log` で `frame#` の行が表示され、Web UI のライブ映像に約 4～5 fps でボックスが描画されます。
6. **ループ全体**：コントローラーを起動して 1 周を確認します。4 ステーション、各約 10 秒、**合計約 44 秒**で、出荷時のデモフラグでは判定が緑（ステーション 1）/ 赤の点滅 ×3（ステーション 2～4）になります。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_8.jpg" alt="Inspection screen showing a green PASS verdict with the LED ring lit green" /></div>

7. **欠落リスト**：1 周後、`cat /userdata/aoi-missing.json` で最新のステーションの判定結果と欠落ボックスが表示されます。コントローラーのログには、サーボの動き、サンプリングされたフレーム数（5 秒のウィンドウあたり約 25）、位置合わせのオフセット、ステーションごとの所要時間が表示されます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_13.jpg" alt="Conductor log terminal covering one full inspection round" /></div>

### XIAO コマンドプロトコルリファレンス（115200 8N1、1 行につき 1 コマンド）

| コマンド | 動作 | 応答 |
|---------|--------|-------|
| `HELP` | コマンド一覧を表示 | 使用方法の文字列 |
| `STATUS` | 状態を報告 | `OK angle=<n> leds=<n> uart=<0\|1> fw=v0.3-c5` |
| `SERVO <0-180>` | サーボを指定角度に移動 | `OK SERVO <angle>` |
| `GOTO <0-3>` | ステーションに移動（0=0°、1=60°、2=120°、3=180°） | `OK GOTO <i> angle=<n>` |
| `SWEEP` | スイープデモ 0→60→120→180→90 | `OK SWEEP done angle=<n>` |
| `LED <idx\|ALL> <r> <g> <b>` | LED の色を設定（0～255） | `OK LED ...` |
| `RAINBOW [cycles]` | 虹色デモ | `OK RAINBOW` |
| `OFF` | すべての LED を消灯 | `OK OFF` |
| `LEDCOUNT <n>` | LED 数を変更（デフォルト 16） | `OK LEDCOUNT <n>` |

同じプロトコルは、XIAO の USB シリアルコンソールと reCamera Pro への UART 接続の**両方**で使用できます。

## トラブルシューティング

| 症状 | 原因 / 対処法 |
|---------|-------------|
| サーボが小刻みに震える、または左右に揺れ続ける | **共通グラウンド**が接続されていません。サーボの電源、XIAO、reCamera Pro は GND を共有する必要があります（3 者間：電源(−) ↔ XIAO GND ↔ J7 ピン 9）。ファームウェアを変更する前にグラウンドを修正してください。 |
| ボードの TX カウントは増えるが RX は 0 のまま | XIAO に**電源が供給されていない**可能性が高いです。J7 には 3.3 V/5 V ピンがないため、信号線から電源を供給できません。XIAO に専用の USB-C 電源を接続してリセットを押すと、ボードのシリアル受信ログに起動バナーが表示されるはずです。 |
| 書き込み時に XIAO が検出されない | ダウンロードモードに入ります。**BOOT** を押したまま **RESET** を押し、BOOT を離してから `flash.sh` を再実行します。Linux では dialout グループの権限も確認してください。 |
| esptool で手動書き込み後に XIAO が動作しない | ブートローダーのオフセットまたはフラッシュパラメーターが誤っています。ESP32-C5 では、従来の ESP32/S3 の設定ではなく、`dio/80m/8MB` と **0x2000** が必要です。付属の `flash.sh` で再書き込みしてください。 |
| XIAO に入力したコマンドで `SyntaxError` が発生する | MicroPython REPL（`>>>`）に入力しています。`main.py` が中断されています。Ctrl-D を押してソフトリセットしてから、プロトコルコマンドを送信してください。 |
| LED リングの 16 個のうち 12 個しか点灯しない | ファームウェアの `led_count` のデフォルト値が一致していません。`LEDCOUNT 16` を送信してください（v0.3-c5 ではすでにデフォルトです）。 |
| リングが黄橙色（データなし） | 検出アプリが実行されていないか、ログを出力していません。`/userdata/local/apps/aoi-pcb-detect/logs/app.log` と Web UI のアプリの状態を確認してください。 |
| 署名チェックでインストールが失敗する | `appmgr` では署名なしバンドルに `APPMGR_REQUIRE_SIGNATURE=0` が必要です。`--no-fix-sig` を指定せずに `install.py` を再実行してください。appmgr は自動的に再起動しませんが、インストーラーが再起動します。 |
| 個数がルールの境界付近で変動する | M8b コントローラーにはステーションあたり 3 フレーム以上が必要です。5 秒のウィンドウでは多少の変動が予想されます（上記のトレードオフに関する注記を参照）。照明を改善する、PCB をスロット内で平らに保つ、または `SAMPLE_S`/`SETTLE_S` を増やしてください。 |
| サンプリングウィンドウが 5 秒なのに各ステーションに約 35 秒かかる | キットの WS サーバーは WebSocket のクローズハンドシェイクに応答しないため、正常なクローズはタイムアウトまでの 30 秒間ブロックされます。コントローラーの `close_timeout=0.5` と、サンプリング後の `ws.transport.abort()` を維持してください。 |
| 実検査モード（判定結果を固定しないモード）で完全な基準基板が不合格と判定される | 検出感度は周囲の照明によって変動します。テンプレート取得時に見えていた部品が、現在は検出されない可能性があります（スコアがしきい値未満）。デモ時の照明下でテンプレートを再取得するか、照明を改善・均一化してください。 |
| 自動起動で「実行中」と表示されるが、再起動後に何も起こらない | **PID 再利用の落とし穴**：古い pidfile の PID が再起動後に別のプロセスに割り当てられ、単純な `kill -0` チェックが誤って成功することがあります。pidfile を信頼する前に、`/proc/<pid>/cmdline` に実際にスクリプト名が含まれていることを確認してください。古い pidfile を削除して再起動します。 |
| 再起動後、ほかはすべて動作するのに MIPI ディスプレイが黒いまま | ディスプレイランチャーでも同じ PID 再利用の落とし穴が発生しています。パネル、バックライト、DRM は正常ですが、古い pidfile によって実行中と「証明」されたため、UI プロセスが起動されていません。ランチャーに cmdline の検証を追加し、古い pidfile を削除して UI サービスを再起動してください。 |
## よくある質問

**Q: サーボが小刻みに震えたり、左右に動き続けたりします。ファームウェアが壊れているのでしょうか？**

A: ほとんどの場合、違います。これは**共通グラウンドが接続されていない**症状です。サーボの電源、XIAO、reCamera Pro の GND を共通にする必要があります（電源(−) ↔ XIAO GND ↔ J7 ピン 9）。ソフトウェアを変更する前に配線を修正してください。

**Q: ボードはコマンドを送信していますが、XIAO がまったく応答しません（受信 = 0）。まず何を確認すればよいですか？**

A: XIAO に**電源が供給されている**ことを確認してください。J7 には 3.3 V/5 V ピンがないため、信号線からボードに電源を供給することはできません。XIAO に別途 USB-C 電源を接続し、リセットボタンを押して、起動時に `AOI-TEST-FW v0.3 … READY` が表示されることを確認してください。

**Q: esptool でファームウェアを手動で書き込んだところ、XIAO が動作しなくなったようです。故障させてしまったのでしょうか？**

A: おそらく、書き込みオフセットまたはフラッシュパラメータが間違っています。ESP32-C5 のブートローダーのオフセットは **`0x2000`** であり（従来の ESP32 のような `0x0`/`0x1000` ではありません）、`--flash_mode dio --flash_freq 80m --flash_size 8MB` を使用します。ESP32-S3 のチュートリアルからコピーした手順は適用できません。正しい組み合わせを使用する付属の `flash.sh` で再書き込みしてください。

**Q: LED リングが合格/不合格ではなく、オレンジ色に点灯します。**

A: オレンジ色は、制御プログラムが**検出データを受信していない**ことを意味します。ボードの Web UI で App Center を開き、`aoi-pcb-detect` が実行中であることを確認してから、`/userdata/local/apps/aoi-pcb-detect/logs/app.log` に `frame#` の行があるか確認してください。

**Q: ステーション 2 に正常なボードを置いても、デモではステーション 1 が常に合格、ステーション 2～4 が常に不合格になります。照合が壊れているのでしょうか？**

A: いいえ。これは**判定が固定された展示モード**です。`ST1_FORCE_PASS` / `ST234_FORCE_FAIL`（`aoi_conductor.py` の冒頭付近）によって LED の判定結果が固定されますが、欠落部品の注釈は常にリアルタイムで計算されます。テンプレートに基づく実際の判定を行うには、両方のフラグを `False` に設定し、制御プログラムを再起動してください。[制御プログラムとタイミング](#制御プログラムとタイミング-M8b)を参照してください。

**Q: 付属の 34 クラス検出モデルの代わりに、独自に学習させたモデルを使用できますか？**

A: はい。リポジトリの `model-conversion/` ディレクトリには、エクスポート/変換スクリプトと詳細なレポート（rknn-toolkit2、`target_platform="rv1126b"`、FP16）が含まれています。独自のデータセットで再学習し、変換してから、アプリバンドルを再パッケージ化してください。

**Q: `APPMGR_REQUIRE_SIGNATURE=0` を有効にしたままにしても安全ですか？**

A: いいえ。これはアプリの署名検証を無効にするもので、**開発用/デモ用デバイス専用**です。元に戻すには、`/etc/profile.d/RkEnv.sh` から `export APPMGR_REQUIRE_SIGNATURE=0` の行を削除し（`.bak` バックアップが自動的に作成されます）、再起動してください。

**Q: サンプリング時間を短くしましたが、各ステーションで依然として約 35 秒かかります。なぜですか？**

A: これは**WebSocket のクローズハンドシェイクの落とし穴**です。キットの WebSocket サーバーは RFC 6455 のクローズハンドシェイクに応答しないため、`websockets` の正常なクローズ処理は 30 秒のタイムアウトまで待機します。そのため、「5 秒」のサンプリング時間でも実際には約 35 秒かかります。付属の制御プログラムでは、`close_timeout=0.5` を指定して接続し、サンプリング直後に `ws.transport.abort()` を呼び出すことでこれを解決しています（正常なクローズ手順を踏まない切断ですが、サーバーは通常の切断として扱うことが多数の再接続で確認されています）。サンプリングコードを変更する場合は、この修正の両方を維持してください。そうしないと、各ステーションの処理時間が気付かないうちに 30 秒長くなります。

**Q: 欠落部品の数がラウンドごとに変わります。検出が壊れているのでしょうか？**

A: 必ずしもそうではありません。M8b の高速プロファイルでは、ターンテーブルが完全に静止する前に 5 秒のサンプリングが始まるため、平行移動量の推定値と報告される欠落ボックスの数が変動します（例えば、ラウンドによって 13～15 個または 18～21 個）。デモの判定結果は固定されているため、影響を受けません。数を安定させるには `SAMPLE_S` と `SETTLE_S` を増やしてください。展示デモでは、この変動は許容されるトレードオフです。

**Q: 実際の判定モード（固定判定なし）で、正常な基準ボードがいくつかの部品を「欠落」と判定され、不合格になります。**

A: これは検出感度の変動であり、テンプレートやしきい値の不具合ではありません。周囲の照明が変わると、検出しにくい一部の部品のスコアが信頼度のしきい値を下回ります（しきい値を非常に低くしても検出されない場合があります）。ステーション 1 で記録された欠落は、共通モードフィルターによってステーション 2～4 では除外されます。実用的な対策として、照明を均一化または改善し、デモと同じ照明条件で基準テンプレートを再取得し、PCB をスロット内で平らに中央に配置してください。

**Q: 再起動後、MIPI ディスプレイ（または別のボード側サービス）が真っ暗なままですが、パネル、バックライト、DRM のテストはすべて正常です。**

A: これは busybox システムでよくある**PID 再利用の落とし穴**です。`kill -0` で PID ファイルだけを確認するランチャーは、再起動後に別のプロセス（参照事例ではカメラデーモン）が古い PID を引き継ぐと誤認することがあります。その結果、ランチャーは UI が「すでに実行中」だと判断し、起動をスキップします。対処法：`/proc/<pid>/cmdline` に想定されるプログラム名が実際に含まれていることを確認し、古い PID ファイルを削除して再起動してください。この確認を行わずに、`stop` スクリプトが PID ファイルだけを基にプロセスを終了しないようにしてください。参照ビルドでは、このミスによって別のプロセスが終了され、復旧に完全な再起動が必要になったことがあります。

### まだ解決しない場合は、ログをエクスポートしてテクニカルサポートにお問い合わせください

上記のよくある質問とトラブルシューティングで問題が解決しない場合は、デモのログを収集して Seeed のテクニカルサポートに送信してください。これがサポートを受ける最も迅速な方法です。

1. SSH でボードに接続できる PC から、次を実行します（一括でコピー＆ペースト）：

```bash
ssh root@<BOARD_IP> '
  mkdir -p /tmp/aoi-logs
  cp /userdata/local/apps/aoi-pcb-detect/logs/app.log \
     /userdata/aoi-conductor.log \
     /userdata/aoi-conductor-boot.log \
     /userdata/aoi_cal_server.log \
     /userdata/aoi-autostart.log \
     /userdata/aoi-cal.json /userdata/aoi-rules.json \
     /userdata/aoi-template.json /userdata/aoi-missing.json \
     /tmp/aoi-logs/ 2>/dev/null
  dmesg > /tmp/aoi-logs/dmesg.log
  cd /tmp && tar czf aoi-logs.tar.gz aoi-logs/'
scp root@<BOARD_IP>:/tmp/aoi-logs.tar.gz .
```

2. ダウンロードした `aoi-logs.tar.gz` を、以下の情報とともに **techsupport@seeed.io** にメールで送信してください：
   - 問題の説明（実施した操作、発生した事象、期待していた結果）；
   - ハードウェアの一覧（reCamera Pro のファームウェアバージョン — Web UI の System ページに表示 —、XIAO のモデル、サーボ/LED リングの種類）；
   - このチュートリアルで問題が発生する手順。

アーカイブには、検出アプリのログ、制御プログラムのログ、キャリブレーションサーバーのログ、自動起動ログ、カーネルメッセージ（`dmesg`）、およびキャリブレーション/ルール/テンプレート/欠落リストの JSON ファイルが含まれています。これらは、サポートが問題を特定するために必要なすべての情報です。

## リソース

- 完全なソース、スクリプト、ドキュメント：**[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**
- 配線表と写真：[`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md) · 部品表：[`docs/bom.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/bom.md) · ターンテーブルディスクの STL と印刷に関する注意事項：[`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware)
- ボードスクリプトガイド：[`board-scripts/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/README.md) · ファームウェアガイド：[`xiao-firmware/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/xiao-firmware/README.md)
- 関連 Wiki ページ：[HTTP または UART で検出結果を送信する](/ja/recamera_pro_http_uart/) · [RKNN モデルをアップロードして設定する](/ja/recamera_pro_rknn_upload/) · [ターミナル、SSH、デバッグ UART](/ja/recamera_pro_terminal/)
- モデルのソース：[lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) v.5 · パイプラインの参考：[MukeshSankhla/Edge-Ai-Vision-Inspection](https://github.com/MukeshSankhla/Edge-Ai-Vision-Inspection)

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
