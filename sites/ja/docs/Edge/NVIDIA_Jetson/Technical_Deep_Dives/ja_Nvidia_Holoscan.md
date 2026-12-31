---
description: 'リアルタイムセンサーデータ処理とフィジカル AI のプラットフォームである NVIDIA Holoscan を紹介します。Holoscan Sensor Bridge、Holoscan SDK のオペレーター、ゼロコピーデータ転送、CPU コアのピン留めによる GPU 分離、マルチレートの時間的契約、HoloHub エコシステム、Jetson Orin Nano Super 上で 30.3 FPS で動作する YOLOX Nano 物体検出デモを取り上げます。'
title: NVIDIA Holoscan
keywords:
  - jetson
  - holoscan
  - フィジカル AI
  - センサーブリッジ
  - hsb
  - リアルタイム
  - 低遅延
  - ゼロコピー
  - オペレーター
  - holohub
  - tensorrt
  - yolox
  - 時間的契約
  - CUDA グリーンコンテキスト
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_holoscan
last_update:
  date: 12/31/2026
  author: youjiang
createdAt: '2026-12-31'
url: https://wiki.seeedstudio.com/ja/jetson_holoscan/
updatedAt: '2026-12-31'
---

## 背景と概要

NVIDIA Holoscan は、リアルタイムのセンサーデータ処理とフィジカル AI のためのハードウェアおよびソフトウェアプラットフォームです。主に、高スループット、低遅延、マルチセンサーフュージョンを実現する AI アプリケーションの構築に使用されます。

カメラ、LiDAR、IMU、超音波センサーなどのデバイスが生成するデータの収集、転送、前処理、AI 推論、融合、可視化、制御動作の出力を行い、NVIDIA GPU を使用して処理パイプライン全体を高速化できます。

Holoscan は当初、医療機器に重点を置いていましたが、その後、ロボティクス、産業検査、科学機器などの分野に拡大しました。その価値は、幅広い低レベルの計算技術とデータ転送技術を、単一の統合されたリアルタイム処理フレームワークにまとめることにあります。

## Holoscan を選ぶ理由

従来のエッジ AI システムでは、生のセンサーデータから AI 推論を完了するまでに、通常は複数の処理段階を経ます。マシンビジョンアプリケーションを例に取ると、カメラで撮影した画像は、検出結果が得られるまでに、ドライバーによる受信、メモリバッファリング、画像の前処理、AI 推論、後処理を経る必要があります。

システムに複数の高速センサーを接続すると、従来のアーキテクチャでは次のような問題が発生しがちです。

- **データ転送のオーバーヘッドが大きい：** メモリコピーを繰り返すと、大量のシステムリソースを消費する可能性があります。
- **CPU 負荷が高い：** データの受信、変換、タスクのスケジューリングによって、CPU の計算能力が大幅に消費される可能性があります。
- **エンドツーエンドの遅延が大きい：** AI モデルの推論が高速でも、処理チェーン全体では大きな遅延が生じる可能性があります。
- **マルチセンサーフュージョンが難しい：** センサーの種類によって、データ形式、転送プロトコル、取得レートが異なります。
- **リアルタイム性能が不十分：** 複数のタスクを並列実行すると、システム負荷の変動によって処理遅延が変動する可能性があります。

Holoscan の設計目標は、AI 推論の高速化だけにとどまりません。センサー入力から計算結果の出力まで、データ処理チェーン全体を最適化します。他の高速化フレームワークと比べて、Holoscan はデータ入力側により重点を置いています。

## NVIDIA Holoscan Sensor Bridge

[NVIDIA Holoscan Sensor Bridge（HSB）](https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction)は、リアルタイムのデータストリーミング向けに設計された Ethernet ベースのセンサー技術であり、NVIDIA エッジ AI プラットフォームにおける高速センサーフュージョンとアクチュエーターの統合を簡素化します。FPGA インターフェースを介して高速センサーデータを GPU メモリに直接ストリーミングするための標準 API とオープンソースソフトウェアを提供します。

