---
description: 基于 Zephyr 构建的 Wio-LR2021 Dev Kit LR2021 无线电移植测试、FLRC 链路和 LoRaWAN 上行示例。
title: Wio-LR2021 Dev Kit 无线电示例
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
url: https://wiki.seeedstudio.com/cn/wio_lr2021_dev_kit_zephyr_radio_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Wio-LR2021 Dev Kit 上的 Zephyr 无线电示例

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## 简介

这些示例涵盖无线电功能，并按顺序逐层使用同一协议栈：

- **射频自检**通过 Semtech 移植层与 LR2021 通信，测试 SPI、中断线、定时器以及发送和接收路径。
- **FLRC 链路测试**测量两块开发板之间的实际链路。
- **LoRaWAN 上行**在同一驱动程序之上运行 LoRa Basics Modem，并加入网络服务器。

:::caution
运行测试前，请将亚 GHz 天线拧到 `SUB-1G` 接口上。向未连接天线的端口发射信号可能会损坏 LR2021 的功率放大器。
:::

## 1. Wio-LR2021 射频自检

此应用是 Semtech 的 `usp_zephyr` 模块中针对本开发板适配的移植测试。它运行十四个测试用例，并分别输出结果。其中大多数用例检查 LoRa Basics Modem 所需的底层接口：HAL 时基、无线电中断、两个定时器、随机数生成器以及接收和发送配置时序。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf -- -DBOARD_ROOT=../
west flash -d build_rf
```

:::note
无线电移植测试通过自身的报告宏直接输出文本行，因此其输出摘录没有 Zephyr 前缀。下方的 FLRC 和 LoRaWAN 输出摘录也省略了前缀，以便于阅读消息内容。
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

由于默认配置使用单块开发板，因此会跳过 `RF link`。要测量链路，请将一块开发板构建为发送端，另一块构建为接收端。由于示例未提供 `rx.conf`，请在 `prj.conf` 旁边创建该文件：

```text
CONFIG_RF_TEST_LINK_ROLE_NONE=n
CONFIG_RF_TEST_LINK_ROLE_RX=y
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash -d build_rf_rx
```

先烧录接收端并保持其运行，然后烧录发送端。两块开发板必须在同一个覆盖文件中使用相同的 `rf-test-freq-hz`、`rf-test-sync-word`、`rf-test-payload-len` 和 `rf-test-link-count`。

每个测试用例都从相同的无线电设置开始，值得阅读一次，因为其顺序并非随意安排：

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

发送测试用例随后将有效载荷交给无线电并等待中断，而不是按估计的时长休眠：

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

测试参数位于应用覆盖文件中，因此无需修改 C 代码即可更改：

| 属性 | 默认值 | 含义 |
| --- | --- | --- |
| `rf-test-freq-hz` | 868300000 | 载波频率，868.3 MHz |
| `rf-test-tx-power-dbm` | 14 | 输出功率 |
| `rf-test-payload-len` | 50 | 每个数据包的字节数 |
| `rf-test-link-count` | 20 | 链路测试用例中的数据包数量 |
| `rf-test-sync-word` | 0x12 | LoRa 同步字，两端必须一致 |

:::note
移植测试要求 LR2021 固件版本为 `0x01`/`0x18`。如果版本不同，第一个测试用例会报告失败，但这并不表示开发板损坏：在排查其他问题之前，请更新收发器固件或调整常量。
:::

## 2. FLRC 链路测试

FLRC 是 Wio-LR2021 的高速模式，支持 CRC 和逐位有效载荷比较。两块开发板运行同一个应用，一块作为发送端，另一块作为接收端，接收端会报告误包率、误码率、RSSI 和吞吐量。

从同一源代码构建两个镜像；角色通过 Kconfig 选择，而不是使用单独的应用：

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_flrc_test

# transmitter (default role)
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_tx -- -DBOARD_ROOT=../
west flash build_flrc_tx

# receiver, the role comes from the shipped rx.conf
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash build_flrc_rx
```

在一块开发板上烧录发送端，在另一块上烧录接收端。发送端每组发送 100 个数据包，间隔为 200 毫秒，然后暂停两秒再发送下一组：

```bash title="Serial Output"
LR2021 firmware: major=0x01 minor=0x18
FLRC TX configuration:
  frequency : 866500000 Hz
  bitrate   : 2600000 bps, BW 2666000 Hz, CR 3/4, BT 0.5
TX seq=0/99 len=255 start=613 ms end=614 ms
TX series 1 done: sent=100, payload=255 B, span=20087 ms, payload rate=10155 bps
```

接收端记录每个数据包，在校验失败时输出有效载荷的前几个字节，并为每组数据包输出一行汇总信息：

```bash title="Serial Output"
RX seq=0/99 len=255 rssi=-32 dBm
RX series 1 done: ok=100/100 lost=0 crc_err=0 PER=0.00% bit_err=0/204000 bits BER=0 ppm rssi_avg=-32.0 dBm payload_rate=10155 bps
```

<br />

| 属性 | 默认值 | 含义 |
| --- | --- | --- |
| `flrc-test-freq-hz` | 866500000 | 载波频率，866.5 MHz |
| `flrc-test-tx-power-dbm` | 14 | 输出功率 |
| `flrc-test-payload-len` | 255 | 每个数据包的字节数 |
| `flrc-test-packet-count` | 100 | 每组数据包的数量 |
| `flrc-test-sync-word` | `0x90 0x56 0x34 0x12` | 四字节同步字，两端必须一致 |

