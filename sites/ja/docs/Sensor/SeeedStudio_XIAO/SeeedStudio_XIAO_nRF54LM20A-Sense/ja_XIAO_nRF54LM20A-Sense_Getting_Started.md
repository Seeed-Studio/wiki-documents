---
title: XIAO nRF54LM20A Sense 入門ガイド
description: "Nordic nRF54LM20A（128 MHz Cortex-M33 + RISC-V コプロセッサ、2 MB NVM + 8 MB フラッシュ、512 KB RAM、nPM1300 PMIC）を搭載した、28 GPIO と Sense IMU／マイクを備える BLE 6.0/Matter/Thread ボード。"
keywords:
  - xiao
  - nrf54lm20a
  - ピン多重化
image: https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/Seeed-Studio-XIAO-nRF54LM20A-Sense.webp
slug: /xiao_nrf54lm20a_getting_started
sku: 100018440
last_update:
  date: 08/24/2026
  author: Zeller
createdAt: '2025-05-13'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/ja/xiao_nrf54lm20a_getting_started/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/get_start_1.jpg" style={{width:600, height:'auto'}}/></div>

<div className="table-center">
  <table align="center">
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54LM20A-Sense-p-6840.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  今すぐ入手 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
  </table>
</div>

## はじめに

Seeed Studio XIAO nRF54LM20A Sense は、Nordic Semiconductor の nRF54LM20A SoC を中心に構成された、コンパクトで超低消費電力のワイヤレス開発ボードです。128 MHz Arm Cortex-M33 プロセッサ、512 KB RAM、2 MB オンチップ NVM、マルチプロトコル対応の 2.4 GHz ワイヤレス接続、オンボード IMU、デジタルマイク、8MB 外部フラッシュ、IPEX アンテナコネクタ、nPM1300 PMIC を組み合わせ、高度なバッテリー駆動 IoT、ウェアラブル、スマートセンシング、エッジ AI アプリケーションに対応します。

### 仕様

<table>
  <thead>
    <tr>
      <th>製品名</th>
      <th>Seeed Studio XIAO nRF54LM20A</th>
      <th>Seeed Studio XIAO nRF54LM20A Sense</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>プロセッサ</strong></td>
      <td colspan="2">Arm® Cortex®-M33 128 MHz &amp; RISC-V 128 MHz コプロセッサ</td>
    </tr>
    <tr>
      <td><strong>RAM</strong></td>
      <td colspan="2">512KB</td>
    </tr>
    <tr>
      <td><strong>フラッシュ</strong></td>
      <td colspan="2">2 MB 不揮発性メモリ（NVM）</td>
    </tr>
    <tr>
      <td><strong>外部フラッシュ</strong></td>
      <td colspan="2">8MB オンボード外部フラッシュ</td>
    </tr>
    <tr>
      <td><strong>PMIC / バッテリー</strong></td>
      <td colspan="2">電源制御とバッテリー充電用の nPM1300 PMIC</td>
    </tr>
    <tr>
      <td><strong>インターフェース</strong></td>
      <td colspan="2">
        GPIO ピン × 28<br/>
        アナログピン × 9<br/>
        I2C × 1<br/>
        UART × 1<br/>
        SPI × 1<br/>
        NFC × 1<br/>
        SHPHLD × 1
      </td>
    </tr>
    <tr>
      <td><strong>オンボード</strong></td>
      <td>
        ユーザー LED × 1（R/G/B の3色）<br/>
        充電 LED × 1（バッテリー充電インジケータ）<br/>
        リセットボタン × 1<br/>
        ユーザーボタン × 1<br/>
        IPEX4 コネクタ × 1（外部アンテナ用）
      </td>
      <td>
        ユーザー LED × 1（R/G/B の3色）<br/>
        充電 LED × 1（バッテリー充電インジケータ）<br/>
        リセットボタン × 1<br/>
        ユーザーボタン × 1<br/>
        IPEX4 コネクタ × 1（外部アンテナ用）<br/>
        6軸 IMU × 1<br/>
        PDM マイク × 1
      </td>
    </tr>
    <tr>
      <td><strong>ワイヤレス接続</strong></td>
      <td colspan="2">
        Bluetooth LE 6.0（チャネルサウンディングを含む）<br/>
        Bluetooth Mesh<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        独自の 2.4 GHz プロトコル
      </td>
    </tr>
    <tr>
      <td><strong>電源入力</strong></td>
      <td colspan="2">
        Type-C：5V<br/>
        バッテリー：3.7V
      </td>
    </tr>
    <tr>
      <td><strong>低消費電力モード（3.7V@2A）</strong></td>
      <td>/</td>
      <td>
        ライトスリープ：約9.96µA<br/>
        ディープスリープ（システムオフ）：約4.76µA<br/>
        ディープスリープ（システムオフ、GRTC によるウェイクアップ）：約4.92µA<br/>
        シップモード：0.33µA
      </td>
    </tr>
    <tr>
      <td><strong>ソフトウェア互換性</strong></td>
      <td colspan="2">
        Nordic nRF Connect SDK（Zephyr RTOS ベース）<br/>
        PlatformIO（Zephyr RTOS ベース）
      </td>
    </tr>
    <tr>
      <td><strong>動作温度</strong></td>
      <td colspan="2">-20°C～70°C</td>
    </tr>
    <tr>
      <td><strong>寸法</strong></td>
      <td colspan="2">21 x 17.8mm</td>
    </tr>
  </tbody>
