---
description: このガイドでは、デバイスのハードウェアリソースとインターフェースを紹介します。
title: reCamera Pro ハードウェア仕様
keywords:
  - reCamera
  - reCamera Pro
  - エッジ AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_hardware_specifications
sku: 10003420
sidebar_position: 1
sidebar_label: 'ハードウェア仕様とピン配置'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-06-01'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/recamera_pro_hardware_specifications/
---

# ハードウェア仕様
| 項目 | 仕様 |
| --- | --- |
| プロセッサ | RV1126B |
| CPU | 1.2GHz クアッドコア Cortex-A53 |
| NPU | 3 TOPS、INT8/INT16 混合演算に対応 |
| メモリ | LPDDR4 2GB / 4GB |
| ストレージ | 16GB eMMC、SD カードスロット（最大 512GB） |
| カメラ | SC850SL（4K@30FPS） |
| IMU | 6軸 IMU（ICM-42670-P）センサー（3軸加速度センサー + 3軸ジャイロセンサー） |
| 音声出力 | 定格出力 1W の 8Ω スピーカー |
| 音声入力 | エレクトレットマイク ×2 |
| 電源 | 7.4V リチウム電池の充放電管理、DC 入力（12V～24V、5525 バレルコネクタ）、PoE 給電に対応 |
| ネットワークと無線接続 | Wi-Fi 5.2、Bluetooth 5.2、1000Mbps イーサネット |
| インターフェース | フル機能 Type-C（OTG）、デバッグ UART、CAN ×2、22ピン MIPI DSI、GPIO ×2 |
| 動作温度 | -20°C ～ 50°C |

# ハードウェアインターフェース図

## 背面図
![ハードウェアインターフェース図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![拡張コネクタ](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Expansion_CON.jpg)
![デバッグ UART](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Debug_Uart.jpg)

## 側面図
![側面図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Side.png)


## 正面図
![正面図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Front_cover.png)

## 質問と回答

### Q1: reCamera Pro の動作温度範囲はどのくらいですか？

reCamera Pro の定格動作温度は **-20°C～50°C** です。この範囲内であれば、暖房のない屋内、屋外の保護筐体内、およびほとんどの産業環境に設置できます。屋外で使用する場合は、デバイスを耐候性のある筐体に設置し、直射日光によって筐体が定格温度を超えて加熱されないようにしてください。また、急激な温度変化による結露も避けてください。

### Q2: 問題が発生した場合、ログをエクスポートするにはどうすればよいですか？

推奨される方法は Web UI を使用することです。**Terminal → System Log** を開き、問題の発生直後にログファイルをダウンロードしてください。詳しい手順は[サポート用ログの収集](/ja/recamera_pro_qa/#サポート用ログの収集)を参照してください。

SSH を使用する場合は、`<device-ip>` をデバイスの IP アドレスに置き換えてください。

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your host
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

ログのアーカイブ、問題の簡単な説明（実行した操作 / 発生した事象 / 期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** にメールで送信してください。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>