HSB は、カメラ、LiDAR、モーター、RF ADC/DAC など、さまざまなセンサーやアクチュエーターの統合に使用できます。対応するインターフェースの詳細は、FPGA のハードウェア設計とファームウェアの実装によって異なります。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/hsb.PNG" alt="NVIDIA Holoscan Sensor Bridge architecture: sensors and actuators on the left, the HSB bridge in the middle, and edge and data center systems on the right" /></div>

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_transfer.PNG" alt="Comparison between traditional sensor data transfer routed through CPU memory and HSB-based direct transfer into GPU memory" /></div>

HSB は Holoscan SDK を使用するための必須要件ではありません。開発者は USB、MIPI CSI、GMSL などの方法でデータを取得し、Holoscan のソフトウェア処理パイプラインに入力することもできます。

## NVIDIA Holoscan SDK

[Holoscan SDK](https://docs.nvidia.com/clara-holoscan/sdk-user-guide/index.html) は、リアルタイムのストリーミングデータ処理のためのソフトウェア開発フレームワークです。複雑なデータ処理タスクを独立した計算ユニットに分割し、データフローグラフを通じて接続することで、完全なアプリケーション処理パイプラインを構成します。

**オペレーター**は、Holoscan アプリケーションの基本的な処理単位です。各オペレーターは、画像取得、画像形式の変換、AI 推論、データ融合、可視化など、独立したタスクを一つ処理できます。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holoscan_software.PNG" alt="Holoscan SDK layered architecture: accelerated libraries, I/O/AI/visualization libraries, operators, Python/C++/Graph Composer interfaces, and reference applications" /></div>

Holoscan SDK 5.x では、フィジカル AI アプリケーション向けのリアルタイムデータ処理アーキテクチャがさらに強化されています。HoloMQ ゼロコピープロセス間通信機構と時間的契約が導入され、処理タスクがいつ起動されるか、どの入力サンプルが選択されるか、古くなったデータをどのように扱うかを、開発者がより明示的に記述できるようになりました。

## 低遅延のリアルタイム計算はどのように実現されるか

フィジカル AI アプリケーションでは、計算能力だけでは不十分です。処理速度だけが重要な指標ではなく、システムが想定された時間内にデータ処理を完了できるかどうかも同様に重要です。Holoscan は主に次の仕組みによって、システム全体のリアルタイム計算能力を最適化します。

### ゼロコピーデータ転送

従来の処理では、異なるメモリ空間間でデータを繰り返しコピーする必要がある場合があります。高解像度・高フレームレートの画像やマルチチャネルのセンサーデータでは、こうしたコピーによって余分な遅延とメモリ帯域幅の消費が発生します。Holoscan は、ゼロコピー通信、GPU メモリ管理、対応する直接データ転送技術によって不要なデータ移動を最小限に抑え、より多くの計算リソースを実際のデータ処理タスクに割り当てます。

### GPU リソースの分離と CPU コアのピン留め

複数の AI モデル、ビジョンアルゴリズム、制御タスクが同時に実行されると、GPU と CPU のリソースを奪い合い、タスクの実行時間が変動する可能性があります。Holoscan は、CUDA Green Contexts や CPU コアのピン留めなどの技術を組み合わせて計算リソースを適切に割り当て、異なる計算タスク間の干渉を軽減できます。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_flow.png" alt="GPU resource isolation with CUDA green contexts and CPU core pinning for concurrent sensing, fusion, and control tasks" /></div>

例えば、視覚認識、センサーフュージョン、ロボット制御の各タスクに対応する GPU リソースを割り当て、一部の計算タスクを専用の CPU コアにピン留めすることで、他のバックグラウンドタスクが重要な計算経路に与える影響を抑えることができます。

この仕組みの意義は、平均遅延を短縮するだけでなく、遅延のばらつきを抑え、システム動作の予測可能性を高めることにもあります。

### マルチレートセンサー処理

実際のアプリケーションでは、通常、センサーごとに取得レートが異なります。異なるレートのデータ間で正しいタイミング関係を確立することは、マルチセンサーフュージョンにおける重要な課題です。Holoscan SDK 5.x は、時間的契約を使用して、オペレーターの実行タイミング、入力サンプルの選択方法、異常データの処理方法を記述し、パイプラインの実行前にこれらのルールを検証します。これにより、開発者はより信頼性の高いマルチレートセンサー処理システムを構築できます。

## HoloHub：開発者エコシステム

[HoloHub](https://github.com/nvidia-holoscan/holohub) は、Holoscan を中心に構築されたオープンな開発者エコシステムです。開発者向けに、リファレンスアプリケーション、開発チュートリアル、機能モジュール、性能ベンチマークのリソースを提供します。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holohub.png" alt="HoloHub source registry and discovery center linking applications, tutorials, benchmarks, sensor bridge, finance, partner modules, the SDK, and the archive" /></div>

開発者はこれらのオープンソースリソースを利用して、Holoscan アプリケーションの開発方法をすばやく学び、既存のサンプルを基に独自のリアルタイム AI アプリケーションを構築できます。

## Holoscan と他の NVIDIA スタックとの関係

NVIDIA には、CUDA、TensorRT、DeepStream、Isaac ROS など、すでに多くの技術フレームワークがあります。では、Holoscan は NVIDIA の技術エコシステム全体の中でどのような位置を占めるのでしょうか。

これらの技術は互いに置き換わるものではなく、異なる層やアプリケーション要件を対象とする技術コンポーネントです。例えば、Jetson ベースのロボットシステムでは、Holoscan でリアルタイムセンサー処理パイプラインを構築し、TensorRT で AI モデルの推論を高速化し、ROS 2 を通じてロボットのナビゲーション、動作計画、制御モジュールと連携できます。

## 事例：Holoscan による物体検出ワークフローの構築

Holoscan の基本概念と動作原理を確認したところで、簡単な物体検出の例を通じて、Holoscan が Jetson 上でリアルタイム AI アプリケーションをどのように構築するかを見ていきましょう。

この例では、計算プラットフォームとして NVIDIA Jetson Orin Nano Super を使用します。Holoscan SDK で動画処理パイプラインを構築し、TensorRT で YOLOX Nano 物体検出モデルを高速化することで、リアルタイムの動画デコード、物体検出、結果の可視化を実現します。

### テスト環境

| 項目 | 構成 |
|---|---|
| ハードウェアプラットフォーム | Jetson Orin Nano Super 8GB |
| オペレーティングシステム | JetPack 7.2 |
| Holoscan SDK | 5.1.0（コア） |
| CUDA | 13.2 |
| TensorRT | 10.16 |
| AI モデル | YOLOX Nano |
| 推論精度 | FP16 |
| 動画解像度 | 1280 × 720 |

### ワークフローの設計

Holoscan では、物体検出アプリケーション全体を、データフローグラフで接続された 3 つの独立したオペレーターに分割できます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/workflow.png" alt="Object detection workflow: Video Input, Reader Operator, Detect Operator, Screen Operator, and Result Display" /></div>

各オペレーターは、比較的独立したタスクを一つ処理します。

- **読み取りオペレーター：** ローカルの動画ファイルを読み込み、Jetson のハードウェア動画デコーダーで動画をデコードし、画像データを継続的に出力します。
- **検出オペレーター：** 入力画像を前処理し、TensorRT を呼び出して AI 推論を実行し、後処理を行って、元の画像に検出枠、オブジェクトのクラス、信頼度スコアを描画します。
- **画面表示オペレーター：** 処理済みの画像と検出されたオブジェクトの数を受け取り、検出結果を画面にリアルタイムで表示します。

このモジュール設計により、開発者は各オペレーターを個別に開発、デバッグ、再利用でき、実際の要件に応じてアプリケーション全体の処理フローを柔軟に調整できます。

### Holoscan を使用したアプリケーションの構築

Holoscan SDK は、Python と C++ の両方の開発インターフェースを提供しています。ここでは Python を例に、オペレーターの定義方法とデータフローグラフの構築方法を説明します。

まず、オブジェクト検出オペレーターを定義します。

```Python
import holoscan as hs

class Detect(hs.Operator):
    frame = hs.Input(hs.pyobject)
    result = hs.Output(hs.pyobject)

    def compute(self, ctx):
        image = self.frame.receive_data()
        count = detector.draw(image)
        self.result.emit((image, count))
```

上記のコードでは：

- `hs.Input()` と `hs.Output()` は、それぞれオペレーターの入力ポートと出力ポートを定義します。
- `compute()` は、オペレーターの中核となる処理ロジックを定義します。
- `receive_data()` は、上流のオペレーターから画像を受け取ります。
- `detector.draw()` は、この例でカプセル化された TensorRT 推論と後処理のルーチンを呼び出します。
- `emit()` は、処理結果を下流のオペレーターに送信します。

すべてのオペレーターを定義した後、次のコードでそれらを完全なオブジェクト検出ワークフローにまとめます。

```Python
# Create the data-flow graph
graph = hs.Graph("road_detection")

# Create Operators
reader = graph.op(Reader, "reader")
detect = graph.op(Detect, "detect")
screen = graph.op(Screen, "screen")

# Establish data connections between Operators
graph.add_flow(reader.frame, detect.frame)
graph.add_flow(detect.result, screen.result)

# Compile and run the application
plan = hs.compile(graph)
session = hs.run(plan)
```

このように、アプリケーション全体の処理ロジックは、上記のデータフローグラフと一対一で対応しています。開発者が各オペレーターの機能、データの受け渡し関係、実行条件を定義すると、Holoscan はそれらの定義に従ってアプリケーションを構成し、実行をスケジューリングします。

さらに、Holoscan 5.1 は時間的契約を通じてオペレーターの実行タイミングを制御できます。例えば、動画読み取りオペレーターに次のコードを追加します：

```Plain Text
def contract(self):
    return hs.Contract().trigger(
        hs.OnClock(period=hs.time.ms(33))
    ).complete_after(622)
```

このコードは、動画読み取りオペレーターを 33 ミリ秒ごとに 1 回実行し、622 回の実行後に終了するように設定します。これにより、動画は約 30 FPS の速度で処理されます。より複雑なマルチセンサーアプリケーションでは、開発者は時間的契約を使用して、各センサーストリームのトリガー条件、サンプルの選択、データ同期のルールを定義することもできます。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/run.gif" alt="Real-time YOLOX Nano road vehicle detection on Jetson Orin Nano Super with bounding boxes, class labels, and confidence scores" /></div>

上図のように、Jetson は道路上の乗用車やトラックなどのオブジェクトをリアルタイムで認識し、動画フレーム内に各オブジェクトの位置、クラス、信頼度を表示できます。

この実験では、Jetson Orin Nano Super が動画の全 622 フレームの処理を完了し、実測フレームレートは **30.3 FPS** に達しました。これは、動画の元の再生速度でのリアルタイム処理要件を満たしています。

この一連の処理では、動画のデコード、画像の前処理、AI 推論、後処理、結果の表示がすべて Jetson 上でローカルに完了し、クラウドの計算リソースには依存しませんでした。これは、エッジ AI ビジョンアプリケーションにおける Jetson の計算能力を十分に示しています。

完全なデモプロジェクトについては、こちらを参照してください：[完全なオブジェクト検出サンプルプロジェクトをダウンロード（ソースコード、モデル、デプロイ手順）](https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/Jetson-Road-Demo.zip)

## まとめ

人工知能がデジタル世界から物理世界へと徐々に進出するにつれ、エッジコンピューティングデバイスが直面する課題は、より大規模な AI モデルを実行する方法だけではなく、環境認識からインテリジェントな意思決定までの計算プロセス全体を、より効率的かつ確実に完了する方法へと変化しています。Holoscan は、次世代ロボット、インテリジェント医療機器、産業用ビジョンシステム、フィジカル AI アプリケーションを構築するための重要な技術基盤となります。

## 参考資料

- https://docs.nvidia.com/holoscan/sdk-user-guide/introduction/overview
- https://nvidia-holoscan.github.io/#overview
- https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