</table>

### 特長

- **高度な接続性とセキュリティを備えた高性能 SoC**

  Seeed Studio XIAO nRF54LM20A Sense は、Nordic Semiconductor の nRF54LM20A SoC を搭載した、コンパクトで超低消費電力のワイヤレス開発ボードです。128 MHz Arm Cortex-M33 プロセッサ、512 KB RAM、2 MB オンチップ NVM、128 MHz RISC-V コプロセッサ、マルチプロトコル対応の 2.4 GHz ワイヤレス接続、オンボード IMU、デジタルマイク、8MB 外部フラッシュ、IPEX アンテナコネクタ、効率的な電源管理を実現する Nordic nPM1300 PMIC を備えています。Bluetooth LE、Bluetooth チャネルサウンディング、Bluetooth Mesh、Thread、Zigbee、Matter、および最大 4 Mbps の独自 2.4 GHz プロトコルに対応し、次世代の接続製品向けに設計されています。オンボードのモーションセンサーと音声センサーにより、ウェアラブル、スマートセンシング、TinyML、ジェスチャー認識、音声起動デバイス、バッテリー駆動 IoT アプリケーションに最適です。

- **超低消費電力**

  Nordic nRF54LM20A と nPM1300 PMIC を搭載した XIAO nRF54LM20A Sense は、BAT 電源使用時のディープスリープ電流の実測値がわずか 4.76 µA です。nPM1300 PMIC のシップモードにおける BAT 電流は 0.33 µA で、ワイヤレス動作中は、3.7 V の模擬バッテリー入力と +8 dBm の送信電力設定で平均電流 3.87 mA を記録します。このボードは、長寿命のバッテリー駆動センシングアプリケーション、ウェアラブル、常時稼働の IoT デバイスに最適です。

- **効率化された開発体験**

  Nordic nRF Connect SDK と PlatformIO（Zephyr）を完全にサポートし、効率的な組み込み開発ワークフローを実現します。

## ハードウェア概要

<Tabs>
<TabItem value="XIAO nRF54LM20A" label="XIAO nRF54LM20A" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54lm20a" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

### XIAO nRF54LM20A 表面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/XIAO_nRF54LM20A_f.png" style={{width:800, height:'auto'}}/></div>

### XIAO nRF54LM20A 裏面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/XIAO_nRF54LM20A_back.png" style={{width:800, height:'auto'}}/></div>

</TabItem>
<TabItem value="XIAO nRF54LM20A Sense" label="XIAO nRF54LM20A Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54lm20asense" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

### XIAO nRF54LM20A Sense 表面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/4_pin.png" style={{width:800, height:'auto'}}/></div>

### XIAO nRF54LM20A Sense 裏面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/5_pin.png" style={{width:800, height:'auto'}}/></div>

</TabItem>
</Tabs>

## **ピンマップ**