<br />

:::caution
应用覆盖文件将 Wio-LR2021 的 SPI 时钟降至 `8 MHz`（而非 16 MHz），以避免在长时间读取接收 FIFO 时发生数据损坏。
:::

要进行**误码率测量**，请使用 BER 配置文件构建两端。该配置中**禁用**了 **CRC**，因此损坏的有效载荷仍会被计为已接收，并将其比特与预期模式进行比较：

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
链路两端必须使用相同的 CRC 模式。将 `ber_*.conf` 与普通配置混用会导致链路始终无法报告有效数据包。
:::

## 3. LoRaWAN 上行

LoRaWAN 上行示例在同一驱动程序之上运行 LoRa Basics Modem。它通过 OTAA 加入网络服务器，在 `port 101` 上发送**三条上行消息**，每条间隔五秒，然后通过**60 秒定时器**在同一端口持续发送周期性上行消息。按下 **USER** 按钮会在 `port 102` 上发送上行计数器。

将凭据放入本地覆盖文件。已提交的 `boards/user_keys.overlay` 只是一个仅包含零值的模板；当 `boards/user_keys.overlay.local` 文件存在时，`CMakeLists.txt` 会优先使用该文件：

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

填入在网络服务器上注册的设备的相应值。这些值是字节数组，顺序与服务器显示的顺序一致。`user-lorawan-region` 是不带 `SMTC_MODEM_REGION_` 前缀的区域名称，必须与服务器一致。

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_lorawan_uplink
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_lorawan -- -DBOARD_ROOT=../
west flash -d build_lorawan
```

**加入 LNS：**

<details>
<summary>串口输出：设备 OTAA</summary>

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

**上行验证：**

设备成功加入 LNS 后，将连续发送**三次**上行消息，以验证上行连接：

<details>
<summary>串口输出：上行验证</summary>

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

**周期性上行：**

随后，设备每分钟通过 `FPort 101` 上传一次数据，使用从 `01` 开始递增的计数器。您可以在控制台实时监控数据，如下所示：

<details>
<summary>串口输出：周期性上行</summary>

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

**按钮触发的上行：**

<details>
<summary>串口输出：按钮触发的上行</summary>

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

**计划下行：** 

在 TTN 的 `Messaging` 选项中计划发送下行数据包。指定帧端口（`FPort 1`）和数据内容（`AA BB CC DD`），然后点击 **Schedule downlink**。此时可以看到有效载荷正在队列中等待；下一次上行消息到达后，网络服务器将发送下行数据包，设备将接收该数据包。

<details>
<summary>输出：计划下行</summary>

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

凭据保护机制是有意设置的。使用模板覆盖文件时，每个字节均为零，因此跳过本地文件的构建会记录 `Placeholder credentials, the OTAA join is skipped`，而不是向服务器发起无效的入网尝试。

:::caution
请勿将真实密钥放入代码仓库。`boards/user_keys.overlay.local` 被有意设置为由 Git 忽略：如果将示例复制到自己的项目中，也请复制该忽略规则。
:::

## 故障排除

**问题 1：射频自检在“SPI / LR2021 版本”项失败**

第一项测试通过 SPI 读取芯片版本，并将其与 `0x01`/`0x18` 比较。不匹配通常意味着收发器固件版本较旧，而不是接线故障。如果总线只返回 `0x00` 或 `0xFF`，则属于接线故障：检查天线是否导致电路板短路，然后重新插接模块。

**问题 2：“射频发送”超时，未收到“发送完成”中断**

无线电模块完成了 SPI 事务，但始终未将 DIO8 拉高。检查中断线是否被扩展板保持在低电平，以及 TCXO 是否已启动：没有稳定的参考时钟，无线电模块就无法进入发送状态。在某些模块上，缺少天线也可能触发保护机制。

**问题 3：RSSI 噪声底过高**

如果数值约为 `-30 dBm` 而不是 `-110 dBm`，说明接收器接收到了附近发射器的信号，通常是链路测试中的另一块板。在判断噪声底之前，请关闭另一块板的电源，或将其移至几米之外。

**问题 4：FLRC 接收器始终未报告收到数据包**

几乎所有情况都可归结为三个原因：角色设置错误（两个都是发射器）、两块板的 `flrc-test-sync-word` 或 CRC 模式不一致，或者同一链路中混用了 BER 和普通固件镜像。使用相同配置重新构建两端，并先烧录接收器。

**问题 5：LoRaWAN 入网失败，反复出现 `JOINFAIL`**

确认区域与服务器匹配，复制 `DevEUI`、`JoinEUI` 和 `Appkey` 时没有改变字节顺序，并确认网关确实在转发数据。设备超出覆盖范围时也会出现相同的失败现象，因此修改固件前请先检查网关日志。入网可能需要尝试几次，示例程序会等待最多 `CONFIG_LORAWAN_TEST_JOIN_TIMEOUT_S`（默认为 180 秒）后才报告失败。

## 资源

- 🔗 [适用于 Wio-LR2021 Dev Kit 的 Zephyr 工作区](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 📄 [Wio-LR2021 Dev Kit 主板原理图](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Wio-LR2021 Dev Kit Media HAT 原理图](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [硬件组件文档](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)


## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
