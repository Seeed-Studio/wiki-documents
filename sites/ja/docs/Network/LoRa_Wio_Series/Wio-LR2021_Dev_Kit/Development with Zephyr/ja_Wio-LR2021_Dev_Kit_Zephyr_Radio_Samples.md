---
description: Zephyr で構築された Wio-LR2021 Dev Kit の LR2021 無線機向け移植テスト、FLRC リンク、LoRaWAN アップリンクのサンプル。
title: Wio-LR2021 Dev Kit の無線サンプル
keywords:
  - Wio-LR2021
  - Zephyr
  - LR2021
  - FLRC
  - LoRaWAN
  - LoRa Basics Modem
  - Semtech
  - RSSI
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_radio_samples
sku: 100038329
type: project
sidebar_position: 3
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/ja/wio_lr2021_dev_kit_zephyr_radio_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Wio-LR2021 Dev Kit の Zephyr 無線サンプル

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## はじめに

これらのサンプルは無線機を対象とし、同じスタックを順に上位へ進みます：

- **RF セルフテスト**は、Semtech の移植レイヤーを介して LR2021 と通信し、SPI、割り込みライン、タイマー、送受信経路をテストします。
- **FLRC リンクテスト**は、2 枚のボード間の実際のリンクを測定します。
- **LoRaWAN アップリンク**は、同じドライバー上で LoRa Basics Modem を実行し、ネットワークサーバーに接続します。

:::caution
テストを実行する前に、サブ GHz アンテナを `SUB-1G` コネクターにねじ込んでください。ポートが開放された状態で送信すると、LR2021 のパワーアンプが破損するおそれがあります。
:::

## 1. Wio-LR2021 RF セルフテスト

このアプリケーションは、Semtech の `usp_zephyr` モジュールに含まれる移植テストをこのボード向けに調整したものです。14 件のテストを実行し、それぞれの判定結果を出力します。その大半は、HAL の時間基準、無線機の割り込み、両方のタイマー、乱数生成器、受信および送信の設定タイミングなど、LoRa Basics Modem に必要な連携部分を確認します。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf -- -DBOARD_ROOT=../
west flash -d build_rf
```

:::note
無線機の移植テストは独自のレポート用マクロを通じて行をそのまま出力するため、抜粋には Zephyr のプレフィックスがありません。以下の FLRC と LoRaWAN の抜粋でも、メッセージ本文を読みやすくするためにプレフィックスを省略しています。
:::

```bash title="Serial Output"
[PASS] SPI / LR2021 version
[PASS] Radio IRQ (DIO8)
[PASS] RF TX
[PASS] RF RX noise floor
[SKIP] RF link
[PASS] HAL time base
...
================ TEST SUMMARY ================
  14 checks, 0 failed, 1 skipped
```

デフォルト設定はボード 1 枚のため、`RF link` はスキップされます。リンクを測定するには、一方のボードを送信機、もう一方を受信機としてビルドします。サンプルには `rx.conf` が含まれていないため、`prj.conf` の隣に作成してください：

```text
CONFIG_RF_TEST_LINK_ROLE_NONE=n
CONFIG_RF_TEST_LINK_ROLE_RX=y
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash -d build_rf_rx
```

まず受信機に書き込んで実行したままにし、次に送信機に書き込みます。両方のボードで、同じオーバーレイファイル内の `rf-test-freq-hz`、`rf-test-sync-word`、`rf-test-payload-len`、`rf-test-link-count` を同じ値にする必要があります。

すべてのテストは同じ無線機のセットアップから始まります。この順序には意味があるため、一度確認しておくとよいでしょう：

```c title="src/main.c"
/* reset_init_radio(), then ... (return checks elided) */
smtc_modem_hal_irq_config_radio_irq( callback, NULL );   /* DIO8 (GPIO45) -> GPIO interrupt */
smtc_modem_hal_start_radio_tcxo( );                      /* 32 MHz TCXO, tick based */
smtc_modem_hal_set_ant_switch( tx );                     /* TX or RX path */