| XIAO ピン       | 機能       | チップピン                          | 説明                                                                 |
| :------------: | :------------: | :-------------------------------: | :-------------------------------------------------------------------------- |
| **電源ピン** |                |                                   |                                                                             |
| VBUS           | VBUS           | -                                 | 5V 電源入力／出力                                                       |
| GND            | GND            | -                                 | グランド                                                                      |
| 3V3            | 3V3-OUT        | -                                 | 3.3V 電源出力                                                           |
| BAT+           | BAT+           | -                                 | バッテリー入力（nPM1300 が I²C 経由で監視）                                |
| BAT-           | BAT-           | -                                 | バッテリー負極端子                                                  |
| SHPHLD         | SHPHLD         | -                                 | PMIC シップ／ハイバネートモード制御（超低消費電力の出荷状態）          |
| **システム・制御ピン** |        |                                   |                                                                             |
| RESET          | RESET          | -                                 | ボードリセット                                                                 |
| SWCLK          | SWCLK          | nRF54LM20A SWCLK / SAMD11 SWCLK   | シリアルワイヤクロック（nRF54 および SAMD11 用）                                    |
| SWDIO          | SWDIO          | nRF54LM20A SWDIO / SAMD11 SWDIO   | シリアルワイヤデータ（nRF54 および SAMD11 用）                                    |
| SAMD11_RESET   | RESET          | SAMD11 RESET                      | SAMD11 コプロセッサのリセット                                                  |
| **ユーザー・LED ピン** |            |                                   |                                                                             |
| -              | USER_BUTTON    | P0.09                             | ユーザーボタン入力                                                           |
| -              | RGB-B          | P1.23                             | オンボード RGB LED 青色チャネル                                                |
| -              | RGB-G          | P1.24                             | オンボード RGB LED 緑色チャネル                                               |
| -              | RGB-R          | P1.22                             | オンボード RGB LED 赤色チャネル                                                 |
| **アナログ入力（ADC）ピン** |      |                                   |                                                                             |
| A0             | AIN0           | P1.00                             | アナログ入力 0 / GPIO                                                       |
| A1             | AIN1           | P1.31                             | アナログ入力 1 / GPIO                                                       |
| A2             | AIN2           | P1.30                             | アナログ入力 2 / GPIO                                                       |
| A3             | AIN3           | P1.29                             | アナログ入力 3 / GPIO                                                       |
| A7             | AIN7           | P1.03                             | アナログ入力 7 / GPIO                                                       |
| **I2C ピン**   |                |                                   |                                                                             |
| SDA            | I2C_SDA        | P1.03                             | I2C データライン（IMU および周辺機器）                                            |
| SCL            | I2C_SCL        | P1.07                             | I2C クロックライン（IMU および周辺機器）                                           |
| -              | BAT_SDA        | P1.18                             | バッテリー監視用 I2C SDA（nPM1300）                                           |
| -              | BAT_SCL        | P1.17                             | バッテリー監視用 I2C SCL（nPM1300）                                           |
| **UART ピン**  |                |                                   |                                                                             |
| TX             | UART_TX        | P1.08                             | UART 送信                                                               |
| RX             | UART_RX        | P1.09                             | UART 受信                                                                |
| **SPI ピン**   |                |                                   |                                                                             |
| MOSI           | SPI_MOSI       | P1.06                             | SPI マスター出力・スレーブ入力                                                     |
| MISO           | SPI_MISO       | P1.05                             | SPI マスター入力・スレーブ出力                                                     |
| SCK            | SPI_SCK        | P1.04                             | SPI シリアルクロック                                                            |
| **オンボード周辺機器ピン** |      |                                   |                                                                             |
| -              | MIC_DAT        | P1.14                             | マイクデータライン                                                        |
| -              | MIC_CLK        | P1.13                             | マイククロックライン                                                       |
| -              | IMU_SDA        | P0.08                             | IMU I2C SDA（オンボード IMU）                                                   |
| -              | IMU_SCL        | P0.07                             | IMU I2C SCL（オンボード IMU）                                                   |
| -              | IMU_CS         | P3.12                             | IMU チップセレクト                                                             |
| -              | IMU_INT1       | P0.06                             | IMU 割り込み 1                                                             |
| -              | NFC            | P1.02 / P1.01                     | NFC アンテナピン                                                            |
| -              | GRTC           | P0.04 / P0.05                     | 汎用 RTC ピン                                                    |

## PlatformIO の使用開始

このセクションでは、RGB LED を複数の色で点滅させることで、XIAO nRF54LM20A をすぐに使い始める方法を説明します。
以降の開発に向けて XIAO をセットアップするため、以下のハードウェアとソフトウェアの準備を完了してください。

### ハードウェアの準備

以下のものを用意してください：

