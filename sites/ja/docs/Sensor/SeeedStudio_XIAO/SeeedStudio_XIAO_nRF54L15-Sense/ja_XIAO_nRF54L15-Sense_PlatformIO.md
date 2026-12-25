---
description: Seeed Studio XIAO nRF54L15 と PlatformIO
title: XIAO nRF54L15 と PlatformIO
keywords:
  - xiao
image: https://files.seeedstudio.com/wiki/mg24_platform/top_mg24_platform02.webp
slug: /xiao_nrf54l15_with_platform_io
last_update:
  date: 7/4/2025
  author: Jason
  sidebar_position: 5
createdAt: '2025-07-28'
updatedAt: '2025-12-23'
url: https://wiki.seeedstudio.com/ja/xiao_nrf54l15_with_platform_io/
---


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/
platformIO_nrf54l15.png" style={{width:600, height:'auto'}}/></div>

## PlatformIO の紹介

PlatformIO は、組み込みシステム向けに設計された、強力で拡張性の高い開発エコシステムです。幅広い開発ボードやマイクロコントローラーをシームレスにサポートし、優れた柔軟性を提供します。PlatformIO の特長はその高い拡張性にあります。使用するボードが標準でサポートされていない場合でも、カスタムボードを簡単に定義できます。

さらに、PlatformIO では、必要なライブラリを追加するだけで Arduino 形式のコードをコンパイルして書き込めるため、Arduino に慣れた開発者も利用できます。このガイドでは、XIAO nRF54L15 向けに PlatformIO を設定する手順と、サンプルコードのコンパイル、アップロード、モニタリングの方法を説明し、複雑な Zephyr RTOS 開発を始めやすくします。

## XIAO nRF54L15 向けの PlatformIO の設定

以下の手順に従って開発環境を設定し、XIAO nRF54L15 Sense に最初のアプリケーションを書き込みます。


### VS Code に PlatformIO IDE 拡張機能をインストールする

まだインストールしていない場合は、Visual Studio Code 内から PlatformIO IDE 拡張機能を直接インストールします。この強力な拡張機能により、VS Code を総合的な組み込み開発環境として利用できます。

- VS Code を開きます。

- Extensions ビューを開きます（Ctrl+Shift+X または Cmd+Shift+X）。

- ["PlatformIO IDE"](https://platformio.org/platformio-ide) を検索し、Install をクリックします。


### 新しい PlatformIO プロジェクトを作成する

ここでは任意の開発バージョンを選択してプロジェクトファイルを作成できます。例として XIAO ESP32 C3 を使用します。

<table align="center">
  <tr>
      <th>操作 1</th>
        <th>操作 2</th>
  </tr>
  <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/mg24_platform/mg24patform2.jpg" style={{width:400, height:'auto'}}/></div></td>
        <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_PlatformIO/mg24_platformIO.jpg" style={{width:500, height:'auto'}}/></div></td>
  </tr>
</table>



### XIAO nRF54L15 の Zephyr サポート向けに platformio.ini を設定する

プロジェクトを作成したら、プロジェクトディレクトリのルートにある platformio.ini ファイルを探します（左側の VS Code の Explorer に表示されます）。このファイルは PlatformIO プロジェクトの設定の中心となります。

<table align="center">
  <tr>
      <th>操作 3</th>
  </tr>
  <tr>
<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/platform54.jpg"/></div>
  </tr>
</table>


platformio.ini ファイルの内容をすべて次の設定に置き換えます：

```
[env:seeed-xiao-nrf54l15]
platform = https://github.com/Seeed-Studio/platform-seeedboards.git
framework = zephyr
board = seeed-xiao-nrf54l15
```
:::tip
以前に他の XIAO ライブラリをダウンロードした場合は、platform.ini ファイルを変更して必要なライブラリを再ダウンロードする前に、それらを手動で削除する必要があります。
:::

Mac のパス：
`/Users/YourName/.platformio/platforms`

Windows のパス：
`C:\Users\000.platformio\platforms\Seeed Studio`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/
platformmodify.jpg" style={{width:600, height:'auto'}}/></div>
<table align="center">
  <tr>
      <th>操作 4</th>
  </tr>
  <tr>
<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/platformiozephyr.jpg"/></div>
  </tr>
</table>

cMakeLists.txt の内容を次の設定に置き換えます
```
set(BOARD_ROOT "$ENV{ZEPHYR_BASE}/../../platforms/Seeed Studio/zephyr")
cmake_minimum_required(VERSION 3.13.1)

find_package(Zephyr REQUIRED HINTS $ENV{ZEPHYR_BASE})
project(blinky)

target_sources(app PRIVATE ../src/main.cpp) # If the main source file is.c, please change it to src/main.c
```
次に、platformio.ini ファイルを再保存し（Ctrl+S または Cmd+S）、読み込みが完了するまで待ちます。

### 最初の点滅サンプルをコンパイルしてアップロードする

それでは、定番の「点滅」サンプルで設定をテストしましょう。このコードは XIAO nRF54L15 の内蔵 LED を点滅させます。

src/main.cpp（または src/main.c）ファイルの内容を、次の Zephyr 対応の C コードに置き換えます：

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-blink" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> ライブラリをダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-0.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />


**次に、このコードをコンパイルして書き込みます**

```cpp
/*
 * Copyright (c) 2016 Intel Corporation
 *
 * SPDX-License-Identifier: Apache-2.0
 */

 #include <zephyr/kernel.h>
 #include <zephyr/device.h>
 #include <zephyr/drivers/gpio.h>
 #include <nrfx_power.h>

 /* 1000 msec = 1 sec */
 #define SLEEP_TIME_MS   1000

 /* The devicetree node identifier for the "led0" alias. */
 #define LED0_NODE DT_ALIAS(led0)

 static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

 int main(void)
 {
	 int ret;
	 bool led_is_on = true;
	nrfx_power_constlat_mode_request();
	 if (!gpio_is_ready_dt(&led)) {
		 return -1;
	 }

	 ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
	 if (ret < 0) {
		 return ret;
	 }

	 while (1) {
		 ret = gpio_pin_set_dt(&led, (int)led_is_on);
		 if (ret < 0) {
			 return ret;
		 }
		 led_is_on = !led_is_on;
		 k_msleep(SLEEP_TIME_MS);
	 }

	 return 0;
 }

```

次に、XIAO nRF54L15 を USB でコンピューターに接続します。VS Code で以下の操作を行います：

- ビルド：VS Code の下部にある PlatformIO ツールバーの「Build」アイコン（チェックマーク）をクリックするか、PlatformIO サイドバーで PROJECT TASKS -> your_project_name -> General -> Build を選択します。

- アップロード：ビルドが成功したら、PlatformIO ツールバーの「Upload」アイコン（右矢印）をクリックするか、PlatformIO サイドバーで PROJECT TASKS -> your_project_name -> General -> Upload を選択します。


<table align="center">
  <tr>
      <th>操作 5</th>
  </tr>
  <tr>
<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/blink.jpg" /></div>
  </tr>
</table>

ターミナルの出力に、コンパイルと書き込みが成功したことが表示されます。


### 結果を確認する

アップロードが成功すると、XIAO nRF54L15 の内蔵 LED が 1 秒間隔で点滅し始めます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/light.gif" style={{width:400, height:'auto'}}/></div>



## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
