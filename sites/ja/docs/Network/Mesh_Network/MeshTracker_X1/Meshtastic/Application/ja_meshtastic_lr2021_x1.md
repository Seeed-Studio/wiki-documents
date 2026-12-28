---
description: SenseCAP MeshTracker X1 の ESPHome で Semtech LR2021 を設定し、LoRa パケットの送信と確認、2 台または 5 台のトラッカーの連携を行います。
title: ESPHome を使用した MeshTracker X1 の LR2021 開発
sidebar_label: ESPHome での LR2021
keywords:
  - ESPHome
  - LR2021
  - SenseCAP MeshTracker X1
  - LoRa
  - Zephyr PWM
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png
sku: 100087698
slug: /meshtracker_x1_lr2021_esphome_meshtastic
sidebar_position: 1
last_update:
  date: 12/15/2026
  author: Michelle
createdAt: '2026-12-15'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/ja/meshtracker_x1_lr2021_esphome_meshtastic/
---

[ESPHome](https://esphome.io/)は、マイクロコントローラー用のファームウェアを構築するためのオープンソースツールです。ハードウェアと実行したい動作をYAMLファイルに記述します。ESPHomeはその設定をC++に変換し、デバイスにインストールできるファームウェアにコンパイルします。

## X1でのESPHomeの仕組み

一方のトラッカーのボタンを押して、もう一方のLEDを点灯させる場面を想像してください。ESPHomeでは、このやり取りを2つの短い自動化処理として記述できます。1台目のトラッカーでは、ボタンのクリックをきっかけに無線送信が行われます。2台目では、パケットの受信をきっかけに確認が行われ、その後LEDが点灯します。

[SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/ja/meshtracker_x1_intro/)の3つの構成要素がこれを可能にします。

| ハードウェア | 役割 | ESPHomeでの使用方法 |
| --- | --- | --- |
| Nordic nRF52840 | Zephyr上でアプリケーションをローカル実行 | `nrf52`でビルドターゲットを選択 |
| Semtech LR2021 | LoRaパケットを無線で送受信 | `spi`と`lr2021`を設定 |
| ボタン、RGB LED、圧電ブザー | 物理的なイベントを入力とフィードバックに変換 | `binary_sensor`、`zephyr_pwm`、`rtttl`の自動化処理を接続 |

![LR2021とnRF52840の接続を示すMeshTracker X1のブロック図](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png)

ESPHomeはHome Assistantと組み合わせて使用されることが多いですが、ここではX1自体が自動化処理を実行します。2台の無線機が直接通信するため、Home Assistant、Wi-Fiネットワーク、LoRaWANゲートウェイがなくても両方の例を実行できます。

## 開発方法を選ぶ

充電済みの[SenseCAP MeshTracker X1デバイス](https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html)2台、USB-Cデータケーブル、コンピューターが必要です。以下の手順では、Windows 11とデスクトップ版のEdgeまたはChromeを使用します。115200ボーのシリアルターミナルでUSBログを確認できます。

**まずファームウェアを試す。** 以下のプロジェクトを選び、アーカイブを展開して各デバイスにイメージを書き込みます。コンパイラーをインストールしなくても、各デモで説明する実行時設定を変更できます。

**独自のアプリケーションを構築する。** [2バイトのLR2021スタータープロジェクト](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/First-packet.zip)から始めます。YAMLを編集してコンパイルし、受信側のログを確認します。このスターターでは無線リンクを切り分けているため、音声、ペアリング、複数プレイヤーの機能を追加する前にデバッグできます。

| アプリケーション | 機材 | 開発上の課題 |
| --- | --- | --- |
| [デモ1 · Find Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip) | X1を2台と猫のぬいぐるみ | 受信側は自分宛ての新しい呼び出しをどのように認識するか？ |
| [デモ2 · LoRa Orchestra V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip) | X1を2台または5台 | 複数のノードは順番と開始時刻をどのように合意するか？ |
| [デモ3 · Smart Farm](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip) | X1を2台、Wio-SX1262と土壌プローブを備えたXIAO ESP32S3を1台 | LR2021はセンサーデータの受信中に呼び出しをどのように優先できるか？ |

### YAMLに記述する内容を決める

配線や「クリック時にこれらのバイトを送信する」といった単純なルールにはYAMLを使用します。以前のパケットに依存するルールには、C++ラムダまたはヘッダーファイルを使用して状態を追跡します。Finderは最後のシーケンス番号を記憶します。Orchestraは応答したプレイヤーを記憶します。

<details>
<summary>スターターのYAMLとボードファイルを確認する</summary>

ESPHomeはYAMLからファームウェアを生成します。パッケージは、別のファイルに保存された設定の一部です。このチュートリアルでは、展開したプロジェクトを変更して再ビルドします。YAMLファイルを編集するだけでは、インストール済みのファームウェアは変更されません。

```yaml
esphome:
  name: x1-ping

packages:
  base: !include packages/base.yaml
  demo: !include packages/demo.yaml
```

- **demo/x1-ping.yaml**は2つのパッケージを読み込みます。
- **demo/packages/base.yaml**はnRF52840、USBログ、電源、PWM出力を設定します。
- **demo/packages/demo.yaml**はLR2021をボタンとLEDに接続します。
- **demo/components/x1_board**は、未使用のQSPIデバイスを無効にし、メインスタックを8192バイトに設定することで、ItsyBitsyのビルドターゲットを適合させます。このディレクトリはYAMLと一緒に保持してください。

</details>

### 変更をコンパイルする

Windowsでは、付属のUF2を直接書き込めます。コードを変更するには、Linux x86-64シェルまたはWSL2を開き、プロジェクトをLinuxディレクトリに展開して、Git、curl、tar、uvをインストールします。プロジェクトディレクトリから次のコマンドを実行します。

```bash
bash build.sh
```

スクリプトはESPHomeのソースアーカイブを検証し、設定の検証とコンパイルを実行してから、最終的なUF2を確認します。`rebuilt/zephyr.uf2`を書き込んでください。[固定されたリビジョン](https://github.com/esphome/esphome/tree/7cd1ba8a1758e599e594859a876be5ad245fa1d3)はESPHome 2027.1.0-devで、LR2021とZephyr PWMの両方の変更が含まれています。どちらのPRも外部からコピーする必要はありません。

<details>
<summary>どのファイルを編集すればよいですか？</summary>

| プロジェクト | エントリーポイント | アプリケーションロジック |
| --- | --- | --- |
| First packet | `demo/x1-ping.yaml` | `demo/packages/demo.yaml` |
| Finder | `demo/x1-cat.yaml` | `demo/finder.h` |
| Orchestra | `demo/x1-bells.yaml` | `demo/bells.h`と`demo/score.h` |
| Smart Farm | `sensor/soil.yaml`、`x1/monitor.yaml`、`x1/worker.yaml` | `sensor/moisture.h`と`x1/farm.h` |

各エントリーポイントは、対応するボードと無線のパッケージも読み込みます。各プロジェクトはそれぞれ別のディレクトリに保持してください。

</details>

最初のビルド後は、再コンパイルする前にYAMLの編集内容を検証できます。スタータープロジェクトでは、スクリプトが作成した仮想環境を使用します。

```bash
source .tools/env/bin/activate
esphome config demo/x1-ping.yaml
```

検証によって設定エラーを検出できます。C++の変更をコンパイルし、検証済みのUF2を更新するには、`bash build.sh`を再度実行します。各プロジェクトは`zephyr.uf2`という名前のファイルを生成します。それぞれのディレクトリは分けて保持してください。

## 現在の制限を理解する

これらの制限は、ここで使用するX1プロジェクトとESPHomeのリビジョンに適用されます。他のESPHomeプラットフォームやファームウェアバージョンでは、異なる機能が提供される場合があります。

> **書き込み前に** — 現在の設定を保存してください。これらのアプリケーションはMeshtasticを置き換え、生のLoRaパケットを直接やり取りします。Meshtasticメッシュには参加しません。Meshtasticに戻すには、公式のX1ファームウェアを再インストールし、設定を復元してください。

| 項目 | 考慮すべき点 |
| --- | --- |
| ボードサポート | このプロジェクトはnRF52840のビルドターゲットを適合させています。X1のピンマッピング、ローカルのボードコンポーネント、ブートローダー設定をまとめて保持してください。 |
| 更新とログ | これらのビルドでは、書き込みとログにUSBを使用します。Wi-Fi経由のOTA更新やHome Assistantダッシュボードは提供されません。 |
| 無線モード | これらの例では、サブGHz帯のLoRaを一度に1つの固定チャネルで使用します。FSK、2.4 GHz、マルチホップルーティングは対象外です。 |
| 配信とプライバシー | ローカルの送信結果だけでは受信を証明できません。例のフレームは暗号化も認証もされていません。配信を確認するには、受信側のログまたはアプリケーションの応答を使用してください。 |
| タイミング | X1は送信中にパケットを受信できません。応答のための時間を確保してください。各デバイスのクロックにはずれが生じるため、開始時刻を共有してもサンプル単位で正確な音声は保証されません。 |
| 電源と設定 | 継続的な受信とLEDはバッテリーを消費します。デモの役割と実行時設定は電源が切れるとリセットされます。 |

> **送信前に** — First packetは固定の中心周波数915.000 MHzを使用します。他のプロジェクトでは868.000 MHzも選択できます。どちらも帯域幅250 kHz、設定されたPA出力−9 dBmを使用します。周波数、アンテナ、帯域幅、出力、デューティサイクルについて、地域の規則と実験室の許可を確認してください。許可が不確かな場合は、デバイスを送信可能な状態にせず、送信ボタンを押さないでください。

## LR2021リンクを立ち上げる

独自のファームウェアを開発する場合は、この任意の実機確認を行ってください。アプリケーションを実行するだけの場合は、そのデモに記載されたZIPとブラウザーページを使用して、同じ書き込み手順に従ってください。

### 対になる2台に書き込む

1. **First packet**を展開し、トラッカーにAとBのラベルを付けます。Aだけを接続します。他のシリアルアプリケーションを閉じます。
2. `Start.html`を開き、**Enter DFU**をクリックします。AのUSBログポートを選択します。ページが1200ボーでポートを短時間開きます。
3. **X1**ドライブが表示されたら、`firmware/zephyr.uf2`をそこにコピーします。転送が完了し、ドライブが消えるまで待ちます。
4. Bでも同じ操作を繰り返します。両方のトラッカーを接続し、Bのログポートを115200ボーで開きます。再度DFUを要求する前にターミナルを閉じてください。

<details>
<summary>X1ドライブが表示されない場合は、ブートローダーとUSB接続を確認する</summary>

これらのビルドは、S140 v7を備え、アプリケーションの開始アドレスが`0x27000`であるAdafruit nRF52 UF2ブートローダーを対象としています。X1にはリセットボタンがありません。データケーブルを確認し、COMポートを解放して、ログポートで再試行してください。Finderは2つ目のコマンドポートを公開します。ドライブがすでに表示されている場合は、ポートへの接続操作を省略してください。ドライブをフォーマットしたり、中間のZephyrイメージを書き込んだりしないでください。

</details>

### SPI経由で無線機を接続する

`demo/packages/demo.yaml`を開きます。最初のブロックはSPIバスを定義します。2つ目のブロックは、チップを制御するピンとパケットの変調方法をLR2021ドライバーに指定します。以下のコード抜粋はすべて、ダウンロード可能なプロジェクトから引用しています。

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

**なぜIRQ設定が2つあるのですか？** LR2021は割り込みをDIO8に出力します。X1はその信号をnRF52840のP1.01に接続しています。無線機側で`irq_dio: 8`、マイクロコントローラー側で`irq_pin: P1.01`を設定します。`dio1_pin`を使用するSX126xの例は変更が必要です。

| 設定 | 目的 | 確認事項 |
| --- | --- | --- |
| `spi_id`、CS、リセット、ビジー | 物理チップと通信する | 上記のX1の配線に合わせる |
| `tcxo_voltage`、`tcxo_delay` | 基準発振器を起動する | このビルドでは1.6 Vと100 msを使用する |
| `frequency`、`bandwidth`、`spreading_factor` | チャネルとLoRaシンボルのタイミングを定義する | 両端の設定を一致させる |
| プリアンブルとCRC | フレームの検出と整合性の確認を支援する | 16シンボルを維持し、CRCを有効にする |
| `rx_start` | セットアップ後に受信を開始する | 両方のボードで有効にしておく |

<details>
<summary>なぜ100 msなのですか？両方の無線機を別のチャンネルに変更するにはどうすればよいですか？</summary>

[X1デバイスのプレビュー](https://deploy-preview-2112--esphome-devices.netlify.app/devices/seeed-sensecap-meshtracker-x1/)には5 msと記載されています。[PR #24062](https://github.com/esphome/esphome/pull/24062)ではX1に100 msを指定しています。固定されたバージョンのドライバーは最大100 msを受け付けます。ログにTCXOの起動失敗が報告された場合は、遅延を変更する前に電源、電圧、リセット、BUSY、SPIを確認してください。

First packetでは、YAMLの`frequency`を編集し、使用が許可されたチャンネルに合わせて両方の端末を再ビルドします。Finderでは、ブラウザーが選択されたプリセットをファームウェアに渡します。Orchestraでは、役割の選択中にボタンを使用します。[無線ドライバー](https://github.com/esphome/esphome/blob/7cd1ba8a1758e599e594859a876be5ad245fa1d3/esphome/components/lr2021/lr2021.cpp)は、新しい周波数が前回の校正周波数から20 MHz以上離れている場合、受信フロントエンドを再校正します。2つのプリセットの周波数差は47 MHzです。新しいパケットを受信して変更を確認してください。

</details>

### ボタンで送信する

P0.06のアクティブハイのユーザーボタンにはプルダウンと20 msのデバウンスが設定されています。50 ms以上1秒以下のクリックで`lr2021.send_packet`アクションが実行されます。2つの16進数値がペイロードです。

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

次のブロックは`lr2021:`の**内部**に配置します。ESPHomeは`x`にバイト列を、`rssi`と`snr`に信号の測定値を渡します。バッファーの要素にアクセスする前に長さを確認してください。この例では、受信したすべてのパケットをログに記録し、期待する2バイトの場合にのみLEDを点灯します。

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

**試してみましょう。** Aを約0.3秒間押して離します。Bが350 ms間緑色に点滅することを確認します。AとBを入れ替えて繰り返します。送信側は送信前にリクエストを出力します。相手側のデバイスのログで受信を確認してください。

| 受信側の項目 | 期待される結果 |
| --- | --- |
| サイズ | ちょうど2バイト |
| 16進数 | 区切り文字に関係なく、58に続いて31 |
| RSSI | dBm単位の受信信号強度 |
| SNR | dB単位の信号対雑音比 |

**不一致を試してみましょう。** Aが送信する2バイト目だけを`0x32`に変更し、Aを再ビルドして書き込みます。Bは新しいバイト列をログに記録しますが、LEDは消灯したままになります。これにより、無線リンクの問題と、フィルターによるペイロードの拒否を区別できます。続行する前にAを元に戻してください。

<details>
<summary>代わりにpacket_interfaceを使用するのはどのような場合ですか？</summary>

バイト列を自分で制御し、独自のフレーム形式が必要な場合は、生データの送信アクションと受信コールバックを使用します。LR2021は、エンティティの状態を共有するために、パケットインターフェースを介したESPHomeの[パケット転送](https://esphome.io/components/packet_transport/)にも対応しています。両方の端末に互換性のあるプロトコルが必要です。これらの例は独自のフレームを実装しており、自動ルーティングや配信確認は使用しません。

</details>

## デモ1 · Xixiを探す

**目標** — 受信機を猫のぬいぐるみのそばに隠し、もう1台のX1を使って音を鳴らします。技術的な課題は、重複した呼び出しが届いても1回だけ受け付けることです。

**ハードウェア** — X1を2台、USBデータケーブルを2本、ぬいぐるみを1つ用意します。ブザーを耳や生きた動物に近づけないでください。

[Find Xixiをダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip)

### 携帯機とタグをペアリングする

1. 両方のX1にFinderのUF2を書き込みます。DFUとセットアップには`web/X1.html`を使用します。書き込み後はBだけを接続したままにします。
2. **Connect cat tag**を選択し、Bのコマンドポートを選びます。**No reply**と表示された場合は、もう一方のCOMポートを試してください。Aを接続し、**Connect handheld**を選択します。
3. 使用が許可されたプリセットと4桁のコードを選びます。**Authorized lab use**にチェックを入れ、**Apply to both**を選択します。Aに**Armed**、Bに**Listening**が表示され、周波数が同じであることを確認します。
4. Aをタップします。短い音が2回鳴り、青く点滅すると、送信側での送信を示します。Bが緑色に点灯し、長めのメロディーが鳴ると、受信を示します。**Radio activity**のシーケンス番号が一致することを確認します。呼び出しの間は5秒待ちます。

![2台のトラッカーを接続する前のFinderコンソール](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Xixi.png)

### ボタンからブザーまでの呼び出しを追跡する

携帯機をタップすると`find_cat`が実行されます。フレームを作成して送信し、送信側で成功すると短い音を2回鳴らします。タグはメロディーを再生する前に受信したバイト列を確認します。USBコンソールは各トラッカーの情報を個別に読み取ります。

**無線で何が送られますか？** ペアコードが1225の場合、最初の呼び出しには次のバイト列が含まれます。

| シグネチャ | バージョン | ASCII形式のペアコード | シーケンス番号、上位バイトが先 |
| --- | --- | --- | --- |
| `43 41 54` | `01` | `31 32 32 35` | `00 01` |

<details>
<summary>受信フィルターを確認してメロディーをカスタマイズする</summary>

`demo/finder.h`では、タグは新しいシーケンス番号を受け付ける前に、セッション、役割、クールダウン、長さ、ペアコードを確認します。コードは平文で送信され、認証機能はありません。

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

送信側は`id(radio).transmit_packet(packet)`を呼び出し、ドライバーの戻り値を確認できるようにします。受信側は無線による受信確認を送信しません。ブラウザーはUSB経由でBのカウントを別途取得します。

`demo/packages/demo.yaml`では、受信コールバックが次のスクリプトを実行します。2つ目のコロン以降のRTTTLの音符を編集し、タグを再ビルドします。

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

[PR #24070](https://github.com/esphome/esphome/pull/24070)はRTTTL再生と動的な音程制御を追加します。Aの2つの音には`output.zephyr_pwm.set_frequency`を使用します。RGBはPWM0で1 kHzから、P0.25の圧電ブザーはPWM1で2 kHzから開始します。PWMブロックを分けることで、LEDの周期を変えずにブザーの音程を変更できます。

</details>

セッションは10分間続きます。USBを抜くとリアルタイムの読み取り値は表示されなくなります。充電されたトラッカーは、電源が入ったままであればタイムアウトまで動作を続けられます。セッションを早期に終了するには、両方が接続されている間に**Stop**を選択します。リセット後は両方を再設定してください。

**結果を確認しましょう。** 送信したシーケンス番号とタグが受信したシーケンス番号が一致することを確認します。5秒以内にもう一度タップします。クールダウンにより、次の呼び出しは抑制されるはずです。少なくとも5秒待ってからもう一度試します。次に受け付けられた呼び出しには、新しいシーケンス番号が付くはずです。

{/* 写真1 • TXとRXのシーケンス番号が一致し、タグのLEDが緑色に点灯しているFind Xixi */}

## デモ2 · LoRa Orchestra V2

**目標** — メロディーをトラッカーから次のトラッカーへと受け渡し、その後、すべての演奏者が*ジングルベル*の異なるパートを一緒に演奏します。X1を2台用意して始めます。ベース、アルペジオ、ベル用にさらに3台追加します。

次の課題は、**次に誰が演奏するか**、そして**全員がいつ開始するか**を決めることです。各X1はそれぞれの楽譜を保存しています。LoRaは制御メッセージを運ぶため、音符ごとに無線で往復通信する必要はありません。

[Orchestra V2をダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip)

### まず二重奏を設定する

`Start.html`を使用して**すべてのデバイスにV2**を書き込みます。FinderとOrchestra V1は参加できません。両方のLEDが赤く点灯した状態から始めます。役割の選択中に6秒間押して離すと、プリセットが切り替わります。白い点滅が2回なら868 MHz、1回なら915 MHzを示します。電源投入時の初期値は915 MHzです。演奏者が応答を送信する場合があるため、役割を確定する前に使用が許可されていることを確認してください。

| 演奏者 | 電源投入後のタップ回数 | 選択時の色 | 二重奏 | 5人の演奏 |
| --- | --- | --- | --- | --- |
| B | 1 | 緑 | ハーモニー | ハーモニー |
| C | 2 | 青 | — | ベース |
| D | 3 | 黄 | — | アルペジオ |
| E | 4 | 紫 | — | ベル |
| A | 5 | 白 | 指揮者 | — |
| A | 0 | 赤 | — | 指揮者 |

1. **最初にBを確定します。** 1回タップして緑色にします。2秒間押して離します。2.2秒ごとに短く点滅すれば準備完了です。
2. **最後にAを確定します。** 二重奏の場合は、5回タップして白色にし、2秒間押します。5人で演奏する場合は、先にBからEを確定し、Aには赤色を使用します。
3. **Aを1回タップします。** 上昇する音と、演奏者間で受け渡されるメロディーを聴きます。その後、合奏が始まり、緑色の点灯で終了します。演奏中にAをタップすると停止を一斉送信します。演奏者が停止を受信しなかった場合は、そのボタンを2秒間押して個別に終了します。

**結果を確認しましょう。** 受け渡しは、上昇する5つの音と5つの短いフレーズを通して進みます。二重奏ではAとBが交互に演奏します。合奏中は各演奏者がそれぞれのパートを演奏します。全員が緑色に点灯すると、約76秒間の演奏が終了したことを示します。

{/* 写真2 • 合奏中に役割順に並んだ5台のX1 */}

### 無線メッセージを追跡する

| 操作 | 送信者 | 受信側の動作 |
| --- | --- | --- |
| 1 · PREP | A | セッションとグループの人数を記録する |
| 2 · READY | 各演奏者 | Aが各役割の応答ビットを蓄積する |
| 3 · PASS | 現在のソロ演奏者 | 次の演奏者が新しい順番を受け付け、重複を無視する |
| 4 · START | A | 残りの遅延を自身の時計に加算し、ローカルの楽譜の演奏を予約する |
| 5 · STOP | A | 実行中の演奏を終了する |

<details>
<summary>12バイトのパケットをデコードして準備状態を確認する</summary>

`demo/bells.h` を確認します。最初の3バイトは Orchestra V2 を識別します。続いて操作、演奏者数、送信者のインデックスが入ります。最後の6バイトには、32ビットのセッション ID と、ターン番号や残り遅延時間（ミリ秒）などの16ビット値が入ります。

```cpp
 template<class IO> bool send(IO &io,int op,int val){
   uint8_t b[12]={'X','B',2,uint8_t(op),uint8_t(n),uint8_t(role())};
   for(int i=0;i<4;i++)b[6+i]=uint8_t(session>>(24-8*i));
   b[10]=uint8_t(val>>8);b[11]=uint8_t(val);
   return io.tx(b,12);
 }
```

二重奏の場合、A はビット0と1を期待するため、値は `0x03` になります。5人の場合は `0x1F` です。演奏者が不在の場合、A は開始せずに赤く点滅します。USB ログで `mask=03` または `mask=1f` を確認してください。同じ場所で2つのグループを同じ周波数で使用しないでください。グループ認証はありません。

A は3つのカウントダウンパケットを送信します。各演奏者は、最初に受信した有効なパケットを使用します。後続のパケットでは送信時間を26ミリ秒と見積もります。開始後、デバイスの時計にずれが生じることがあります。ローカルのエポック値は起点が異なるため、数値を比較しても音の同期は測定できません。

</details>

<details>
<summary>V2 を聴いてテンポマップを編集する</summary>

これらは楽譜から生成された合成プレビューです。実際の X1 のブザーは異なる音がします。

**二重奏**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Duet.mp3"></audio>

**5人の演奏**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Five.mp3"></audio>

**フィナーレ**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Finale.mp3"></audio>

`demo/score.h` の `tick` の各エントリは、各小節における8分音符1つの長さをミリ秒単位で表します。値が240の場合は125 BPM、160の場合は187.5 BPM になります。全体のプレビューの約56秒付近では、演奏者が短いフレーズを掛け合ってから加速します。

```cpp
constexpr int tick[]={
 240,240,236,236,228,224,218,214,
 210,206,202,198,194,190,186,220,
 208,208,200,200,192,188,184,220,
 288,252,
 188,180,174,168,164,160,208,282
};
```

アンサンブルは Zephyr PWM ドライバーの `update_frequency()` をローカルタイマーとともに使用します。すべてのトラッカーで同じテンポマップを変更し、グループ全体を再ビルドしてください。導入部のリレーには別の固定ビートが使われます。

</details>

**演奏者が不在の場合を試す。** トラッカーが2台しかない状態で、赤色の5人用指揮者を選択し、B を緑色で確定します。準備状態の確認後、A が赤く点滅するはずです。待機中に A を2秒間長押しして選択状態に戻し、白色を選んで二重奏にします。

### Find Xixi と LoRa Orchestra のトラブルシューティング

| 症状 | 最初に確認すること |
| --- | --- |
| 送信側にリクエストが表示されるが、受信側には何も記録されない | 受信側のログポート、ファームウェアの一致、周波数、帯域幅、SF、同期ワード、ヘッダー設定を確認する |
| 受信側にバイトが記録されるが、LED が点灯しない | ペイロードの正確な長さとバイト列を受信フィルターと照合する |
| 探索側に異なるカウントが表示される | シーケンス番号、クールダウン、セッションの有効期限を確認する。いずれかのボードがリセットされた後は再適用する |
| Orchestra が赤く点滅する | 準備状態のマスク、役割、チャンネルを確認する。リレーが途切れると約21秒後にタイムアウトすることがある |
| 以前に割り当てた役割が消える | Orchestra は待機中、役割の確定から30分後に選択状態に戻る。電源の入れ直しでも役割はリセットされる |

## デモ 3 · 優先呼び出しボタン付き土壌モニター

X1 の LR2021 は SX1262 からデータを受信できるでしょうか？このプロジェクトでは、XIAO が数百ミリ秒ごとに土壌水分を測定し、1分ごとに測定値を送信します。モニター用の X1 はその測定値を色で表示します。もう1台の X1 は、作業者が注意を促すための呼び出しに使用します。モニターは呼び出し中も土壌の測定値を受信し続けるため、呼び出しを確認するとすぐに最新の測定値を表示できます。

[Smart Farm プロジェクトをダウンロード · ファームウェア、ESPHome ソース、USB ダッシュボード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip)

:::caution
これらのイメージは、許可された実験室での試験用に **915 MHz** を使用します。使用前に、この周波数、帯域幅、出力、送信間隔について使用許可を確認してください。これは作業者1人を対象とした直接 LoRa 通信の試作品です。認証、配信保証、アラームの永続保存はありません。緊急対応には絶対に使用しないでください。書き込みを行うと、Meshtastic を含む既存のアプリケーションが置き換えられます。
:::

### 3つのノードを組み立てる

![土壌ノード、モニター、作業者用無線機の役割](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Nodes.png)

| 役割 | ハードウェア | `firmware/` 内のファイル |
| --- | --- | --- |
| 土壌センサー | [Wio-SX1262 搭載 XIAO ESP32S3](https://wiki.seeedstudio.com/ja/wio_sx1262_with_xiao_esp32s3_kit/)、 <br/>[XIAO 拡張ボード](https://wiki.seeedstudio.com/ja/Seeeduino-XIAO-Expansion-Board/) <br/>[Grove 水分センサー](https://www.seeedstudio.com/Grove-Moisture-Sensor.html) | `XIAO-Farm.factory.bin` |
| モニター | デスクに設置する SenseCAP MeshTracker X1 | `X1-monitor.uf2` |
| 作業者 | 現場で携帯する SenseCAP MeshTracker X1 | `X1-worker.uf2` |

![ハードウェアの取り付け](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/20261216-141052.jpg)

1. Grove 水分センサーのプローブをアナログ **A0/D0** Grove ポートに接続します。 
2. XIAO の BOOT を押しながら USB を接続し、その後ボタンを離します。[Espressif のウェブ書き込みツール](https://espressif.github.io/esptool-js/)で XIAO を接続し、単一のファクトリーイメージを **0x0** に指定して書き込み、ボードをリセットします。
3. X1 を1台ずつ接続します。展開した `Farm.html` をデスクトップ版 Chrome または Edge で開き、**X1 • Enter DFU** をクリックしてシリアルポートを選択します。対応する UF2 を **X1** ドライブにコピーします。再起動後、各ユニットにラベルを付けます。ドライブが表示されない場合は、セクション4の1200ボーの手順を繰り返します。

<details>
<summary>OLED と無線機を同時に動作させられる理由</summary>

OLED は D4/D5（GPIO5/6）でアドレス 0x3C の I²C を使用します。拡張ボードのボタンは D1（GPIO2）を使用します。無線機は GPIO7/8/9 の SPI と、CS、リセット、ビジー、DIO1、RX 有効化用の底面コネクター（GPIO41/42/40/39/38）を使用します。センサーノードは送信のみを行います。GPIO3 は SD カードを非選択状態に保ちます。Wio-SX1262 のピン配置が異なる場合は、配線と設定の見直しが必要です。

</details>

### 2種類の土壌サンプルで校正する

![乾いた土壌では USER を2秒、湿った土壌では5秒長押しし、タップして送信する](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Calibration.png)

**拡張ボードの USER ボタン**を使用します。操作はボタンを離したときに実行されます。送信を一時停止した状態から始めます。

| 手順 | 操作 | OLED |
| --- | --- | --- |
| 乾燥時の基準値 | プローブを乾いた土壌に挿し、電圧が安定するまで約5秒待ってから USER を2秒間長押しする | DRY SAVED |
| 湿潤時の基準値 | 水を与えて水切りした土壌に同じ深さで挿す。測定値が安定するまで待ち、5秒間長押しする | WET SAVED |
| 開始 | 保存のために3秒待ってから USER をタップする | TX 60s と試行回数 |
| 一時停止 | もう一度タップする | PAUSED / TAP |

**CHECK DRY/WET** と表示された場合、湿潤時の測定値は乾燥時の測定値より少なくとも 0.10 V 高くなければなりません。新しい乾燥時の基準値を保存すると、湿潤時の基準値は消去されます。指数は2つの電圧を 0～100% に換算したものです。この値は使用する土壌と挿入深度に対する相対値です。電極の腐食を抑えるため、デモの後はプローブの電源を切ってください。校正値は再起動後も保持されます。送信は常に一時停止状態で始まります。

### ESPHome でパケットの流れを追う

`sensor/soil.yaml` と `x1/packages/demo.yaml` を比較します。両方の無線機は SF7、帯域幅 250 kHz、CRC、16シンボルのプリアンブルを使用します。SX1262 は展開された同期レジスター `[0x14, 0x24]` に書き込みます。LR2021 は対応するバイト `[0x12]` を受け付けます。センサーは −3 dBm、X1 は −9 dBm を使用します。これらは実験用の設定です。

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

`46 4D 01 25 01 00 00 00 01 3D` は、61% のサンプル1を表します。最初の4バイトはプロトコル、バージョン、グループを識別します。5バイト目は操作を選択します。6～9バイト目にはビッグエンディアンのシーケンス番号またはイベント ID が入ります。10バイト目には、土壌パケットの場合は指数、呼び出しの場合はゼロが入ります。

| 操作 | 方向 | 意味 |
| --- | --- | --- |
| 01 | センサー → モニター | 新しい測定値 |
| 02 | 作業者 → モニター | 注意を促す呼び出し |
| 03 | モニター → 作業者 | 無線機がリクエストを受信した |
| 04 | モニター → 作業者 | 人がモニターのボタンを押した |
| 05 | 作業者 → モニター | 作業者のデバイスが確認応答を受信した |

</details>

### デモを実行する

![シミュレーションされた水分データを表示する Farm Monitor ダッシュボード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Dashboard.png)

`Farm.html` を開き、**Connect monitor** をクリックしてモニター用 X1 を選択します。次のパケットを待ちます。ページには直近60件のサンプルが表示され、USB ログを保存できます。3台のデバイスはすべて、このページがなくても動作します。

1. **土壌に水を与える。** まず OLED の表示が変化することを確認します。次の送信時に、モニターは 20～29% でオレンジ、30～49% で黄色、50～79% で緑、80～100% で青を表示します。紫色の点滅は、まだ測定値がないか、180秒間更新がないことを意味します。
2. **プローブを乾いた土壌に移す。** 20% 未満になると、モニターはオレンジ色に点滅し、下降するメロディーを再生して2回振動します。しきい値付近で警告が繰り返されるのを防ぐため、乾燥状態は 25% で解除されます。
3. **現場から呼び出す。** 作業者側のボタンを2秒間長押しして離します。オレンジ色の点滅は再試行中であることを示します。青色の点滅はモニターが呼び出しを受信したことを意味します。モニターは赤く点滅し、繰り返し振動し、`output.zephyr_pwm.set_frequency` を使用して 1 kHz と 2 kHz の音を交互に鳴らします。
4. **呼び出し中に土壌サンプルを変更する。** 新しいパケットを待ってから、モニターのボタンをタップします。モニターは最新の土壌状態の表示に戻ります。確認応答が届くと、作業者側の X1 は短時間緑色に点灯し、振動して、上昇する3つの音を再生します。

![呼び出しと確認応答時に想定される作業者側の LED 点灯シーケンス](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-SOS.png)

:::tip
より短い送信間隔が許可されている実験室で撮影する場合は、センサーを一時停止し、USER を8秒間長押しすると5秒ごとに送信されます。タップして停止し、もう一度タップすると通常のレポートに戻ります。OLED カウンターには送信試行回数が記録されます。モニターで受信を確認してください。
:::

<details>
<summary>モニターが呼び出しに反応しない場合はどうすればよいですか？</summary>

土壌ノードとは切り離して、2台の X1 をテストします。作業者側のボタンを2～3秒間押してから離します。LED が点灯しない場合は、ファームウェアのラベルを確認してください。オレンジ色に点滅する場合は、モニターを `Farm.html` に接続し、`464D012502` で始まる受信フレームを探します。15秒後にログを保存します。青色は無線での受信を示します。緑色になるまで待ち、作業者側が手動の確認応答を受信したことを確認してください。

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