ralf_setup_lora( &modem_radio, params );                 /* RAL front end */
ral_set_standby( &( modem_radio.ral ), RAL_STANDBY_CFG_RC );
ral_set_dio_irq_params( &( modem_radio.ral ), irq_mask );
ral_clear_irq_status( &( modem_radio.ral ), RAL_IRQ_ALL );
```

送信テストでは、推測した時間だけ待機する代わりに、ペイロードを無線機に渡して割り込みを待ちます：

```c title="src/main.c"
if( rf_setup( &rf_link_param, RAL_IRQ_TX_DONE, true, radio_tx_irq_callback ) == false )
{
	return TEST_RESULT_FAIL;
}

ral_set_pkt_payload( &( modem_radio.ral ), payload, sizeof( payload ) );
ral_set_tx( &( modem_radio.ral ) );

bool irq_seen = wait_radio_irq( RF_TEST_TX_TIMEOUT_MS );

if( irq_seen == false )
{
	rf_test_tx_report_diag( "Timeout: TX_DONE irq not received", elapsed_ms );
	return TEST_RESULT_FAIL;
}
```

テストパラメーターはアプリケーションのオーバーレイにあるため、C コードを変更せずに変更できます：

| プロパティ | デフォルト | 意味 |
| --- | --- | --- |
| `rf-test-freq-hz` | 868300000 | 搬送波、868.3 MHz |
| `rf-test-tx-power-dbm` | 14 | 出力電力 |
| `rf-test-payload-len` | 50 | パケットあたりのバイト数 |
| `rf-test-link-count` | 20 | リンクテストのパケット数 |
| `rf-test-sync-word` | 0x12 | LoRa 同期ワード、両端で一致させる必要があります |

:::note
移植テストは LR2021 ファームウェア `0x01`/`0x18` を想定しています。異なるバージョンはボードの故障ではなく、最初のテストの失敗として報告されます。他のデバッグを行う前に、トランシーバーのファームウェアを更新するか、定数を調整してください。
:::

## 2. FLRC リンクテスト

FLRC は Wio-LR2021 の高速モードで、CRC とペイロードのビット単位の比較を使用します。2 枚のボードで同じアプリケーションを実行し、一方を送信機、もう一方を受信機とします。受信機はパケットエラー率、ビットエラー率、RSSI、スループットを報告します。

両方のイメージを同じソースからビルドします。役割は別のアプリケーションではなく、Kconfig で選択します：

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_flrc_test

# transmitter (default role)
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_tx -- -DBOARD_ROOT=../
west flash build_flrc_tx

# receiver, the role comes from the shipped rx.conf
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash build_flrc_rx
```

一方のボードに送信機を書き込み、もう一方に受信機を書き込みます。送信機は 100 パケットを 200 ms 間隔で連続送信し、2 秒間停止してから次の送信を開始します：

```bash title="Serial Output"
LR2021 firmware: major=0x01 minor=0x18
FLRC TX configuration:
  frequency : 866500000 Hz
  bitrate   : 2600000 bps, BW 2666000 Hz, CR 3/4, BT 0.5
TX seq=0/99 len=255 start=613 ms end=614 ms
TX series 1 done: sent=100, payload=255 B, span=20087 ms, payload rate=10155 bps
```

受信機は各パケットをログに記録し、チェックに失敗した場合はペイロードの先頭バイトをダンプし、一連の送信ごとに 1 行の要約を出力します：

```bash title="Serial Output"
RX seq=0/99 len=255 rssi=-32 dBm
RX series 1 done: ok=100/100 lost=0 crc_err=0 PER=0.00% bit_err=0/204000 bits BER=0 ppm rssi_avg=-32.0 dBm payload_rate=10155 bps
```

<br />

