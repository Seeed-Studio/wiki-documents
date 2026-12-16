---
description: SenseCAP MeshTracker X1 の ESPHome で Semtech LR2021 を設定し、LoRa パケットの送信と確認、2 台または 5 台のトラッカーの連携を行います。
title: ESPHome を使用した MeshTracker X1 の LR2021 開発
sidebar_label: ESPHome で LR2021 を使用
keywords:
  - ESPHome
  - LR2021
  - SenseCAP MeshTracker X1
  - LoRa
  - Zephyr PWM
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png
sku: 100093876,100019795
slug: /meshtracker_x1_lr2021_esphome_meshcore
sidebar_position: 3
last_update:
  date: 12/16/2026
  author: Michelle
createdAt: '2026-12-16'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/ja/meshtracker_x1_lr2021_esphome_meshcore/
---

[ESPHome](https://esphome.io/) は、マイクロコントローラー用のファームウェアを構築するオープンソースツールです。ハードウェアと実行したい動作を YAML ファイルに記述します。ESPHome はその設定を C++ に変換してコンパイルし、デバイスにインストールできるファームウェアを生成します。

## X1 での ESPHome の仕組み

一方のトラッカーのボタンを押して、もう一方の LED を点灯させる場面を想像してください。ESPHome では、この連携を 2 つの短い自動化処理として記述できます。1 台目のトラッカーでは、ボタンのクリックをきっかけに無線送信が行われます。2 台目では、パケットの受信をきっかけに確認が行われ、その後 LED が点灯します。

[SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/ja/meshtracker_x1_intro/) の 3 つの構成要素がこれを可能にします。

| ハードウェア | 役割 | ESPHome での使用方法 |
| --- | --- | --- |
| Nordic nRF52840 | Zephyr 上でアプリケーションをローカル実行する | `nrf52` でビルドターゲットを選択する |
| Semtech LR2021 | LoRa パケットを無線で送受信する | `spi` と `lr2021` を設定する |
| ボタン、RGB LED、圧電ブザー | 物理的な操作を入力とフィードバックに変換する | `binary_sensor`、`zephyr_pwm`、`rtttl` の自動化処理を連携させる |

![LR2021 と nRF52840 の接続を示す MeshTracker X1 のブロック図](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png)

ESPHome は Home Assistant と併用されることがよくあります。ここでは、X1 自体が自動化処理を実行します。2 台の無線機が直接通信するため、Home Assistant、Wi-Fi ネットワーク、LoRaWAN ゲートウェイがなくても、どちらの例も実行できます。

## 開発方法を選ぶ

充電済みの [SenseCAP MeshTracker X1 デバイス](https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html) 2 台、USB-C データケーブル、コンピューターが必要です。以下の手順では、Windows 11 とデスクトップ版 Edge または Chrome を使用します。115200 ボーのシリアルターミナルで USB ログを確認できます。

**まずファームウェアを試す。** 以下のプロジェクトを選び、アーカイブを展開して各デバイスにイメージを書き込みます。コンパイラーをインストールしなくても、各デモで説明する実行時設定を変更できます。

**独自のアプリケーションを構築する。** [2 バイトの LR2021 スタータープロジェクト](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/First-packet.zip)から始めます。YAML を編集してコンパイルし、受信側のログを確認します。スタータープロジェクトでは無線リンクを切り分けているため、音声、ペアリング、複数プレイヤーの機能を追加する前にデバッグできます。

| アプリケーション | 機材 | 開発上の課題 |
| --- | --- | --- |
| [デモ 1 · Xixi を探す](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip) | X1 2 台と猫のぬいぐるみ | 受信側は自分宛ての新しい呼び出しをどのように認識するか？ |
| [デモ 2 · LoRa オーケストラ V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip) | X1 2 台または 5 台 | 複数のノードは順番と開始時刻をどのように合意するか？ |
| [デモ 3 · スマートファーム](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip) | X1 2 台と、Wio-SX1262 および土壌プローブを備えた XIAO ESP32S3 | LR2021 はセンサーデータの受信中に呼び出しをどのように優先できるか？ |

### YAML に記述する内容を決める

配線や「クリック時にこれらのバイトを送信する」といった単純なルールには YAML を使用します。以前のパケットに依存するルールには、C++ ラムダまたはヘッダーファイルを使用して状態を追跡します。Finder は最後のシーケンス番号を記憶します。Orchestra は応答したプレイヤーを記憶します。

<details>
<summary>スターターの YAML とボードファイルを確認する</summary>

ESPHome は YAML からファームウェアを生成します。パッケージは、別のファイルに保存された設定の一部です。このチュートリアルでは、展開したプロジェクトを変更して再ビルドします。YAML ファイルを編集するだけでは、インストール済みのファームウェアは変更されません。

```yaml
esphome:
  name: x1-ping

packages:
  base: !include packages/base.yaml
  demo: !include packages/demo.yaml
```

- **demo/x1-ping.yaml** は 2 つのパッケージを読み込みます。
- **demo/packages/base.yaml** は nRF52840、USB ログ、電源、PWM 出力を設定します。
- **demo/packages/demo.yaml** は LR2021 をボタンと LED に接続します。
- **demo/components/x1_board** は、未使用の QSPI デバイスを無効にし、メインスタックを 8192 バイトに設定することで、ItsyBitsy のビルドターゲットを適合させます。このディレクトリは YAML と一緒に保管してください。

</details>

### 変更をコンパイルする

Windows では、付属の UF2 を直接書き込めます。コードを変更するには、Linux x86-64 シェルまたは WSL2 を開き、プロジェクトを Linux のディレクトリに展開して、Git、curl、tar、uv をインストールします。プロジェクトディレクトリから次のコマンドを実行します。

```bash
bash build.sh
```

スクリプトは ESPHome のソースアーカイブを検証し、設定の検証とコンパイルを実行してから、最終的な UF2 を確認します。`rebuilt/zephyr.uf2` を書き込んでください。[固定されたリビジョン](https://github.com/esphome/esphome/tree/7cd1ba8a1758e599e594859a876be5ad245fa1d3)は ESPHome 2027.1.0-dev で、LR2021 と Zephyr PWM の両方の変更が含まれています。どちらの PR も外部からコピーする必要はありません。

<details>
<summary>どのファイルを編集すればよいですか？</summary>

| プロジェクト | エントリーポイント | アプリケーションロジック |
| --- | --- | --- |
| 最初のパケット | `demo/x1-ping.yaml` | `demo/packages/demo.yaml` |
| Finder | `demo/x1-cat.yaml` | `demo/finder.h` |
| Orchestra | `demo/x1-bells.yaml` | `demo/bells.h` と `demo/score.h` |
| スマートファーム | `sensor/soil.yaml`、`x1/monitor.yaml`、`x1/worker.yaml` | `sensor/moisture.h` と `x1/farm.h` |

各エントリーポイントは、対応するボードと無線のパッケージも読み込みます。各プロジェクトはそれぞれ別のディレクトリに保管してください。

</details>

最初のビルド後は、再コンパイルする前に YAML の編集内容を検証できます。スタータープロジェクトでは、スクリプトが作成した仮想環境を使用します。

```bash
source .tools/env/bin/activate
esphome config demo/x1-ping.yaml
```

検証によって設定エラーを検出できます。C++ の変更をコンパイルし、確認済みの UF2 を更新するには、`bash build.sh` を再度実行します。各プロジェクトは `zephyr.uf2` という名前のファイルを生成します。それぞれのディレクトリは分けて保管してください。

## 現在の制限を理解する

これらの制限は、ここで使用する X1 プロジェクトと ESPHome のリビジョンに適用されます。他の ESPHome プラットフォームやファームウェアのバージョンでは、異なる機能が提供される場合があります。

> **書き込み前に** — 現在の設定を保存してください。これらのアプリケーションは Meshtastic を置き換え、生の LoRa パケットを直接やり取りします。Meshtastic メッシュには参加しません。Meshtastic に戻すには、公式の X1 ファームウェアを再インストールし、設定を復元してください。

| 項目 | 考慮すべき点 |
| --- | --- |
| ボードのサポート | このプロジェクトは nRF52840 のビルドターゲットを適合させています。X1 のピン割り当て、ローカルのボードコンポーネント、ブートローダー設定をまとめて管理してください。 |
| 更新とログ | これらのビルドは書き込みとログに USB を使用します。Wi-Fi による OTA 更新や Home Assistant のダッシュボードは提供しません。 |
| 無線モード | これらの例では、一度に 1 つの固定チャネルでサブ GHz 帯の LoRa を使用します。FSK、2.4 GHz、マルチホップルーティングは扱いません。 |
| 配信とプライバシー | ローカルの送信結果だけでは受信を証明できません。サンプルのフレームは暗号化も認証もされていません。受信側のログまたはアプリケーションの応答で配信を確認してください。 |
| タイミング | X1 は送信中にパケットを受信できません。応答のための時間を確保してください。ローカルクロックにはずれが生じるため、開始時刻を共有してもサンプル単位で正確な音声は保証されません。 |
| 電源と設定 | 継続的な受信と LED はバッテリーを消費します。デモの役割と実行時設定は電源が切れるとリセットされます。 |

> **送信前に** — 最初のパケットでは、中心周波数を 915.000 MHz に固定して使用します。他のプロジェクトでは 868.000 MHz も選択できます。どちらも帯域幅は 250 kHz、設定された PA 出力は −9 dBm です。周波数、アンテナ、帯域幅、出力、デューティサイクルについて、地域の規則と実験室の許可を確認してください。許可が不確かな場合は、デバイスを送信可能な状態にせず、送信ボタンを押さないでください。

## LR2021 リンクを立ち上げる

独自のファームウェアを開発する際は、必要に応じてこの卓上確認を行ってください。アプリケーションを実行するだけの場合は、各デモに記載された ZIP とブラウザーページを使用して、同じ書き込み手順に従ってください。

### 対になる 2 台に書き込む

1. **最初のパケット**を展開し、トラッカーに A と B のラベルを付けます。A だけを接続します。他のシリアルアプリケーションを閉じます。
2. `Start.html` を開き、**Enter DFU** をクリックします。A の USB ログポートを選択します。ページがポートを 1200 ボーで短時間開きます。
3. **X1** ドライブが表示されたら、`firmware/zephyr.uf2` をそこにコピーします。転送が完了し、ドライブが消えるまで待ちます。
4. B でも同じ手順を繰り返します。両方のトラッカーを接続し、B のログポートを 115200 ボーで開きます。再度 DFU を要求する前にターミナルを閉じてください。

<details>
<summary>X1 ドライブが表示されない場合は、ブートローダーと USB 接続を確認する</summary>

これらのビルドは、S140 v7 を備え、アプリケーションの開始アドレスが `0x27000` の Adafruit nRF52 UF2 ブートローダーを対象としています。X1 にはリセットボタンがありません。データケーブルを確認し、COM ポートを解放して、ログポートで再試行してください。Finder は 2 つ目のコマンドポートを提供します。ドライブがすでに表示されている場合は、タッチ操作を省略してください。ドライブのフォーマットや中間的な Zephyr イメージの書き込みは絶対に行わないでください。

</details>

### SPI で無線機を接続する

`demo/packages/demo.yaml` を開きます。最初のブロックは SPI バスを定義します。2 つ目のブロックは、チップを制御するピンとパケットの変調方法を LR2021 ドライバーに指定します。以下のコード抜粋はすべて、ダウンロード可能なプロジェクトから引用しています。

```yaml
spi:
  - id: radio_spi
    interface: hardware
    clk_pin: P0.11
    mosi_pin: P1.09
    miso_pin: P1.08

# Fixed 915 MHz. Only press the button in an authorized lab.
lr2021:
  id: radio
  spi_id: radio_spi
  cs_pin: P0.12
  rst_pin: P1.10
  busy_pin: P0.07
  irq_pin: P1.01
  irq_dio: 8
  tcxo_voltage: 1_6V
  tcxo_delay: 100ms
  regulator: LDO
  frequency: 915MHz
  modulation: LORA
  spreading_factor: 7
  bandwidth: 250_0kHz
  preamble_size: 16
  crc_enable: true
  pa_power: -9
  rx_start: true
```

**なぜ IRQ 設定が 2 つあるのですか？** LR2021 は割り込みを DIO8 に出力します。X1 はその信号を nRF52840 の P1.01 に接続します。無線機側で `irq_dio: 8`、マイクロコントローラー側で `irq_pin: P1.01` を設定します。`dio1_pin` を使用する SX126x の例は変更が必要です。

| 設定 | 目的 | 確認事項 |
| --- | --- | --- |
| `spi_id`、CS、リセット、ビジー | 物理チップと通信する | 上記の X1 の配線に合わせる |
| `tcxo_voltage`、`tcxo_delay` | 基準発振器を起動する | このビルドでは 1.6 V と 100 ms を使用する |
| `frequency`、`bandwidth`、`spreading_factor` | チャネルと LoRa シンボルのタイミングを定義する | 両端の設定を一致させる |
| プリアンブルと CRC | フレームの検出と整合性の確認を支援する | 16 シンボルと CRC を有効に保つ |
| `rx_start` | セットアップ後に受信を開始する | 両方のボードで有効に保つ |

<details>
<summary>なぜ 100 ms なのですか？両方の無線機を別のチャネルに変更するにはどうすればよいですか？</summary>

[X1 デバイスのプレビュー](https://deploy-preview-2112--esphome-devices.netlify.app/devices/seeed-sensecap-meshtracker-x1/)には 5 ms と記載されています。[PR #24062](https://github.com/esphome/esphome/pull/24062)では X1 に 100 ms を指定しています。固定されたバージョンのドライバーは最大 100 ms を受け付けます。ログに TCXO の起動失敗が報告された場合は、遅延を変更する前に電源、電圧、リセット、BUSY、SPI を確認してください。

最初のパケットの例では、YAML の `frequency` を編集し、使用が許可されたチャネルに合わせて両方の端末を再ビルドします。Finder では、ブラウザーが選択されたプリセットをファームウェアに渡します。Orchestra では、役割の選択中にボタンを使用します。[無線ドライバー](https://github.com/esphome/esphome/blob/7cd1ba8a1758e599e594859a876be5ad245fa1d3/esphome/components/lr2021/lr2021.cpp)は、新しい周波数が前回のキャリブレーション周波数から 20 MHz 以上離れている場合、受信フロントエンドを再キャリブレーションします。2 つのプリセットの周波数差は 47 MHz です。新しいパケットを受信して変更を確認してください。

</details>

### ボタンで送信する

P0.06 のアクティブハイのユーザーボタンにはプルダウンがあり、デバウンス時間は 20 ms です。50 ms 以上 1 秒以下のクリックで `lr2021.send_packet` アクションが実行されます。2 つの 16 進数値がペイロードです。

```yaml
binary_sensor:
  - platform: gpio
    id: user_button
    pin:
      number: P0.06
      mode:
        input: true
        pulldown: true
    filters:
      - delayed_on_off: 20ms
    on_click:
      - min_length: 50ms
        max_length: 1s
        then:
          - logger.log: "TX requested: 58 31"
          - lr2021.send_packet:
              id: radio
              data: [0x58, 0x31]
```

### 受信側を確認する

次のブロックは `lr2021:` の**内部**に配置します。ESPHome は `x` にバイト列を、`rssi` と `snr` に信号の測定値を渡します。バッファーの要素にアクセスする前に長さを確認してください。この例では、受信したすべてのパケットをログに記録し、期待する 2 バイトの場合にのみ LED を点灯します。

```yaml
  on_packet:
    then:
      - lambda: |-
          ESP_LOGI("link", "RX size=%u RSSI=%.1f SNR=%.1f hex=%s",
                   unsigned(x.size()), rssi, snr, format_hex(x).c_str());
      - if:
          condition:
            lambda: return x.size() == 2 && x[0] == 0x58 && x[1] == 0x31;
          then:
            - output.turn_on: led_g
            - delay: 350ms
            - output.turn_off: led_g
```

**試してみましょう。** A を約 0.3 秒間押してから離します。B が緑色に 350 ms 点滅することを確認します。A と B を入れ替えて繰り返します。送信側は送信前にリクエストを出力します。相手側のデバイスのログで受信を確認してください。

| 受信側の項目 | 期待される結果 |
| --- | --- |
| サイズ | ちょうど 2 バイト |
| 16 進数 | 区切り文字にかかわらず、58 の後に 31 |
| RSSI | 受信信号強度（dBm） |
| SNR | 信号対雑音比（dB） |

**不一致を試してみましょう。** A が送信する 2 バイト目だけを `0x32` に変更し、A を再ビルドして書き込みます。B は新しいバイト列をログに記録しますが、LED は点灯しないはずです。これにより、無線リンクの問題と、フィルターによるペイロードの拒否を区別できます。続行する前に A を元に戻してください。

<details>
<summary>代わりに packet_interface を使用するのはどのような場合ですか？</summary>

バイト列を自分で制御し、独自のフレーム形式が必要な場合は、生の送信アクションと受信コールバックを使用します。LR2021 は、エンティティの状態を共有するために、パケットインターフェースを通じて ESPHome の[パケット転送](https://esphome.io/components/packet_transport/)にも対応しています。両方の端末に互換性のあるプロトコルが必要です。これらの例は独自のフレームを実装しており、自動ルーティングや配信確認は使用しません。

</details>

## デモ 1 · Xixi を探す

**目標** — 猫のぬいぐるみのそばに受信機を隠し、もう 1 台の X1 を使って音を鳴らします。技術的な課題は、重複した呼び出しが届いても、1 回だけ受け付けることです。

**ハードウェア** — X1 2 台、USB データケーブル 2 本、ぬいぐるみ。ブザーを耳や生きた動物に近づけないでください。

[Find Xixi をダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip)

### 手持ち機とタグをペアリングする

1. 両方の X1 に Finder の UF2 を書き込みます。DFU とセットアップには `web/X1.html` を使用します。書き込み後は B だけを接続したままにします。
2. **Connect cat tag** を選択し、B のコマンドポートを選びます。**No reply** と表示された場合は、もう一方の COM ポートを試してください。A を接続し、**Connect handheld** を選択します。
3. 使用が許可されたプリセットと 4 桁のコードを選びます。**Authorized lab use** にチェックを入れ、**Apply to both** を選択します。A に **Armed**、B に **Listening** が表示され、周波数が同じであることを確認します。
4. A をタップします。短い 2 音と青色の点滅は、手持ち機からの送信を示します。B の緑色の点灯と長めのメロディーは受信を示します。**Radio activity** のシーケンス番号が一致することを確認します。呼び出しの間は 5 秒待ちます。

![2 台のトラッカーを接続する前の Finder コンソール](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Xixi.png)

### ボタンからブザーまでの呼び出しを追跡する

手持ち機をタップすると `find_cat` が実行されます。フレームを作成して送信し、手持ち機での送信が成功すると短い 2 音を鳴らします。タグはメロディーを開始する前に受信バイト列を確認します。USB コンソールは各トラッカーから個別に情報を読み取ります。

**無線で何が送られますか？** ペアコードが 1225 の場合、最初の呼び出しには次のバイト列が含まれます。

| シグネチャ | バージョン | ASCII のペアコード | シーケンス番号、上位バイトが先 |
| --- | --- | --- | --- |
| `43 41 54` | `01` | `31 32 32 35` | `00 01` |

<details>
<summary>受信フィルターを確認してメロディーをカスタマイズする</summary>

`demo/finder.h` では、タグは新しいシーケンス番号を受け付ける前に、セッション、役割、クールダウン、長さ、ペアコードを確認します。コードは平文で送信され、認証機能はありません。

```cpp
  bool accept(const uint8_t *p, size_t n, uint32_t now) {
    if (!ready("CAT", now) || n != 10) return false;
    if (p[0]!='C' || p[1]!='A' || p[2]!='T' || p[3]!=1) return false;
    if (pair.compare(0, 4, reinterpret_cast<const char *>(p+4), 4)) return false;
    unsigned number = (unsigned(p[8]) << 8) | p[9];
    if (number <= seq) return false;
    record(number, now);
    return true;
  }
```

送信側は `id(radio).transmit_packet(packet)` を呼び出し、ドライバーの戻り値を確認できるようにします。受信側は無線での受信確認を送信しません。ブラウザーは USB 経由で B のカウントを別途取得します。

`demo/packages/demo.yaml` では、受信コールバックが次のスクリプトを実行します。2 つ目のコロン以降の RTTTL の音符を編集し、タグを再ビルドします。

```yaml
script:
  - id: christmas_bells
    then:
      - output.turn_on: led_g
      - rtttl.play: "Snow:d=8,o=6,b=160:e,e,4e,e,e,4e,e,g,c,d,2e"
      - wait_until:
          lambda: return !id(melody).is_playing();
      - output.turn_off: led_g
      - logger.log: "CAT melody complete"
```

[PR #24070](https://github.com/esphome/esphome/pull/24070) は RTTTL 再生と動的な音程制御を追加します。A の 2 音には `output.zephyr_pwm.set_frequency` を使用します。RGB は PWM0 で 1 kHz、P0.25 の圧電ブザーは PWM1 で 2 kHz から始まります。PWM ブロックを分けることで、LED の周期を変えずにブザーの音程を変更できます。

</details>

セッションは 10 分間続きます。USB を抜くとリアルタイムの測定値は表示されなくなります。充電されたトラッカーは、電源が入ったままであればタイムアウトまで動作を続けられます。セッションを早期に終了するには、両方が接続されている間に **Stop** を選択します。リセット後は両方を再設定してください。

**結果を確認しましょう。** 送信したシーケンス番号とタグが受信したシーケンス番号を照合します。5 秒以内にもう一度タップします。クールダウンによって次の呼び出しが抑制されるはずです。少なくとも 5 秒待ってからもう一度試します。次に受け付けられた呼び出しには、新しいシーケンス番号が付くはずです。

{/* 写真 1 • 送信と受信のシーケンス番号が一致し、タグの LED が緑色に点灯している Find Xixi */}

## デモ 2 · LoRa Orchestra V2

**目標** — メロディーをトラッカーから次のトラッカーへ渡し、その後、全員で *ジングルベル* の異なるパートを一緒に演奏します。X1 2 台から始めます。ベース、アルペジオ、ベル用にさらに 3 台追加します。

次の課題は、**次に誰が演奏するか**、そして**全員がいつ開始するか**を決めることです。各 X1 はそれぞれの楽譜を保存しています。LoRa は制御メッセージを運ぶため、音符ごとに無線通信を往復する必要はありません。

[Orchestra V2 をダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip)

### まず二重奏を設定する

`Start.html` を使用して、**すべてのデバイスに V2** を書き込みます。Finder と Orchestra V1 は参加できません。両方の LED が赤色に点灯した状態から始めます。役割の選択中に 6 秒間長押しして離すと、プリセットが切り替わります。白色の点滅が 2 回なら 868 MHz、1 回なら 915 MHz を示します。電源投入時の初期値は 915 MHz です。演奏者が応答を送信する場合があるため、役割を確定する前に使用が許可されていることを確認してください。

| 演奏者 | 電源投入後のタップ回数 | 選択時の色 | 二重奏 | 5 人編成 |
| --- | --- | --- | --- | --- |
| B | 1 | 緑 | ハーモニー | ハーモニー |
| C | 2 | 青 | — | ベース |
| D | 3 | 黄 | — | アルペジオ |
| E | 4 | 紫 | — | ベル |
| A | 5 | 白 | 指揮者 | — |
| A | 0 | 赤 | — | 指揮者 |

1. **最初に B を確定します。** 1 回タップして緑色にします。2 秒間長押しして離します。2.2 秒ごとの短い点滅は準備完了を意味します。
2. **最後に A を確定します。** 二重奏の場合は、5 回タップして白色にし、2 秒間長押しします。5 人編成の場合は、先に B から E を確定し、A には赤色を使用します。
3. **A を 1 回タップします。** 上昇する音と、演奏者間で受け渡されるメロディーを聴きます。続いて合奏が始まり、緑色の点灯で終了します。演奏中に A をタップすると停止が一斉送信されます。演奏者が停止を受信しなかった場合は、そのボタンを 2 秒間長押しして個別に終了します。

**結果を確認しましょう。** 受け渡しは上昇する 5 音と 5 つの短いフレーズを通じて進みます。二重奏では A と B が交互に演奏します。合奏中は各演奏者がそれぞれのパートを演奏します。全員の緑色の点灯が、約 76 秒間の演奏の終了を示します。

{/* 写真 2 • 合奏中に役割順に並んだ 5 台の X1 */}

### 無線メッセージを追跡する

| 操作 | 送信者 | 受信側の動作 |
| --- | --- | --- |
| 1 · PREP | A | セッションとグループの人数を記録する |
| 2 · READY | 各演奏者 | A が各役割の応答ビットを蓄積する |
| 3 · PASS | 現在のソリスト | 次の演奏者が新しい順番を受け付け、重複を無視する |
| 4 · START | A | 残りの遅延を自身の時計に加え、ローカルの楽譜の演奏を予約する |
| 5 · STOP | A | 実行中の演奏を終了する |

<details>
<summary>12バイトのパケットをデコードして準備状態を確認する</summary>

`demo/bells.h` を確認します。最初の3バイトは Orchestra V2 を識別します。続いて操作、演奏者数、送信者のインデックスが格納されます。最後の6バイトには、32ビットのセッション ID と、ターン番号や残り遅延時間（ミリ秒）などの16ビット値が格納されます。

```cpp
 template<class IO> bool send(IO &io,int op,int val){
   uint8_t b[12]={'X','B',2,uint8_t(op),uint8_t(n),uint8_t(role())};
   for(int i=0;i<4;i++)b[6+i]=uint8_t(session>>(24-8*i));
   b[10]=uint8_t(val>>8);b[11]=uint8_t(val);
   return io.tx(b,12);
 }
```

二重奏の場合、A はビット0と1を期待するため、`0x03` になります。5人の場合は `0x1F` を期待します。演奏者が不在の場合、A は開始せずに赤く点滅します。USB ログで `mask=03` または `mask=1f` を確認してください。同じ場所で2つのグループに同じ周波数を使用しないでください。グループ認証はありません。

A はカウントダウンパケットを3つ送信します。各演奏者は、最初に受信した有効なパケットを使用します。後続のパケットでは送信時間を26ミリ秒と見積もります。開始後、デバイスの時計にずれが生じることがあります。ローカルのエポック値は起点が異なるため、数値を比較しても音の同期は測定できません。

</details>

<details>
<summary>V2 を聴いてテンポマップを編集する</summary>

これらは楽譜から生成された合成プレビューです。実際の X1 ブザーの音は異なります。

**二重奏**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Duet.mp3"></audio>

**5人の演奏**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Five.mp3"></audio>

**フィナーレ**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Finale.mp3"></audio>

`demo/score.h` では、`tick` の各エントリが1小節における8分音符1つの長さをミリ秒単位で表します。値が240の場合は125 BPM、160の場合は187.5 BPM になります。全体のプレビューの約56秒付近では、演奏者が短いフレーズを交互に演奏してから加速します。

```cpp
constexpr int tick[]={
 240,240,236,236,228,224,218,214,
 210,206,202,198,194,190,186,220,
 208,208,200,200,192,188,184,220,
 288,252,
 188,180,174,168,164,160,208,282
};
```

アンサンブルは Zephyr PWM ドライバーの `update_frequency()` をローカルタイマーとともに使用します。すべてのトラッカーで同じテンポマップを変更し、グループを再ビルドしてください。導入部のリレーには別の固定ビートが使用されます。

</details>

**演奏者が不在の場合を試す。** トラッカーが2台しかない状態で、赤色の5人用指揮者を選択し、B を緑色で確定します。準備状態の確認後、A が赤く点滅するはずです。待機中に2秒間長押しして A を選択状態に戻し、白色を選んで二重奏にします。

### Find Xixi と LoRa Orchestra のトラブルシューティング

| 症状 | 最初に確認すること |
| --- | --- |
| 送信側にリクエストが表示されるが、受信側には何も記録されない | 受信側のログポート、ファームウェアの一致、周波数、帯域幅、SF、同期ワード、ヘッダー設定を確認する |
| 受信側にバイトが記録されるが、LED が点灯しない | ペイロードの正確な長さとバイト列を受信フィルターと照合する |
| 探索側に異なるカウントが表示される | シーケンス番号、クールダウン、セッションの有効期限を確認する。いずれかのボードがリセットされた後は再適用する |
| Orchestra が赤く点滅する | 準備状態のマスク、役割、チャンネルを確認する。リレーが途切れると約21秒後にタイムアウトすることがある |
| 以前割り当てた役割が消える | Orchestra は待機中、確定から30分後に選択状態に戻る。電源の入れ直しでも役割はリセットされる |

## デモ 3 · 優先呼び出しボタン付き土壌モニター

X1 の LR2021 は SX1262 からデータを受信できるでしょうか？このプロジェクトでは、XIAO が数百ミリ秒ごとに土壌水分を測定し、1分ごとに測定値を送信します。モニター用の X1 はその測定値を色で表示します。もう1台の X1 を使って、作業者が呼び出しを行えます。モニターは呼び出し中も土壌の測定値を受信し続けるため、呼び出しを確認するとすぐに最新の測定値を表示できます。

[Smart Farm プロジェクトをダウンロード · ファームウェア、ESPHome ソース、USB ダッシュボード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip)

:::caution
これらのイメージは、許可を受けた実験室での試験用に **915 MHz** を使用します。使用前に、この周波数、帯域幅、出力、送信間隔について許可を確認してください。これは作業者1人を対象とした直接 LoRa 通信の試作品です。認証、配信保証、アラームの永続保存はありません。緊急時の対応には決して使用しないでください。書き込みを行うと、Meshtastic を含む既存のアプリケーションが置き換えられます。
:::

### 3つのノードを組み立てる

![土壌ノード、モニター、作業者用無線機の役割](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Nodes.png)

| 役割 | ハードウェア | `firmware/` 内のファイル |
| --- | --- | --- |
| 土壌センサー | [Wio-SX1262 搭載 XIAO ESP32S3](https://wiki.seeedstudio.com/ja/wio_sx1262_with_xiao_esp32s3_kit/)、<br/>[XIAO 拡張ボード](https://wiki.seeedstudio.com/ja/Seeeduino-XIAO-Expansion-Board/) <br/>[Grove 水分センサー](https://www.seeedstudio.com/Grove-Moisture-Sensor.html) | `XIAO-Farm.factory.bin` |
| モニター | デスクに設置する SenseCAP MeshTracker X1 | `X1-monitor.uf2` |
| 作業者 | 現場で携帯する SenseCAP MeshTracker X1 | `X1-worker.uf2` |

![ハードウェアの取り付け](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/20261216-141052.jpg)

1. Grove 水分センサーのプローブをアナログ **A0/D0** Grove ポートに接続します。 
2. XIAO の BOOT を押しながら USB を接続し、その後ボタンを離します。[Espressif のウェブ書き込みツール](https://espressif.github.io/esptool-js/)で XIAO を接続し、単一のファクトリーイメージを **0x0** に指定して書き込み、ボードをリセットします。
3. X1 を1台ずつ接続します。展開した `Farm.html` をデスクトップ版 Chrome または Edge で開き、**X1 • Enter DFU** をクリックしてシリアルポートを選択します。対応する UF2 を **X1** ドライブにコピーします。再起動後、各ユニットにラベルを付けます。ドライブが表示されない場合は、セクション4の1200ボーの手順を繰り返してください。

<details>
<summary>OLED と無線機を同時に動作させられる理由</summary>

OLED は D4/D5（GPIO5/6）でアドレス 0x3C の I²C を使用します。拡張ボードのボタンは D1（GPIO2）を使用します。無線機は GPIO7/8/9 の SPI と、CS、リセット、ビジー、DIO1、RX 有効化用の裏面コネクター（GPIO41/42/40/39/38）を使用します。センサーノードは送信のみを行います。GPIO3 は SD カードを非選択状態に保ちます。Wio-SX1262 のピン配置が異なる場合は、配線と設定を見直す必要があります。

</details>

### 2つの土壌サンプルで校正する

![乾燥土壌では USER を2秒間、湿潤土壌では5秒間長押しし、タップして送信する](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Calibration.png)

**拡張ボードの USER ボタン**を使用します。操作はボタンを離したときに実行されます。送信を一時停止した状態から始めてください。

| 手順 | 操作 | OLED |
| --- | --- | --- |
| 乾燥基準 | プローブを乾燥した土壌に挿入し、電圧が安定するまで約5秒待ってから USER を2秒間長押しする | DRY SAVED |
| 湿潤基準 | 水を与えて水切りした土壌に同じ深さで挿入する。測定値が安定するまで待ち、5秒間長押しする | WET SAVED |
| 開始 | 保存のために3秒待ってから USER をタップする | TX 60s と送信試行回数 |
| 一時停止 | もう一度タップする | PAUSED / TAP |

**CHECK DRY/WET** と表示された場合、湿潤時の測定値は乾燥時の測定値より少なくとも0.10 V 高い必要があります。新しい乾燥基準を保存すると、湿潤基準は消去されます。指数は2つの電圧を0～100%に換算したものです。この値は使用する土壌と挿入深さに対する相対値です。電極の腐食を抑えるため、デモの後はプローブの電源を切ってください。校正値は再起動後も保持されます。送信は常に一時停止状態で始まります。

### ESPHome でパケットの流れを追う

`sensor/soil.yaml` と `x1/packages/demo.yaml` を比較します。両方の無線機は SF7、帯域幅250 kHz、CRC、16シンボルのプリアンブルを使用します。SX1262 は拡張同期レジスター `[0x14, 0x24]` に書き込みます。LR2021 は対応するバイト `[0x12]` を受け付けます。センサーは −3 dBm、X1 は −9 dBm を使用します。これらは実験用の設定です。

以下の LR2021 コールバックは、各フレームを `x1/farm.h` のステートマシンに渡します。完全なコールバックは RSSI と SNR も記録し、作業者側の確認メロディーを再生します。

```yaml
# Excerpt from the monitor configuration
lr2021:
  irq_pin: P1.01
  irq_dio: 8
  tcxo_delay: 100ms
  sync_value: [0x12]
  on_packet:
    then:
      - lambda: |-
          farm::state.rx(x.data(), x.size(), millis());
```

<details>
<summary>サンプルフレームを手動でデコードする</summary>

`46 4D 01 25 01 00 00 00 01 3D` は、サンプル1の値が61%であることを表します。最初の4バイトはプロトコル、バージョン、グループを識別します。5バイト目は操作を選択します。6～9バイト目にはビッグエンディアンのシーケンス番号またはイベント ID が格納されます。10バイト目には、土壌パケットの場合は指数、呼び出しの場合はゼロが格納されます。

| 操作 | 方向 | 意味 |
| --- | --- | --- |
| 01 | センサー → モニター | 新しい測定値 |
| 02 | 作業者 → モニター | 呼び出し要求 |
| 03 | モニター → 作業者 | 無線機が要求を受信した |
| 04 | モニター → 作業者 | 誰かがモニターのボタンを押した |
| 05 | 作業者 → モニター | 作業者のデバイスが確認応答を受信した |

</details>

### デモを実行する

![シミュレーションされた水分データを表示する Farm Monitor ダッシュボード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Dashboard.png)

`Farm.html` を開き、**Connect monitor** をクリックしてモニター用 X1 を選択します。次のパケットを待ちます。ページには直近60件のサンプルが表示され、USB ログを保存できます。3台のデバイスはすべて、このページがなくても動作します。

1. **土壌に水を与える。** まず OLED の表示が変化することを確認します。次の送信時に、モニターは20～29%でオレンジ、30～49%で黄色、50～79%で緑、80～100%で青を表示します。紫色の点滅は、まだ測定値がないか、180秒間更新がないことを意味します。
2. **プローブを乾燥した土壌に移す。** 20%未満になると、モニターはオレンジ色に点滅し、下降するメロディーを再生して2回振動します。しきい値付近でアラートが繰り返されるのを防ぐため、乾燥状態は25%で解除されます。
3. **現場から呼び出す。** 作業者側のボタンを2秒間長押しして離します。オレンジ色の点滅は再試行中であることを示します。青色の点滅はモニターが呼び出しを受信したことを意味します。モニターは赤く点滅し、繰り返し振動して、`output.zephyr_pwm.set_frequency` を使って1 kHz と2 kHz の音を交互に鳴らします。
4. **呼び出し中に土壌サンプルを変更する。** 新しいパケットを待ってから、モニターのボタンをタップします。モニターは最新の土壌状態の表示に戻ります。確認応答が届くと、作業者側の X1 は短時間緑色に点灯し、振動して、上昇する3つの音を再生します。

![呼び出しと確認応答時に想定される作業者側の LED 点灯シーケンス](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-SOS.png)

:::tip
短い送信間隔が許可されている実験室で撮影する場合は、センサーを一時停止し、USER を 8 秒間長押しすると、5 秒ごとに送信されます。タップして停止し、もう一度タップすると通常の報告に戻ります。OLED カウンターには送信試行回数が記録されます。モニターで受信を確認してください。
:::

<details>
<summary>モニターが呼び出しに反応しない場合はどうすればよいですか？</summary>

土壌ノードとは別に、2 台の X1 をテストします。作業者側のボタンを 2～3 秒間長押ししてから離します。LED が点灯しない場合は、ファームウェアのラベルを確認してください。オレンジ色に点滅する場合は、モニターを `Farm.html` に接続し、`464D012502` で始まる受信フレームを探します。15 秒後にログを保存します。青色は無線での受信を示します。緑色になるまで待ち、作業者側が手動の確認応答を受信したことを確認してください。

</details>

## 技術サポートと製品に関するディスカッション

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>


<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>