- [Seeed Studio XIAO nRF54LM20A Sense](https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54LM20A-Sense-p-6840.html) × 1
- コンピューター × 1
- USB Type-C ケーブル × 1

<div className="table-center">
  <table align="center">
    <tr>
      <th>Seeed Studio XIAO nRF54LM20A Sense</th>
    </tr>
    <tr>
      <td>
        <div style={{textAlign: 'center'}}>
          <img
            src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/1X1A9197.jpg"
            style={{width: 400, height: 'auto'}}
          />
        </div>
      </td>
    </tr>
    <tr>
      <td>
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54LM20A-Sense-p-6840.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  今すぐ入手 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
      </td>
    </tr>
  </table>
</div>

### VS Code のダウンロード

お使いのシステムに合わせて [VS Code](https://code.visualstudio.com/download) をダウンロードしてください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/EEZStudio/pio_VSCode_1.png" style={{width:800, height:'auto'}}/></div>

### PlatformIO 拡張機能のインストール

VSCode を開き、Extensions をクリックして PlatformIO を検索し、インストールを選択します。インストールが完了したら、VSCode を再起動します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/EEZStudio/pio_VScode_2.png" style={{width:800, height:'auto'}}/></div>

### platform-seeedboards プラットフォームパッケージのインストール

Seeed Studio XIAO シリーズのボードはカスタム PlatformIO プラットフォームを使用するため、対応するプラットフォームパッケージを手動でインストールする必要があります。

- 新規インストールの場合は、以下のコマンドを実行します：

```bash
pio pkg install -g -p "https://github.com/Seeed-Studio/platform-seeedboards.git"
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_1.png" style={{width:800, height:'auto'}}/></div>
<br/>

- 以前に PlatformIO で Seeed Studio XIAO シリーズのボードを使用したことがある場合は、以下のコマンドを実行して更新します：


```SHELL
# for Windows
pio pkg update -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git"
# for macOS/Linux
pio pkg uninstall -g -p "SeeedStudio" && pio pkg install -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git" --force
```


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/gett_start_1.png" style={{width:800, height:'auto'}}/></div>
<br/>


:::tip

既存の PlatformIO プロジェクトを使用する場合は、**platformio.ini** の内容を以下のように置き換えてください：

```ini
[env:seeed-xiao-nrf54lm20a]
platform = https://github.com/Seeed-Studio/platform-seeedboards.git
framework = zephyr
board = seeed-xiao-nrf54lm20a
```

:::

### 新規プロジェクトの作成

1. PlatformIO 拡張機能を開き、**Create New Project** を選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_2.png" style={{width:800, height:'auto'}}/></div>
<br/>
2. プロジェクト名を設定し、開発ボード、フレームワーク、ファイルの保存先を選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_3.png" style={{width:800, height:'auto'}}/></div>
<br/>
3. 作成が完了すると、ワークスペースを開くかどうかを確認する画面が表示されます。OK をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_4.png" style={{width:800, height:'auto'}}/></div>
<br/>
4. プロジェクトフォルダーに移動します。保存先を指定しなかった場合、ファイルはデフォルトのディレクトリに保存されます。

- Windows のデフォルト：

```bash
<path>: C:\Users\your_name\Documents\PlatformIO\Projects
```

- Mac / Linux のデフォルト：

```bash
<path>: ~/Documents/PlatformIO/Projects
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_5.png" style={{width:800, height:'auto'}}/></div>

### 点滅プログラムの追加

このチュートリアルは Zephyr RTOS をベースにしています。プロジェクトは次の3つの主要ファイルで構成されます：

- `main.c`：アプリケーションのロジックを含むメインプログラム。
- `app.overlay`：ハードウェア周辺機器を設定するためのデバイスツリーオーバーレイファイル。
- `prj.conf`：必要な Zephyr モジュールを有効にするためのプロジェクト設定ファイル。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_6.png" style={{width:800, height:'auto'}}/></div>

1. **main.c** プログラムを追加します

<details>

<summary>main.c</summary>

```c

/*
 * Copyright (c) 2016 Intel Corporation
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <zephyr/kernel.h>
#include <zephyr/device.h>
#include <zephyr/drivers/pwm.h>
#include <nrfx_power.h>

#define PWM_PERIOD_NS 1000000U
#define STEP_TIME_MS 500

#define LED_R_NODE DT_ALIAS(pwm_led0)
#define LED_G_NODE DT_ALIAS(pwm_led2)
#define LED_B_NODE DT_ALIAS(pwm_led1)

#if !DT_NODE_EXISTS(LED_R_NODE) || !DT_NODE_EXISTS(LED_G_NODE) || !DT_NODE_EXISTS(LED_B_NODE)
#error "This RGB blink demo expects pwm-led0/pwm-led1/pwm-led2 devicetree aliases"
#endif

static const struct pwm_dt_spec led_r = PWM_DT_SPEC_GET(LED_R_NODE);
static const struct pwm_dt_spec led_g = PWM_DT_SPEC_GET(LED_G_NODE);
static const struct pwm_dt_spec led_b = PWM_DT_SPEC_GET(LED_B_NODE);

struct rgb_step {
	uint8_t r;
	uint8_t g;
	uint8_t b;
	uint32_t delay_ms;
};

static int pwm_set_u8(const struct pwm_dt_spec *led, uint8_t level)
{
	uint32_t duty_ns = (PWM_PERIOD_NS * (uint32_t)level) / 255U;

	return pwm_set_dt(led, PWM_PERIOD_NS, duty_ns);
}

static int rgb_set(uint8_t r, uint8_t g, uint8_t b)
{
	int ret;

	ret = pwm_set_u8(&led_r, r);
	if (ret < 0) {
		return ret;
	}

	ret = pwm_set_u8(&led_g, g);
	if (ret < 0) {
		return ret;
	}

	ret = pwm_set_u8(&led_b, b);
	if (ret < 0) {
		return ret;
	}

	return 0;
}

int main(void)
{
	int ret;

#if defined(CONFIG_NRFX_POWER)
	nrfx_power_constlat_mode_request();
#endif

	if (!device_is_ready(led_r.dev) || !device_is_ready(led_g.dev) || !device_is_ready(led_b.dev)) {
		return -1;
	}

	static const struct rgb_step demo[] = {
		{ 255, 0, 0, STEP_TIME_MS },
		{ 0, 255, 0, STEP_TIME_MS },
		{ 0, 0, 255, STEP_TIME_MS },
		{ 255, 255, 0, STEP_TIME_MS },
		{ 0, 255, 255, STEP_TIME_MS },
		{ 255, 0, 255, STEP_TIME_MS },
		{ 255, 255, 255, STEP_TIME_MS },
		{ 0, 0, 0, STEP_TIME_MS },
	};

	while (1) {
		for (size_t i = 0; i < ARRAY_SIZE(demo); i++) {
			ret = rgb_set(demo[i].r, demo[i].g, demo[i].b);
			if (ret < 0) {
				return ret;
			}
			k_msleep(demo[i].delay_ms);
		}
	}

	return 0;
}
```

</details>

2. app.overlay ファイルを追加します

新しく作成した空のサンプルには、デバイスツリーオーバーレイファイルが存在しません。zephyr ディレクトリ内に追加する必要があります。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_7.png" style={{width:800, height:'auto'}}/></div>

<details>

<summary>app.overlay</summary>

```dts
/*
 * Device tree overlay for XIAO nRF54LM20A RGB LED PWM demo.
 *
 * PWM20 peripheral is used for RGB LED control:
 *   - Channel 0: P1.22 (Red LED)   -> pwm_led0
 *   - Channel 1: P1.23 (Blue LED)  -> pwm_led1
 *   - Channel 2: P1.24 (Green LED) -> pwm_led2
 */

&pwm20 {
	status = "okay";
};

/ {
	pwmleds {
		compatible = "pwm-leds";

		pwm_led0: pwm_led_0 {
			pwms = <&pwm20 0 PWM_MSEC(20) PWM_POLARITY_INVERTED>;
			label = "Red LED";
		};

		pwm_led1: pwm_led_1 {
			pwms = <&pwm20 1 PWM_MSEC(20) PWM_POLARITY_INVERTED>;
			label = "Blue LED";
		};

		pwm_led2: pwm_led_2 {
			pwms = <&pwm20 2 PWM_MSEC(20) PWM_POLARITY_INVERTED>;
			label = "Green LED";
		};
	};
};

/ {
	aliases {
		pwm-led0 = &pwm_led0;
		pwm-led1 = &pwm_led1;
		pwm-led2 = &pwm_led2;
	};
};
```

</details>

3. `prj.conf` を変更し、対応する設定を有効にします。

```prj
CONFIG_GPIO=y
CONFIG_PWM=y
CONFIG_SERIAL=n
```

### プログラムのコンパイルとアップロード

以下に、コンパイルとアップロードの2つの方法を紹介します。

1. ボタンによるコンパイルとアップロード

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_8.png" style={{width:800, height:'auto'}}/></div>
<br/>
2. コマンドラインによるコンパイルとアップロード

```bash
pio run -e seeed-xiao-nrf54lm20a -t upload -v
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_9.png" style={{width:800, height:'auto'}}/></div>

### 結果の確認

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_5.gif" style={{width:800, height:'auto'}}/></div>

## Bluetooth アンテナ

このボードは外部 Bluetooth アンテナを使用します。Bluetooth 信号の品質を高め、より快適に使用するために、Bluetooth アンテナの取り付けを推奨します。
接続方法を以下に示します：

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_6.gif"
    alt="Bluetooth antenna connection"
    style={{width: 800, height: 'auto'}}
  />
</div>

## バッテリーの使用

XIAO nRF54LM20A は、3.7V リチウムバッテリーを電源入力として使用できます。配線方法については、以下の図を参照してください。

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/6_battry.png"
    alt="Battery wiring"
    style={{width: 600, height: 'auto'}}
  />
</div>

:::caution
はんだ付けの際は、プラス端子とマイナス端子をショートさせてバッテリーや機器を焼損しないよう、十分に注意してください。
バッテリーに電力が残っている場合は、回路基板が焼損するおそれがあるため、絶対に基板にはんだ付けしないでください。回路に通電した状態でのショートは非常に危険です。アダプターの使用を推奨します。

:::

**バッテリーの使用に関する注意事項：**

1. 仕様を満たす適合品のバッテリーを使用してください。
2. バッテリーの使用中も、データケーブルを介して XIAO をコンピューターに接続できます。XIAO には回路保護チップが内蔵されているため、安心して使用できます。

### 充電インジケーターの動作
この例では、nPM1300 の VBUS、VBAT、IBAT の状態を読み取ってオンボードの LEDDRV1 を制御します。充電中は LED が点灯し、バッテリーが満充電になった場合、バッテリーが接続されていない場合、または USB ケーブルが抜かれた場合は消灯します。また、充電過程を簡単に監視できるよう、プログラムはバッテリー電圧、充電電流、充電状態をシリアルポート経由で出力します。


<div className="github_container" style={{textAlign: 'center'}}>
    <a className="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54lm20a/zephyr-npm1300-register-read" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> ライブラリをダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br/>



### バッテリー電圧の検出

XIAO nRF54LM20A には、nPM1300-CAA ロードスイッチを使用してバッテリー電力の測定を効率的に管理するバッテリー電圧検出機能が搭載されています。このガイドでは、バッテリー検出のソフトウェア実装**（特に main.c のコード）**の分析に焦点を当て、Zephyr NCS SDK の複雑さを避けながら、PlatformIO 環境でこの機能を簡単に導入して使用する方法を説明します。

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_10.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:1000, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>バッテリー検出回路図</em></p>
</div>

nPM1300-CAA チップの役割：

nPM1300-CAA は、TPS22916 の単純なロードスイッチ機能に代わる、高度に集積された電源管理 IC（PMIC）です。低消費電力での監視に向けたバッテリー電圧の切り替えを制御するだけでなく、充電、電圧調整、（電圧、電流、温度による）高精度な残量測定も統合し、nRF54LM20A のバッテリー寿命を最大限に延ばします。



<div className="github_container" style={{textAlign: 'center'}}>
    <a className="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54lm20a/zephyr-battery" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> ライブラリをダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br/>

:::note
以下の例は PlatformIO と nRF Connect SDK の両方で動作します。PlatformIO では直接使用できますが、SDK ではファイルを手動で追加する必要があります。こちらの[リンク](https://wiki.seeedstudio.com/ja/xiao_nrf54l15_sense_getting_started/#バッテリー駆動ボード)を参照してください。
:::

## 周辺機器の概要

このボードの周辺回路には IMU とマイクが含まれています。それぞれの位置は以下の図で確認できます。

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/8.IMU_MIC.png"
    alt="IMU and microphone locations"
    style={{width: 400, height: 'auto'}}
  />
</div>

## IMU

XIAO nRF54LM20A Sense は、3 軸加速度計と 3 軸ジャイロスコープを備えた LSM6DS3TR-C IMU を搭載しています。

- [XIAO nRF54LM20A IMU の使用方法](https://wiki.seeedstudio.com/ja/xiao_nrf54lm20a_with_onboard/#IMU)

## マイク

XIAO nRF54LM20A Sense は、音声を収録するための MSM261DGT006 デジタルマイクを搭載しています。
- [XIAO nRF54LM20A マイクの使用方法](https://wiki.seeedstudio.com/ja/xiao_nrf54lm20a_with_onboard/#マイク)

### よくある質問

**Q1：設定ファイルを変更した後にビルドエラーが発生した場合はどうすればよいですか？**

以前にプロジェクトをビルドした後、設定ファイル（`prj.conf`、`app.overlay`、`CMakeLists.txt` など）を変更した場合は、再ビルドする前にビルドキャッシュを消去することを推奨します。これにより、古いキャッシュファイルや破損したキャッシュファイルによるコンパイルエラーを防ぐことができます。

次のコマンドを実行します。

```shell
pio run -t clean
```

---

**Q2：インストール後に `zsh: command not found: openocd` が表示されるのはなぜですか？（macOS）**

この問題は通常、OpenOCD の実行ファイルがあるディレクトリがシステムの `PATH` に追加されていないために発生します。次のコマンドを使用して、`~/.zshrc` ファイルに永続的に追加できます。

> **注：**この解決方法は **macOS 専用**です。

```shell
echo 'export PATH="$HOME/Library/Application Support/Seeed/OpenOCD/tool-openocd/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
openocd --version
```

バージョン番号が正常に表示されれば、設定は完了です。

---

**Q3：Seeed Studio XIAO プラットフォームを複数回インストールした後、PlatformIO のプロジェクトドロップダウンが正常に動作しない場合はどうすればよいですか？**



異なるバージョンの Seeed Studio XIAO PlatformIO プラットフォームを複数回インストールした場合、重複したプラットフォームパッケージや古いパッケージによってバージョンの競合が発生し、PlatformIO プロジェクトが正しく読み込まれないことがあります。

古い Seeed プラットフォームパッケージをすべて削除し、PlatformIO に最新の公式バージョンを自動的にダウンロードさせることを推奨します。

次のコマンドを実行します。

```shell
rm -rf ~/.platformio/packages/platform-seeed-* ~/.platformio/packages/framework-seeed-*
```

削除後、PlatformIO を再度開き、プロジェクトを再ビルドします。

## リソース

### Seeed Studio XIAO nRF54LM20A

**ハードウェア設計**
- **📄[データシート]** [Nordic nRF54LM20A データシート](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/nRF54LM20A_nRF54LM20B_Datasheet_v1.0.pdf)
- **📄[回路図]** [XIAO nRF54LM20A 回路図](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Schematic.pdf )
- **🗃️[PCB 設計ファイル]** [XIAO nRF54LM20A KiCad プロジェクト](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_V1.0_SCH&PCB_260508.zip )
- **🗃️[PCB 設計ライブラリ]** 
  - [XIAO シリーズ KiCad フットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO シリーズ KiCad 回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[ピン配置図]**[XIAO nRF54LM20A ピン配置シート](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Pin_definition.xlsx)

<!-- **機械設計**
- **🗃️[3D 寸法]** [XIAO nRF54LM20A の DXF 寸法図](1) -->

### Seeed Studio XIAO nRF54LM20A Sense

**ハードウェア設計**
- **📄[データシート]** [Nordic nRF54LM20A データシート](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/nRF54LM20A_nRF54LM20B_Datasheet_v1.0.pdf)
- **📄[回路図]** [XIAO nRF54LM20A Sense 回路図](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Schematic.pdf )
- **🗃️[PCB 設計ファイル]** [XIAO nRF54LM20A KiCad プロジェクト](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_V1.0_SCH&PCB_260508.zip )
- **🗃️[PCB 設計ライブラリ]**
  - [XIAO シリーズ KiCad フットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO シリーズ KiCad 回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[ピン配置図]**[XIAO nRF54LM20A Sense ピン配置シート](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Pin_definition.xlsx)

<!-- **機械設計**
- **🗃️[3D 寸法]** [XIAO nRF54LM20A Sense の DXF 寸法図](1) -->


## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