| プロパティ | デフォルト | 意味 |
| --- | --- | --- |
| `flrc-test-freq-hz` | 866500000 | 搬送波、866.5 MHz |
| `flrc-test-tx-power-dbm` | 14 | 出力電力 |
| `flrc-test-payload-len` | 255 | パケットあたりのバイト数 |
| `flrc-test-packet-count` | 100 | 一連の送信あたりのパケット数 |
| `flrc-test-sync-word` | `0x90 0x56 0x34 0x12` | 4 バイトの同期ワード、両端で一致させる必要があります |

<br />

:::caution
アプリケーションのオーバーレイは、長い RX FIFO 読み取り中のデータ破損を防ぐため、Wio-LR2021 の SPI クロックを 16 MHz から `8 MHz` に下げます。
:::

**ビットエラー率の測定**には、BER 設定ファイルを使用して両端をビルドします。この設定では **CRC** が無効になっているため、破損したペイロードも受信済みとしてカウントされ、そのビットが期待されるパターンと比較されます：

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_flrc_test

# transmitter
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_tx_ber -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=ber_tx.conf
west flash build_flrc_tx_ber

# receiver, stops after three series
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_rx_ber -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=ber_rx.conf
west flash build_flrc_rx_ber
```

<br />

:::caution
リンクの両端で同じ CRC モードを使用する必要があります。`ber_*.conf` と通常の設定を混在させると、有効なパケットが一切報告されないリンクになります。
:::

## 3. LoRaWAN アップリンク

LoRaWAN アップリンクサンプルは、同じドライバー上で LoRa Basics Modem を動作させます。OTAA を介してネットワークサーバーに接続し、`port 101` で **3 回のアップリンク**を 5 秒間隔で送信した後、**60 秒のアラーム**を使用して同じポートで定期的にアップリンクを送信し続けます。**USER** を押すと、`port 102` でアップリンクカウンターが送信されます。

認証情報をローカルオーバーレイに入力します。コミット済みの `boards/user_keys.overlay` はゼロのみを含むテンプレートであり、`CMakeLists.txt` は `boards/user_keys.overlay.local` が存在する場合、そちらを優先します：

```c title="boards/user_keys.overlay.local"
/ {
	zephyr,user {
		user-lorawan-device-eui  = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-join-eui    = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-gen_app-key = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
					    0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-app-key     = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
					    0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-region      = "US_915";
	};
};
```

ネットワークサーバーに登録されたデバイスの値を入力します。これらはサーバーに表示される順序のバイト配列です。`user-lorawan-region` は `SMTC_MODEM_REGION_` プレフィックスを除いたリージョン名で、サーバーと一致する必要があります。

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_lorawan_uplink
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_lorawan -- -DBOARD_ROOT=../
west flash -d build_lorawan
```

**LNS に接続する：**

<details>
<summary>シリアル出力：デバイスの OTAA</summary>

```bash
[00:00:46.472,000] <inf> lorawan: DevEUI
                                  70 b3 d5 7e d0 07 8a a7                          |p..~....         
[00:00:46.472,000] <inf> lorawan: JoinEUI
                                  00 00 00 00 00 00 00 00                          |........         
[00:00:46.472,000] <inf> lorawan: DevNonce 0x1b, stack_id 0
[00:00:46.473,000] <inf> lorawan: 

[00:00:46.473,000] <inf> lorawan:   *************************************
[00:00:46.473,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:00:46.473,000] <inf> lorawan:   *************************************
[00:00:46.473,000] <inf> lorawan:   Tx  LoRa at 49468 ms: freq:904700000, SF10, BW125, len 23 bytes 22 dBm, fcnt_up 1, toa = 371
[00:00:49.847,000] <inf> lorawan: 

[00:00:49.848,000] <inf> lorawan:   *************************************
[00:00:49.848,000] <inf> lorawan:   *  TX DONE
[00:00:49.848,000] <inf> lorawan:   *************************************
[00:00:49.909,000] <inf> lorawan: 

[00:00:49.909,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:00:49.909,000] <inf> lorawan:   RX1 LoRa at 54842 ms: freq:925700000, SF10, BW500, sync word = 0x34
[00:00:49.909,000] <inf> lorawan:   Timer will expire in 4934 ms
[00:00:54.963,000] <inf> lorawan: 

[00:00:54.963,000] <inf> lorawan:   *************************************
[00:00:54.963,000] <inf> lorawan:   * Receive a Valid downlink Rx1 for stack_id = 0, rssi: -37 dBm, snr: 10 dB
[00:00:54.963,000] <inf> lorawan:   *************************************
[00:00:54.963,000] <inf> lorawan:  update join procedure
[00:00:54.963,000] <inf> lorawan:  DevAddr= 260c2416
[00:00:54.963,000] <inf> lorawan:  MacRx1DataRateOffset= 0
[00:00:54.963,000] <inf> lorawan:  MacRx2DataRate= 8
[00:00:54.963,000] <inf> lorawan:  MacRx1Delay= 5
[00:00:55.023,000] <inf> usp: Event received: JOINED
[00:00:55.023,000] <inf> usp: OTAA join completed in 54 s
[00:00:55.023,000] <inf> usp: [PASS] OTAA join
```

</details>

**アップリンクの検証：**

デバイスが LNS への参加に成功すると、アップリンク接続を検証するために**3回**連続でアップリンクを送信します：

<details>
<summary>シリアル出力：アップリンクの検証</summary>

```bash
[00:02:29.828,000] <inf> usp: Event received: TXDONE (SENT)
[00:02:29.829,000] <inf> usp: Uplink 3/3 sent
[00:02:29.829,000] <inf> usp: [PASS] Uplink
[00:02:29.829,000] <inf> usp: ================ TEST SUMMARY ================
[00:02:29.829,000] <inf> usp:   Modem initialization : PASS
[00:02:29.829,000] <inf> usp:   Credentials          : PASS
[00:02:29.829,000] <inf> usp:   OTAA join            : PASS
[00:02:29.829,000] <inf> usp:   Uplink               : PASS
[00:02:29.829,000] <inf> usp: ----------------------------------------------
[00:02:29.829,000] <inf> usp:   4 checks, 0 failed, 0 skipped
[00:02:29.829,000] <inf> usp: ==============================================
[00:02:29.829,000] <inf> usp: LoRaWAN join/uplink test PASSED
[00:03:29.829,000] <inf> usp: Event received: ALARM
[00:03:29.829,000] <inf> lorawan: add send task
[00:03:29.829,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
```

</details>

**定期アップリンク：**

その後、デバイスは `FPort 101` で `01` から増加するカウンターを使用して、1分ごとにデータをアップロードします。以下のように、コンソールでデータをリアルタイムに監視できます：

<details>
<summary>シリアル出力：定期アップリンク</summary>

```bash
[00:03:29.829,000] <inf> lorawan: add send task
[00:03:29.829,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
[00:03:29.829,000] <inf> lorawan: 

[00:03:29.829,000] <inf> lorawan:   *************************************
[00:03:29.829,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:03:29.829,000] <inf> lorawan:   *************************************
[00:03:29.830,000] <inf> lorawan:   Tx  LoRa at 210646 ms: freq:904900000, SF7, BW125, len 17 bytes -6 dBm, fcnt_up 12, toa = 52
[00:03:30.706,000] <inf> lorawan: 

[00:03:30.706,000] <inf> lorawan:   *************************************
[00:03:30.706,000] <inf> lorawan:   *  TX DONE
[00:03:30.706,000] <inf> lorawan:   *************************************
[00:03:30.706,000] <inf> lorawan: 

[00:03:30.706,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:03:30.706,000] <inf> lorawan:   RX1 LoRa at 215692 ms: freq:926300000, SF7, BW500, sync word = 0x34
[00:03:30.706,000] <inf> lorawan:   Timer will expire in 4986 ms
[00:03:35.717,000] <inf> lorawan: 

[00:03:35.717,000] <inf> lorawan:   *************************************
[00:03:35.717,000] <inf> lorawan:   * RX1 Timeout for stack_id = 0
[00:03:35.717,000] <inf> lorawan:   *************************************
[00:03:35.717,000] <inf> lorawan: 

[00:03:35.718,000] <inf> lorawan:   Open Rx2 for Hook Id = 4
[00:03:35.718,000] <inf> lorawan:   RX2 LoRa at 216705 ms: freq:923300000, SF12, BW500, sync word = 0x34
[00:03:35.718,000] <inf> lorawan:   Timer will expire in 988 ms
[00:03:36.765,000] <inf> lorawan: 

[00:03:36.765,000] <inf> lorawan:   *************************************
[00:03:36.765,000] <inf> lorawan:   * RX2 Timeout for stack_id = 0
[00:03:36.765,000] <inf> lorawan:   *************************************
[00:03:36.766,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_periodical_uplink.png" style={{width:1000, height:'auto'}}/></div>

<br />

**ボタン操作によるアップリンク：**

<details>
<summary>シリアル出力：ボタン操作によるアップリンク</summary>

```bash
[00:34:53.643,000] <inf> usp: Button pushed
[00:34:57.973,000] <inf> lorawan: 

[00:34:57.973,000] <inf> lorawan:   *************************************
[00:34:57.973,000] <inf> lorawan:   *  TX DONE
[00:34:57.973,000] <inf> lorawan:   *************************************
[00:34:57.973,000] <inf> lorawan: 

[00:34:57.973,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:34:57.973,000] <inf> lorawan:   RX1 LoRa at 2102958 ms: freq:923300000, SF7, BW500, sync word = 0x34
[00:34:57.973,000] <inf> lorawan:   Timer will expire in 4985 ms
[00:35:02.983,000] <inf> lorawan: 

[00:35:02.983,000] <inf> lorawan:   *************************************
[00:35:02.983,000] <inf> lorawan:   * RX1 Timeout for stack_id = 0
[00:35:02.983,000] <inf> lorawan:   *************************************
[00:35:02.983,000] <inf> lorawan: 

[00:35:02.983,000] <inf> lorawan:   Open Rx2 for Hook Id = 4
[00:35:02.983,000] <inf> lorawan:   RX2 LoRa at 2103970 ms: freq:923300000, SF12, BW500, sync word = 0x34
[00:35:02.983,000] <inf> lorawan:   Timer will expire in 987 ms
[00:35:04.030,000] <inf> lorawan: 

[00:35:04.030,000] <inf> lorawan:   *************************************
[00:35:04.030,000] <inf> lorawan:   * RX2 Timeout for stack_id = 0
[00:35:04.030,000] <inf> lorawan:   *************************************
[00:35:04.030,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_button_trigger_uplink.png" style={{width:1000, height:'auto'}}/></div>

<br />

**スケジュールされたダウンリンク：** 

TTN の `Messaging` オプションでダウンリンクパケットをスケジュールします。フレームポート（`FPort 1`）とデータ内容（`AA BB CC DD`）を指定し、**Schedule downlink** をクリックします。ペイロードがキューで待機していることを確認できます。次のアップリンクが届くと、ネットワークサーバーからダウンリンクパケットが送信され、デバイスが受信します。

<details>
<summary>出力：スケジュールされたダウンリンク</summary>

```bash
[00:45:29.842,000] <inf> lorawan: add send task
[00:45:29.843,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
[00:45:29.843,000] <inf> lorawan: 

[00:45:29.843,000] <inf> lorawan:   *************************************
[00:45:29.843,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:45:29.843,000] <inf> lorawan:   *************************************
[00:45:29.843,000] <inf> lorawan:   Tx  LoRa at 2734120 ms: freq:904300000, SF7, BW125, len 17 bytes -6 dBm, fcnt_up 55, toa = 52
[00:45:34.180,000] <inf> lorawan: 

[00:45:34.180,000] <inf> lorawan:   *************************************
[00:45:34.180,000] <inf> lorawan:   *  TX DONE
[00:45:34.180,000] <inf> lorawan:   *************************************
[00:45:34.181,000] <inf> lorawan: 

[00:45:34.181,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:45:34.181,000] <inf> lorawan:   RX1 LoRa at 2739166 ms: freq:924500000, SF7, BW500, sync word = 0x34
[00:45:34.181,000] <inf> lorawan:   Timer will expire in 4986 ms
[00:45:39.193,000] <inf> lorawan: 

[00:45:39.193,000] <inf> lorawan:   *************************************
[00:45:39.193,000] <inf> lorawan:   * Receive a Valid downlink Rx1 for stack_id = 0, rssi: -31 dBm, snr: 11 dB
[00:45:39.193,000] <inf> lorawan:   *************************************
[00:45:39.193,000] <inf> usp: Event received: DOWNDATA
[00:45:39.193,000] <inf> usp: Data received on port 1
[00:45:39.193,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_schedule_downlink.png" style={{width:1000, height:'auto'}}/></div>

<br />

認証情報のガードは意図的に設けられています。テンプレートのオーバーレイではすべてのバイトがゼロのため、ローカルファイルを省略したビルドでは、サーバーへの参加試行を無駄に繰り返す代わりに `Placeholder credentials, the OTAA join is skipped` とログに記録します。

:::caution
実際のキーをリポジトリに含めないでください。`boards/user_keys.overlay.local` は意図的に Git の追跡対象から除外されています。サンプルを自分のプロジェクトにコピーする場合は、除外ルールもコピーしてください。
:::

## トラブルシューティング

**Q1：「SPI / LR2021 バージョン」で RF セルフテストが失敗する**

最初のテストでは、SPI 経由でチップのバージョンを読み取り、`0x01`/`0x18` と比較します。一致しない場合、通常は配線不良ではなく、トランシーバーのファームウェアが古いことを意味します。バスが `0x00` または `0xFF` のみを返す場合は配線不良です。アンテナがボードをショートさせていないことを確認し、モジュールを取り付け直してください。

**Q2：「RF 送信」が「送信完了」割り込みなしでタイムアウトする**

無線モジュールは SPI トランザクションを完了しましたが、DIO8 をアサートしませんでした。割り込みラインがシールドによって Low に保持されていないこと、および TCXO が起動していることを確認してください。安定した基準信号がなければ、無線モジュールは送信状態に入りません。モジュールによっては、アンテナが接続されていない場合にも保護回路が作動することがあります。

**Q3：RSSI のノイズフロアが高すぎる**

`-110 dBm` ではなく `-30 dBm` 前後の値が表示される場合、受信機が近くの送信機からの信号を受信しています。多くの場合、リンクテストのもう一方のボードが原因です。ノイズフロアを評価する前に、もう一方のボードの電源を切るか、数メートル離してください。

**Q4：FLRC 受信機がパケットをまったく報告しない**

ほとんどの場合、原因は次の3つのいずれかです。役割が入れ替わっている（送信機が2台ある）、2台のボードで `flrc-test-sync-word` または CRC モードが一致していない、あるいは1つのリンクで BER 用と通常用のイメージが混在しています。両端を同じ設定で再ビルドし、先に受信機へ書き込んでください。

**Q5：LoRaWAN への参加が `JOINFAIL` を繰り返して失敗する**

リージョンがサーバーと一致していること、`DevEUI`、`JoinEUI`、`Appkey` がバイト順を変更せずにコピーされていること、およびゲートウェイが実際に転送していることを確認してください。デバイスが通信範囲外にある場合も同じように失敗するため、ファームウェアを変更する前にゲートウェイのログを確認してください。参加には数回の試行が必要な場合があり、サンプルは失敗を報告するまで最大 `CONFIG_LORAWAN_TEST_JOIN_TIMEOUT_S`（デフォルトでは180秒）待機します。

## リソース

- 🔗 [Wio-LR2021 Dev Kit 用 Zephyr ワークスペース](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 📄 [Wio-LR2021 Dev Kit メインボード回路図](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Wio-LR2021 Dev Kit Media HAT 回路図](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [ハードウェアコンポーネントのドキュメント](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)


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
