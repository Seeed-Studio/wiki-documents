---
title: "2.3 カメラキャリブレーション：内部・外部パラメータの理解からステレオキャリブレーションの完了まで"
description: "移動ロボットのフルスタックコース：2.3 カメラキャリブレーション：内部・外部パラメータの理解からステレオキャリブレーションの完了まで"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_camera_calibration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 2.3 カメラキャリブレーション：内部・外部パラメータの理解からステレオキャリブレーションの完了まで

## コース概要

カメラはフレームを撮影しますが、各ピクセルが現実世界のどこに位置するかを自ら知ることはできません。キャリブレーションは、この欠けている幾何学的な関係を補います。画像の歪み補正、SLAM による自己位置推定、ステレオ測距、3D 再構成、ロボットによる把持は、いずれも同じキャリブレーション結果を利用します。このレッスンでは、抽象的なパラメータ群を、ROS2 ノードが直接読み込んで検証できる `camera_info` 設定に変換します。

### 始める前に：このレッスンで学ぶこと

| 段階     | 理解すること                                                | 最終的にできること                                          |
| --------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 解釈 | ピクセルと空間の対応関係、および内部・外部パラメータがそれぞれ何を表すか | パラメータをブラックボックスとして扱わずにキャリブレーション結果を読み取る |
| 撮影   | チェスボードをさまざまな位置、距離、傾きで撮影する必要がある理由 | パラメータを求めるのに十分な多様性を持つデータを撮影する                                |
| 検証  | 再投影誤差とエピポーラ線の整合性がそれぞれ示すこと            | キャリブレーションファイルが実際に使用可能かどうかを判断する                 |

### 学習目標

- ピンホールカメラモデルと歪みモデルの物理的な意味を理解し、内部パラメータ行列 $K$ と歪み係数 $(k_1, k_2, p_1, p_2, k_3)$ の求め方を習得する。
- 外部パラメータ（回転 $R$ と並進 $t$）の幾何学的な意味を理解し、カメラ座標系とワールド座標系の間の変換を構築できるようになる。
- 単眼およびステレオカメラのキャリブレーションを完了し、使用可能な $camera\_info$ YAML ファイルを生成する。
- 再投影誤差を通じてキャリブレーション精度を定量的に評価し、品質の低いキャリブレーションデータを特定して除外する。
- ハンドアイキャリブレーション（アイ・イン・ハンド／アイ・トゥ・ハンド）の基本概念を理解し、M9 ロボットアームのビジョンモジュールに向けた基礎を築く。
- 発展編：198°の魚眼レンズで `plumb_bob` を使用しない理由、フレーム数を増やすより多様性が重要な理由、内部パラメータを更新すると外部パラメータを再計算する必要がある理由、チェスボードに180°の曖昧性がある理由を説明し、2.4 で直接使用する `equidistant` YAML と JSON を生成する。

### ハードウェアとソフトウェアのチェックリスト

| カテゴリ           | 説明                                                                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| コンピューティングプラットフォーム   | J501 ボード（または Ubuntu 22.04 を実行する同等の x86/ARM ホスト）                                                                                                                                                                                                                            |
| カメラ            | カメラ1～2台（GMSL / USB / MIPI。このコースでは GMSL カメラを例として使用）— 単眼キャリブレーションには1台、ステレオキャリブレーションには同期された2台のカメラを使用                                                                                                                          |
| キャリブレーションターゲット | チェスボードまたは ChArUco。ROS のメインの例では 9×7 の A4 ボードを使用します。**発展編の4台の魚眼カメラを使うワークフローでは、2.4 の実際の設定に合わせて、内側のコーナーが 8×6、マス目のサイズが 25 mm のボードを使用する必要があります**。マス目のサイズは既知かつ正確でなければならず、拡大・縮小せずに印刷し、2種類のボードを混用しないでください。 |
| キャリブレーションツール  | メイン：ROS の `camera_calibration`、または Kalibr。発展編：`python3 tools/calib_web.py`（ブラウザで `http://<jetson-ip>:8090` にアクセス）。`:8787` にある `fisheye-avm-calib` の GPU ハブは使用しないでください。                                                                                                                |
| 付属品        | 巻き尺（ターゲットのマス目のサイズを測定するため）、三脚または剛性のある固定具、均一な照明                                                                                                                                                                                                |

### 前提条件

- M2.1～M2.3：カメラドライバが正常に動作し、ROS トピックまたは SDK を通じて画像ストリームを安定して取得できること。
- 線形代数の基礎：行列の乗算、同次座標、回転行列と並進ベクトルの基本操作。
- ROS の基礎：画像トピックのパブリッシュとサブスクライブができ、$sensor\_msgs/Image$ と $sensor\_msgs/CameraInfo$ のメッセージ形式を理解していること。

> **キャリブレーション前の確認：** フォーカスを固定するか、オートフォーカスを無効にしてください。そうしないと、撮影中に内部パラメータが変化し、結果を再利用できません。レンズは清潔に保ち、キャリブレーションボードは平らにしてください。露出とホワイトバランスは「コーナーが鮮明で、露出オーバーや強い反射がない」状態を目指して調整します。自動露出を無効にするかどうかはカメラと現場の照明によって異なるため、固定のルールを機械的に適用する必要はありません。

## 最初に読む：カメラが世界をピクセルに変換する仕組み

まず、カメラを「3D の世界を2D の写真に圧縮する」測定器として考えてみましょう。キャリブレーションのために複雑な数学をあらかじめ習得する必要はありません。次の3つの問いに順番に答えるだけです。

1. このカメラはどのように光をピクセルに変換するか？
2. レンズは直線をどの程度曲げるか？
3. カメラは別の座標系からどれだけ離れ、どのような向きにあるか？

以下の数式はすべて、この3つの問いに答えるものです。

### ピンホールカメラモデルと歪み

カメラキャリブレーションの核心は、位置が既知の点群を使って、**カメラが3D の世界を2D のピクセルにどのように投影するか**を逆算することです。同じ空間上の点がどこに写るか、どの大きさに見えるか、周辺部がどれだけずれるかは、すべてこのモデルによって決まります。まず、ピンホールカメラモデル（最も理想的な場合）を使ってこの過程を説明します。

#### ピンホール撮像：最も単純な「カメラ」

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ILTUbTCaJo627QxZcM9cIPZKnie.gif" alt="Pinhole imaging illustration" /></div>

数式に入る前に、ピンホール撮像を直感的に理解しておくと役立ちます。一面に針穴ほどの開口部だけがある、完全に密閉された暗い箱を想像してください。物体の表面の各点はあらゆる方向に光を反射しますが、たまたま針穴を正確に通過した光線だけが箱の中に入ります。光は直進するため、物体の上部からの光は針穴を通って箱の奥の壁の**下部**に届き、下部からの光は**上部**に届きます。こうして奥の壁には、上下左右が反転した像が現れます。これが最も原始的なカメラであるカメラ・オブスクラです。「カメラ」という言葉は、ラテン語で「部屋」を意味する言葉に由来します。

針穴の大きさには避けられないトレードオフがあります。穴が小さいほど、物体の各点からの光束は細くなり、像は鮮明になりますが、箱に入る光が少なくなるため画像は暗くなります。穴を大きくすると画像は明るくなりますが、物体の各点の光のスポットが広がり、像がぼやけます。実際のカメラはレンズ（凸レンズ）を使ってこのトレードオフを解決します。大きな開口部でより多くの光を集めて明るさを確保しながら、光を再び一点に集めて鮮明さを確保します。像を受ける「奥の壁」はイメージセンサーに置き換えられます。

ピンホールカメラモデルは、この幾何学的な関係を理想化したものです。すべての光線は体積のない「光学中心」に集まり、そこを直進して通過し、撮像面に投影されます。以下では、相似三角形を使ってカメラ座標系における空間上の点の位置を撮像面上に変換します。実際のレンズとこの理想モデルとの差異については、後の「レンズの歪み」セクションで説明します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Uxllb8S0joMT8cxfzCmcHLsinqf.png" alt="Pinhole model and extrinsics" /></div>

ワールド座標系における空間上の点 $P$ の3D 座標を次のようにします。

$P_w = \begin{bmatrix} X_w \\ Y_w \\ Z_w \end{bmatrix}$

まず、**カメラの外部パラメータ**を使って、この点をワールド座標系からカメラ座標系に変換する必要があります。

$P_c = R P_w + t$

ここで、**$R$ は2つの座標系の向きの差を表し、$t$ はそれらの原点の差を表します**。これらを合わせて外部パラメータと呼びます。重要なのは、外部パラメータでは常に「何に対するものか」を明示する必要があることです。単眼撮影では、通常、各キャリブレーションボードに対するカメラの一時的な姿勢を推定します。ステレオまたはマルチカメラシステムでは、実際に重要なのはカメラ間の固定された相対姿勢です。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OGRrbXTGvoZ03Px04vxc9tIXnDe.png" alt="Normalized imaging plane" /></div>

カメラ座標系では、カメラの光学中心は原点にあります。

$O_c = (0, 0, 0)$

OpenCV で一般的に使用されるカメラ座標系の規約では、$X_c$ 軸は画像の右方向、$Y_c$ 軸は下方向、$Z_c$ 軸はカメラの光軸に沿った前方向を向きます。

空間上の点 $P_c=(X_c, Y_c, Z_c)$ から出た光線は、カメラの光学中心を通り、撮像面と交差します。三角形の相似関係を用いると、正規化撮像面上の点の座標が得られます：

$x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$

ここで $(x, y)$ は**正規化画像座標**と呼ばれます。これは画像内の最終的なピクセル座標ではなく、カメラの光軸に対する空間上の点の位置を表します。

---

### カメラ内部パラメータとピクセル座標

正規化画像座標は、カメラ内部パラメータを用いて最終的なピクセル座標に変換する必要があります。

カメラ内部パラメータ行列は通常、次のように表されます：

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

各要素の意味は次のとおりです：

- $f_x$：水平方向の有効焦点距離（単位：ピクセル）；
- $f_y$：垂直方向の有効焦点距離（単位：ピクセル）；
- $(c_x, c_y)$：カメラの主点のピクセル座標；
- $K$：カメラ内部パラメータ行列。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Zh6UbJquxo3EzExc4GscxxTXn4d.png" alt="Intrinsic matrix" /></div>

理想的なピンホールモデルでは、正規化座標とピクセル座標は次の関係を満たします：

$u = f_x x + c_x$

$v = f_y y + c_y$

したがって：

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = K \begin{bmatrix} x \\ y \\ 1 \end{bmatrix}$

これを $x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$ と組み合わせると、

一般的なピンホールカメラの投影式が得られます：

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = \frac{1}{Z_c} \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} X_c \\ Y_c \\ Z_c \end{bmatrix}$

レンズに記載された物理的な焦点距離 $f$ の単位は mm ですが、キャリブレーションで得られる $(f_x, f_y)$ の単位はピクセルであり、同じ物理量ではありません。

センサーの各方向のピクセルサイズをそれぞれ $s_x$、$s_y$ とすると、次のように近似できます：

$f_x = \frac{f}{s_x}, \qquad f_y = \frac{f}{s_y}$

そのため、実際にはレンズのミリメートル単位の焦点距離 $f$ ではなく、通常は $f_x$ と $f_y$ を直接使用します。

---

### レンズ歪み

理想的なピンホールモデルでは、光が理想的なピンホールを通過して投影されると仮定します。しかし、実際のレンズは複数の光学素子で構成されるため、実際の画像には通常、何らかの幾何学的な歪みが生じます。一般的なレンズ歪みには、主に**放射歪み**と**接線歪み**があります。歪みモデルは最終的なピクセル座標 $(u, v)$ ではなく、正規化画像座標 $(x, y)$ に適用されます。

定義：正規化画像座標を $(x, y)$ とし、その点から画像中心（主点）までの放射方向の距離を $r$ とすると、次の関係が成り立ちます：

$r^2 = x^2 + y^2$

一般的な Brown–Conrady 歪みモデルでは、放射歪みによって正規化座標は次のように補正されます：

$x_r = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

$y_r = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

ここで $(k_1, k_2, k_3)$ は放射歪み係数です。

放射歪みは通常、次の2つの形で現れます：

- **樽型歪み**：画像の端が外側に膨らみます；
- **糸巻き型歪み**：画像の端が内側にへこみます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/PG2ibERDtot1aBx2JPIcclBEnif.png" alt="Radial distortion" /></div>

放射歪みに加え、レンズの光軸をイメージセンサー面に対して完全に整列できない場合にも接線歪みが生じ、次のように表されます：

$x_t = 2p_1 xy + p_2(r^2 + 2x^2)$

$y_t = p_1(r^2 + 2y^2) + 2p_2 xy$

ここで $(p_1, p_2)$ は接線歪み係数です。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/WcB3bPgN3oEttJxpKj8cdb8ZnRf.png" alt="Tangential distortion" /></div>

放射歪みと接線歪みを合わせて考慮すると、歪みを含む正規化座標が得られます：

$x_d = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + 2p_1 xy + p_2(r^2 + 2x^2)$

$y_d = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + p_1(r^2 + 2y^2) + 2p_2 xy$

その後、歪みを含む正規化座標は、カメラ内部パラメータを用いてピクセル座標に変換されます：

$u = f_x x_d + c_x$

$v = f_y y_d + c_y$

したがって、実際のカメラの撮像プロセス全体は次のようにまとめられます：

**ワールド座標 → カメラ座標 → 正規化画像座標 → レンズ歪み → ピクセル座標**

すなわち：

$P_w \xrightarrow{R,t} P_c \xrightarrow{\div Z_c} (x,y) \xrightarrow{\text{歪み}} (x_d,y_d) \xrightarrow{K} (u,v)$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/GdNgbONSfoNdZYxxPyfcgvdCnHg.png" alt="Imaging pipeline" /></div>

---

### カメラキャリブレーションで実際に求めるもの

「キャリブレーション」は逆方向の計測として理解できます。キャリブレーションボード上のコーナー位置は既知であり、ソフトウェアが画像内でこれらのコーナーを検出し、「モデルが予測したピクセル位置」と「実際に検出された位置」ができるだけ一致するようにモデルのパラメータを調整します。得られるのは謎の数値の集まりではなく、カメラがどのように撮像し、どのように補正し、他の座標系とどのように位置合わせするかを示す手引きです。

求めるパラメータは通常、次の3つに分類されます：

#### カメラ内部パラメータ

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

焦点距離や主点位置など、カメラ自体の撮像特性を表します。

#### 歪みパラメータ

一般的な形式は次のとおりです：

$D = (k_1, k_2, p_1, p_2, k_3, \ldots)$

理想的なピンホールモデルに対する実際のレンズの幾何学的な歪みを表すために使用します。

#### カメラ外部パラメータ

$R, \quad t$

カメラ座標系と、ワールド座標系、キャリブレーションボード座標系、または車両座標系との位置・姿勢関係を表します。

したがって、キャリブレーション結果は次のように簡潔に表せます：

$\{K, D, R, t\}$

**一言で覚えるなら：**内部パラメータ $K$ と歪み $D$ は「このカメラがどのように見ているか」を表し、外部パラメータ $(R,t)$ は「ある基準座標系に対してどこにあり、どちらを向いているか」を表します。単眼カメラでは通常キャリブレーションボードが基準となり、ステレオカメラではもう一方のカメラが基準となり、車両やロボットのシステムでは通常、車体またはロボットアームの基部が基準となります。

AVM、BEV、マルチカメラ画像の合成用途では、カメラ内部パラメータを取得するだけでは不十分です。各カメラのレンズ歪みを正確に補正するだけでなく、車両座標系または統一されたワールド座標系に対する各カメラの外部パラメータも取得する必要があります。これにより、異なるカメラが捉えたものを同じ俯瞰平面上に正しく対応付けることができます。

> **補足：**一般的な透視投影レンズには、上記のピンホールモデルと Brown–Conrady 歪みモデルを使用できます。画角が非常に広い超広角レンズや魚眼レンズでは、通常のピンホールモデルでは投影特性を正確に表せない場合があります。その場合は、単に高次の放射歪みパラメータを追加するのではなく、通常は OpenCV Fisheye や Kannala–Brandt などの専用の魚眼カメラモデルが必要です。

### ハンドアイキャリブレーションの基礎（M9 の準備）

ハンドアイキャリブレーションでは、カメラ座標系とロボットアームのエンドエフェクタ（または基部）の座標系との間の変換を求めます。これはビジュアルサーボや把持計画の前提条件です。カメラの取り付け位置に応じて、代表的な構成が2つあります：

| 項目        | ハンド搭載型                                                                | ハンド外部設置型                                                                                   |
| ---------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 取り付け         | カメラをアームのエンドエフェクタに固定し、アームとともに移動する              | カメラを作業空間の外部に固定し、アームとともには移動しない                             |
| キャリブレーションの目的 | カメラから先端フランジへの変換 $T_{cam \to tool}$ を求める                | カメラからアーム基部への変換 $T_{cam \to base}$ を求める                                     |
| 視野    | アームとともに移動し、対象を近くから観察できるが、動きによるぼけのリスクがある | 視野が固定され、アームと対象を常に観察できるが、作業距離によって解像度が制限される |
| 代表的な方程式 | $AX = XB$                                                                  | $AX = ZB$                                                                                     |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/EXzwbTRkMoVNR3xl8ubcoQKDndf.png" alt="Two hand–eye configurations" /></div>

このコースでは、ハンドアイキャリブレーションの実際の解法には立ち入らず、2つの構成の違いとそれぞれの適用場面を理解することだけを求めます。表中の $AX=XB$ と $AX=ZB$ は一般的な表記にすぎません。座標系の方向や変換の命名規則は資料によって異なるため、座標系の定義なしに直接適用することはできません。M9のロボットアームビジョンモジュールでは、解法と実習を説明する前に座標系を明確に定義します。

### ステレオキャリブレーションとエピポーラ整列

ステレオキャリブレーションは単眼キャリブレーションを基礎とし、左右のカメラ間の外部パラメータ $(R, t)$、すなわち左カメラ座標系から右カメラ座標系への回転 $R$ と並進 $t$ を追加で求めます。この外部パラメータを使って、左右の画像に対してさらに**エピポーラ整列**を行うことができます。

まず**エピポーラ幾何**を理解しましょう。左画像の $p_L$ に投影される任意の空間点 $P$ について、右画像の対応点 $p_R$ は決まった直線上になければなりません。この直線を**エピポーラ線**と呼びます。整列前のエピポーラ線は通常斜めになっているため、ステレオマッチングでは2次元領域内で対応点を探索する必要があり、計算コストが高く、誤りも生じやすくなります。

**ステレオ整列**では、ステレオキャリブレーションで得た $(R, t)$ を使って左右の画像それぞれに仮想的な回転を適用し、2台のカメラの撮像面を同一平面上に置いて行を揃えます。整列後はすべてのエピポーラ線が水平になり、同じ空間点の左右画像への投影は厳密に同じ水平行上に位置します。これにより、ステレオマッチングは2次元探索から水平方向の1次元探索に簡略化され、効率と精度の両方が大幅に向上します。

整列の主な手順：

1. 左右のカメラの内部パラメータと歪み係数をそれぞれキャリブレーションします（単眼キャリブレーション）。
2. 同期して撮影したキャリブレーションボードの画像ペアに基づき、左右のカメラ間の回転 $R$ と並進 $t$ を求めます（ステレオキャリブレーションの中核）。
3. $(R, t)$ を使って左右のカメラの仮想回転行列 $R_1, R_2$ を構築し、2つの撮像面を同一平面上に置いて行を揃えます。
4. 整列用のマッピングテーブルを生成し、元の左右画像を再マッピングして整列済みの画像ペアを取得します。

整列後は、同じ空間点の左右画像への投影が厳密に同じ水平行上に位置するため、ステレオマッチングでは水平方向の1次元探索だけで済みます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/O2pFbJn65ouMDwxJyn6cTuUQnwg.png" alt="Epipolar rectification" /></div>

## キャリブレーション実習：画像から利用可能なパラメータまで

### 開始前に確認する4つの項目

| 確認項目                  | 重要な理由                                                                          | 合格基準                                                        |
| ---------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 安定した画像          | ぼけやフレーム落ちによりコーナー位置の信頼性が低下する                                | 画像トピックが継続的に配信され、チェスボードのエッジが鮮明である              |
| 固定されたレンズ状態       | オートフォーカスは有効焦点距離を変化させ、自動露出はコーナー検出に影響する可能性がある | フォーカスを固定し、露出とホワイトバランスもできるだけ固定する        |
| 正確なボードサイズ    | マス目のサイズが間違っていると距離スケール全体が不正確になる                                   | マス目の一辺を測定し、メートルに換算する                         |
| ステレオ同期 | 両方のカメラが同じ瞬間に同じボードを捉える必要がある                                 | ハードウェア同期を優先し、それ以外の場合は時間差の許容範囲を記録・管理する |

> **注：** このセクションではROS2を使ってカメラキャリブレーションを行います。ROS2がまだインストールされていない場合は、まず[1.4 ロボットソフトウェアミドルウェア：ROS2 Humble クイックスタート](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md)を参照してください。

### 環境設定とデータの撮影

**ステップ1：ROS2カメラキャリブレーションパッケージをインストールする**

```bash
sudo apt install ros-humble-camera-calibration
sudo apt install ros-${ROS_DISTRO}-v4l2-camera
```

**ステップ2：カメラノードを起動する**

*ターミナル1*

```bash
ros2 run v4l2_camera v4l2_camera_node --ros-args \
    -r __node:=gmsl_cam0 \
    -r __ns:=/gmsl/cam0 \
    -p video_device:=/dev/video0 \
    -p image_size:="[1920,1536]" \
    -p pixel_format:=YUYV \
    -p output_encoding:=rgb8 \
    -p camera_frame_id:=gmsl_cam0_optical_frame \
    -p camera_info_url:=file:///home/seeed/.ros/camera_info/gmsl_cam0.yaml
```

**まずドライバーのバージョンを確認してください：** 上記のパラメータは一般的な `v4l2_camera` の使用方法に適用されます。GMSL / USB / MIPIドライバーによってはパラメータ名が異なる場合があります。起動後、`ros2 param list /gmsl/cam0` を実行し、デバイス、解像度、エンコーディング、`camera_info_url` の各パラメータが存在し、実際に有効になっていることを確認してからキャリブレーションに進んでください。

別のターミナルを開き、カメラノードのデータが正常かどうかを確認します：

*ターミナル2*

```bash
#查看相机话题是否存在
ros2 topic list -t
#查看画面数据是否正常
ros2 topic hz /gmsl/cam0/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/CjIybHUa9our1nxs7ZFcCTJjn5g.png" alt="Topic list" /></div>

上記の結果が表示されれば、カメラノードは正常にストリーミングできます。

**ステップ3：キャリブレーションボードを準備し、キャリブレーションツールを起動する**

この例では[9×7のチェスボード](https://www.mrpt.org/downloads/camera-calibration-checker-board_9x7.pdf)を使用します。マス目は9×7個なので、検出可能な内部コーナーは8×6個です。定規でマス目の一辺を測定し、20 mmであれば、コマンドのマス目サイズに `0.020` と入力します（単位：メートル）。印刷時には、"fit to page" などの拡大縮小オプションを必ず無効にしてください。

*単眼キャリブレーションを開始する*

```bash
ros2 run camera_calibration cameracalibrator \
  --no-service-check \
  --size 8x6 --square 0.020 \
  --ros-args -r image:=/gmsl/cam0/image_raw
```

> パラメータと保存：
>
> - `--size 8x6` は内部コーナーの数です。9×7個のマス目は8×6個の内部コーナーに対応します。
> - `--square 0.020` はマス目の一辺の長さをメートル単位で指定します。実測値と一致させる必要があります。
> - `--no-service-check` を指定すると、`SetCameraInfo` サービスを持たないドライバーでもキャリブレーションツールを起動できます。計算後、**SAVE** をクリックして結果を保存します。**COMMIT** はドライバーが実際にそのサービスを提供している場合にのみ使用してください。

**ステップ4：キャリブレーション画像を撮影する**

キャリブレーションボードをカメラの視野内に置き、位置と向きを変えながら、視野のさまざまな領域（中央、四隅、端）と異なる奥行きをカバーします。撮影のヒント：

- 単眼キャリブレーションでは有効な画像を**20～40枚**、ステレオキャリブレーションでは同期した画像を**30～50ペア**撮影します。
- ボードが視野の**1/3～2/3**を占めるようにします。小さすぎるとコーナー検出の精度が低下し、大きすぎると視野からはみ出します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/VJetbzVdfoyMkWxA3qhcZDyHnGe.jpg" alt="Calibration board size comparison" /></div>

- 姿勢には傾き（X/Y軸周りに30°～45°回転）と面内回転（光軸周り）を含め、すべての画像で似た姿勢にならないようにします。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZJvkbcxIMoI2ucxjUfGcL3N3nnb.png" alt="Capture coverage strategy" /></div>

- 均一な照明の下で強い反射を避け、撮影中は常にボードが鮮明で、動きによるぼけがないようにします。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/UOzBbirknoeGWyx3Zxcc6o3Dn7b.png" alt="Stereo calibration capture" /></div>

> **撮影のヒント：** $camera\_calibration$ ツールのライブプレビューウィンドウを使用し、4本の進捗バー（X/Y/Size/Skew）がすべて緑色の領域に入るまで撮影します。これにより、データの多様性を効果的に確保できます。

十分なデータを撮影したら、**CALIBRATE** をクリックしてパラメータを求めます。計算が完了したら、ターミナルに表示される内部パラメータ、歪み係数、再投影誤差を確認し、**SAVE** をクリックして結果を保存します。デフォルトのファイルは `/tmp/calibrationdata.tar.gz` です。**COMMIT** は `SetCameraInfo` サービスを提供するドライバー専用です。このチュートリアルではYAMLを保存し、ドライバーの起動時に読み込むため、COMMITを成功させる必要はありません。

**結果をYAMLに変換する：** `/tmp/calibrationdata.tar.gz` を展開します。単眼の出力には `ost.yaml`（標準のcamera_info YAML形式）が含まれ、ステレオの出力には `left.yaml` / `right.yaml` が含まれます。必要に応じて名前を変更し、ステップ2の `camera_info_url` のパス（例：`/home/seeed/.ros/camera_info/gmsl_cam0.yaml`）にコピーしてから、カメラノードを再起動してドライバーに新しいキャリブレーション結果を読み込ませます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/rectification.png" alt="rectification.png" /></div>

### ステレオキャリブレーション

ステレオキャリブレーションには、左右のカメラから同期して画像を取得する必要があります。$camera\_calibration$ を使用する場合、起動コマンドで左右両方のトピックを指定する必要があります：

```bash
ros2 run camera_calibration cameracalibrator \
  --size 8x6 \
  --square 0.020 \
  --no-service-check \
  --ros-args -r left:=/stereo/left/image_raw \
  -r right:=/stereo/right/image_raw
```

**同期の原則：** ハードウェア同期を優先するため、上記の標準コマンドでは `--approximate` を設定していません。デバイスがソフトウェア同期しかできない場合は、まず左右の画像のタイムスタンプの差を確認し、小さな許容値（例：`--approximate=0.01`）から始めてください。動いているキャリブレーションボードは 100 ms の間に姿勢が変わる可能性があるため、0.1 秒をデフォルトにしないでください。キャリブレーション後は、各カメラの内部パラメータと歪みに加え、カメラ間の $R$、$T$、および平行化に使用する $R_1/R_2$ と $P_1/P_2$ も得られます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ByPmbVDHRobNHfx0OhYcQdmAnfH.png" alt="Before/after epipolar rectification" /></div>

Kalibr でステレオキャリブレーションを行う場合は、`--topics` に左右のトピックを列挙し、`--models` に対応する 2 つのカメラモデルを指定するだけです。

### 精度評価と再投影誤差

再投影誤差は、キャリブレーションが信頼できるかどうかを判断する最初の指標です。「ソフトウェアがキャリブレーションパラメータを使って描画したコーナー」と「画像内で実際に検出されたコーナー」のピクセル距離と考えてください。差が小さいほど、モデルがこの画像群をよく説明しています。ただし、それだけですべてを判断することはできません。画像の鮮明さ、コーナーの分布、ステレオ画像のエピポーラ線の整列状態も併せて判断してください。

$e_{rms} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} \| \hat{p}_i - p_i \|^2}$

ここで、$\hat{p}_i$ は投影点、$p_i$ は実際に検出されたコーナー、$N$ はコーナーの総数です。

| 再投影誤差（ピクセル） | 精度評価 | 備考                                                                                   |
| --------------------------- | -------------- | --------------------------------------------------------------------------------------- |
| < 0.5                       | 非常に良好      | 高精度な計測や 3D 再構成に適しています                           |
| 0.5 – 1.0                   | 良好           | ほとんどの SLAM および検出用途に適しています                                       |
| 1.0 – 2.0                   | 許容範囲     | 高い精度を必要としない用途では使用できますが、撮影データの改善を推奨します |
| > 2.0                       | 許容範囲外   | 再キャリブレーションし、レンズ、キャリブレーションボード、撮影品質を確認してください                     |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OAzGbzkpBoSutixCSFxcYUkLntc.png" alt="Reprojection error" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/RZLZbnjCioHYDSximPFc20vPnih.png" alt="Per-frame error" /></div>

表の値は一般的な透視投影カメラに対する初期の目安であり、すべてのレンズや解像度に共通する閾値ではありません。超広角、魚眼、低解像度の画像では、個々のモデルに照らして判断してください。数値にかかわらず、必ず画像ごとに誤差の分布を確認してください。平均を明らかに上回る画像がいくつかある場合、通常はモーションブラー、コーナーの誤検出、ボードの反りが原因です。それらを除外してから再計算してください。

### camera_info YAML のエクスポート

キャリブレーション後、後続のモジュールで使用できるように、パラメータを標準の YAML 形式で保存します。以下は単眼カメラの $camera\_info$ YAML ファイルの標準形式です：

```yaml
image_width: 1280
image_height: 720
camera_name: front_camera
camera_matrix:
  rows: 3
  cols: 3
  data: [640.5, 0.0, 640.0, 0.0, 640.5, 360.0, 0.0, 0.0, 1.0]
distortion_model: plumb_bob
distortion_coefficients:
  rows: 1
  cols: 5
  data: [0.05, -0.02, 0.001, -0.001, 0.0]
rectification_matrix:
  rows: 3
  cols: 3
  data: [1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0]
projection_matrix:
  rows: 3
  cols: 4
  data: [640.5, 0.0, 640.0, 0.0, 0.0, 640.5, 360.0, 0.0, 0.0, 0.0, 1.0, 0.0]
```

| フィールド                     | 意味                                                                       | 主な使用先                       |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------ |
| `camera_matrix`           | 内部パラメータ K：カメラが正規化座標をピクセルに変換する際のスケールと中心 | 歪み補正、PnP、SLAM、計測 |
| `distortion_coefficients` | 歪み D：レンズによって周辺のピクセルが理想位置からずれる規則         | 画像補正                     |
| `rectification_matrix`    | 平行化回転 R：ステレオ画像ペアの行を揃える変換                  | ステレオマッチング                      |
| `projection_matrix`       | 平行化後の投影 P。右カメラでは基線情報も含みます               | ステレオ深度計算             |

ステレオの場合は、左右のカメラそれぞれに YAML を 1 つずつ保存します。右カメラの $projection\_matrix$ には基線情報が含まれます（$P[0][3] = -f_x \cdot b$。$b$ は基線長）。

ROS システムでは、カメラドライバの $camera\_info\_url$ パラメータを介してこの YAML を読み込むことを推奨します（本コースのステップ 2 と同様）。例えば、$v4l2\_camera$ では `-p camera_info_url:=file:///home/seeed/.ros/camera_info/gmsl_cam0.yaml` を指定します。するとドライバはそのキャリブレーションに従って $sensor\_msgs/CameraInfo$ トピックを配信し、画像補正や SLAM などのノードがそれを購読できます。

### 応用：4 台の魚眼カメラのキャリブレーション（Web）と 2.4 の成果物への引き継ぎ

**このセクションで解決する課題：** 基本手順では、ROS を使ってピンホールカメラの `K/D` と `(R,t)` をすでにキャリブレーションしました。応用手順では、4 台の 198° 魚眼カメラをキャリブレーションし、2.4 で直接使用できるファイルを作成します。AVM 用の JSON と ROS ドライバ用の `equidistant` YAML です。リアルタイムスティッチング、`valid_mask`、実寸精度と周囲画像の受け入れ確認は 2.4 で扱います。ここでは `avm_ros2` を起動しません。

> **学習の開始点：** ブラウザで `http://<jetson-ip>:8090` を開き、既存のページを `/intrinsics` → `/extrinsics` の順に進めます（`/seam` は任意。Web の `/bev` はプレビューのみ）。基本手順の ROS の例で使うボードとは別に、**内部コーナーが 8×6、25 mm** のチェスボードを使用してください。両者を混同しないでください。基本手順の `plumb_bob` YAML は 2.4 に入力しません。

#### 最初に確認：応用手順の外部パラメータとは

車体の中心を `base_link` と定義します。各カメラについて、プログラムは地面に置いたチェスボードを使って `T_base_camera`（車体に対するカメラの姿勢）と、「この `K/D/balance` による歪み補正後の座標 → 地面」を対応付ける平面ホモグラフィ `H` を求めます。`T_base_camera` は TF 用で、後続の IPM が実際に使用するのは `H` です。ここでの BEV は**地面平面**への投影であり、任意の高さにおける 3D 再構成ではありません。

地面平面の座標系は、付属パッケージの内部規約に従います。`+X` は右、`+Y` は前、`+Z` は上で、ROS REP-103（`+X` は前、`+Y` は左）とは異なります。他の ROS 資料を参照したり、モジュールと連携したりする際は、まず軸を入れ替えてください。数値をそのままコピーしないでください。

#### 内部パラメータのページでこの手順が必要な理由

198° 魚眼画像の周辺部では、「`plumb_bob` の `k` の次数をいくつか増やす」だけでは補正しきれません。ピンホールモデルは、光が光学中心を通過した後も平面への透視投影で表せると仮定します。視野角が大きすぎると、周辺部の残差が後続の `H` と IPM によって増幅されるため、`cv2.fisheye.calibrate` を使って Kannala–Brandt / `equidistant` の 4 パラメータモデルを使用してください。

**フレーム数より多様性。** キャリブレーションは逆問題です。姿勢が似すぎていると、`K/D` を一意に決定できません。このページでは「とにかく撮影枚数を増やす」のではなく、ROS の `camera_calibration` と同様に X/Y/サイズ/傾きのカバー範囲を確認します。画像は最低 15 枚必要です。4 つの軸を十分にカバーするか、枚数が約 40 枚に達してから "Calibrate" を実行することを推奨します。サンプルが不足した状態で計算を実行すると、周辺部の歪みが補正されたように見えても、外部パラメータによる継ぎ目がずれることがあります。

**保存前に計算。** 計算で得られるのは候補にすぎません。まず歪み補正のプレビューと品質レポートを確認してください。不合格の場合は保存がブロックされ、警告の場合は確認が必要です。その後、ディスクに書き込みます。魚眼画像の周辺部の誤差が正式な内部パラメータに書き込まれると、後続の `H` 全体が誤ったものになります。

**`balance` がスケーリングするのは歪み補正後の `K_new` であり、レンズではありません。** `0` は無効領域を切り取り、`1` は視野全体を保持します。デフォルトの約 `0.8` は、より広い範囲を保持する設定です。内部パラメータのプレビューと外部パラメータ/BEV では同じ設定を使用してください。そうしないと `H` が一致しません。

**成果物の二重出力：** ROS ドライバ用の YAML と AVM 用の JSON です。`H` は「この `K/D/balance` による歪み補正後の座標」に基づいて求められるため、新しい内部パラメータを作成すると、古い外部パラメータは更新が必要な状態になります。基本手順の `plumb_bob` YAML をこの手順に入力しないでください。

#### ステップ 1：キャリブレーションステーションを起動する

キャリブレーションステーションは V4L2 デバイスを直接使用するため、ROS カメラドライバとは同時に使用できません。まず `camera_driver` / `avm_ros2` を停止し、Jetson で起動します：

```bash
python3 tools/calib_web.py
```

外部コンピューターのブラウザーで `http://<jetson-ip>:8090` を開きます。`:8787` の `fisheye-avm-calib` GPU ハブは使用しないでください。これは本コースのコマンドではありません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Lc1sbKOiVonIhtxGzoMcOzglnFg.png" alt="Four-fisheye interface" /></div>

#### ステップ 2：まず /intrinsics を実行する

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/KoFMbMvwgokPQ7xyQpEctsgRnQf.png" alt="Intrinsics calibration page" /></div>

1. 各カメラを個別に撮影します。チェスボードがフレーム内のさまざまな位置、距離、傾きになるようにし、X/Y/サイズ/傾斜を確認します。枚数を増やすためだけに同じ姿勢で連写しないでください。
2. サンプルが十分に集まってからキャリブレーションします。まず歪み補正のプレビューを確認し、直線がまっすぐになり、端に波打ちがないことを確認します。
3. 品質レポートが不合格の場合は保存できません。警告の場合は、確認する前に理由を読んでください。保存後、その方向の JSON と `distortion_model: equidistant` を含む YAML が生成されます。

#### 外部パラメータのページでこの手順が必要な理由

**`H` は直接測定し、`K[r1 r2 t]` から導出しません。** 地面がほぼ平面の場合、`H` は「このカメラがこの地面をどう見ているか」を一つにまとめ、モデルの残差を回避します。主要な式は次のとおりです。

$s\begin{bmatrix}u\\v\\1\end{bmatrix}=H\begin{bmatrix}X\\Y\\1\end{bmatrix}$

**メジャーによる配置測定：** ワールド座標の点は実測し、ピクセル座標の点は検出します。手前の辺までの距離を間違えると、BEV 全体のスケールもずれます。

**連写による平均化：** 単一フレームのコーナーには揺らぎや誤検出があります。安定後に約 8 フレームを連写し、順序を揃えて外れ値を除外し、コーナーを平均化してから `findHomography` を実行します。

**180° の曖昧さ：** チェスボードは 180° 回転させてもほぼ同じに見えます。まず長辺と短辺を使って 90° の誤った解を除外し、次に「手前の辺が大きく見える」という遠近法の規則で 180° の曖昧さを解消します。逆向きに解くと、その方向の画像が車両の反対側に反転します。

**ウェブの `/bev` はプレビューにすぎません。** リアルタイムの ROS スティッチング、マスク、計量・周囲画像の受け入れ確認は 2.4 で行います。任意の `/seam` では、グラフカットにより、広い重複領域を平均化するのではなく、差が最小となる経路に継ぎ目を配置します。

#### ステップ 3：次に /extrinsics を実行する

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZpkCbeTqNowTyvxtqd1clvQvnog.png" alt="Extrinsics calibration page" /></div>

1. 一度に一方向だけ配置します。チェスボードを地面に平らに置き、ページの `near_m` / `lateral_m` に従って、車両中心までの距離をメジャーで測定します。デフォルトでは手前の辺まで約 0.35 m とし、長辺を横向きにします。
2. コーナーが安定したら連写し、その方向の `H` を確定します。外部パラメータのキャリブレーションを完了するには、4 方向すべてを確定して保存する必要があります。
3. ある方向の画像が反対側に反転した場合は、まず 180° のコーナー順序を確認してください。慌てて内部パラメータを変更しないでください。
4. 必要に応じて `/seam` を開き、隣接する 2 方向の継ぎ目を確認します。ウェブの `/bev` は「おおむねつながっている」ことを確認するだけで、2.4 の受け入れ確認ではありません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Ry6mbg0uDoTOYPx2UyUcCKtSnyv.png" alt="Seam diagnosis page" /></div>

#### ステップ 4：成果物のみを確認し、avm_ros2 は起動しない

発展編の完了は RViz ではなくディスク上で判断します。以下のすべてが必要です。

- `calib_results/{front,back,left,right}.json`
- `calib_results/extrinsics.json`
- `camera_info/{front,back,left,right}.yaml`（`distortion_model: equidistant`）

デフォルトの結果ディレクトリは `/home/seeed/workspace/ros2_bev/calib_results/` です。内部パラメータを更新すると、古い外部パラメータは無効としてマークされます。その場合は外部パラメータだけをやり直し、基本編の ROS キャリブレーションを再実行する必要はありません。2.4 の冒頭ではこれらのファイルを直接使用し、再キャリブレーションは行いません。

#### 受け入れチェックリストとデバッグの指針

| 確認項目               | 合格基準                                                                          | 不合格時に最初に確認すること                                          |
| ------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 内部パラメータモデル    | 4 方向すべての YAML が `equidistant` であり、基本編の `plumb_bob` ではない                  | ROS の単眼キャリブレーションファイルを誤って AVM に入力していないか |
| 多様性           | 各方向で少なくとも 15 枚の画像があり、X/Y/サイズ/傾斜を網羅し、同じ姿勢を重ねていない | 画像端の歪み補正のずれ、外部パラメータによる継ぎ目の不安定さ                 |
| 外部パラメータの成果物 | 4 個の JSON と `extrinsics.json` があり、無効とマークされていない                                     | near_m、チェスボードの 8×6/25 mm、180° のコーナー順序                   |
| ウェブプレビュー         | `/bev` に車両の周囲の 4 方向がおおむね表示される                             | プレビューのみ。正式な計量の受け入れ確認は 2.4 で行う                 |

**対象範囲の注意：** このセクションではシャーシを制御せず、ウェブの BEV を LiDAR マップとして扱いません。2.4 に必要なキャリブレーションファイルを引き渡すだけです。

#### コードを実行する

> **注**：`<Jetson IP>` を Jetson の実際の IP アドレスに置き換えてください。Jetson で `hostname -I` を実行して確認し、固定アドレスを使い回さないでください。

このセクションのコードは、このリポジトリの `code/2.3_camera_calibration/` にあります。`run_calib_web.sh` と `calib_web.py` はデフォルトで以下の Jetson 上のパスを使用するため、この構成で配置してください。

| リポジトリのファイル                             | Jetson 上の配置先              |
| ------------------------------------- | ------------------------------- |
| `j501_avm_calib/`                     | `~/ros2_ws/src/j501_avm_calib`  |
| `calib_web.py`, `camera_probe_gui.py` | `~/workspace/ros2_bev/tools/`   |
| `run_calib_web.sh`                    | `~/workspace/ros2_bev/scripts/` |

**コードのクローン / 取得**（このリポジトリのチェックアウトから Jetson に転送）

```bash
scp -r code/2.3_camera_calibration/j501_avm_calib \
      seeed@<Jetson IP>:~/ros2_ws/src/
scp code/2.3_camera_calibration/calib_web.py \
    code/2.3_camera_calibration/camera_probe_gui.py \
    seeed@<Jetson IP>:~/workspace/ros2_bev/tools/
scp code/2.3_camera_calibration/run_calib_web.sh \
    seeed@<Jetson IP>:~/workspace/ros2_bev/scripts/
```

`j501_avm_calib` は `calib_web.py` がインポートするアルゴリズムパッケージです（`config`、`fisheye_math`、`homography`、`detect_board` など）。Python の依存関係は `numpy` / `opencv-python`（cv2）/ `PyYAML` で、システムの python3 を使用するため、venv は不要です。

**設定（ビルド）**

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
colcon build --packages-select j501_avm_calib --symlink-install
source install/setup.bash
```

**実行（キャリブレーションステーションの起動）**

```bash
# 先确认 camera_driver / avm_ros2 已停（共享 V4L2 设备，否则 device busy）
pkill -x camera_driver || true
cd ~/workspace/ros2_bev
bash scripts/run_calib_web.sh        # 等价 python3 tools/calib_web.py --port 8090
```

外部ブラウザーで `http://<Jetson IP>:8090` を開き、`/intrinsics` → `/extrinsics` の順に進みます（`/seam` は任意、`/bev` はプレビューのみ）。

**成果物の保存場所**

- 内部パラメータの JSON と外部パラメータ：`~/workspace/ros2_bev/calib_results/{front,back,left,right}.json`、`~/workspace/ros2_bev/calib_results/extrinsics.json`
- camera_info の YAML：`~/ros2_ws/src/j501_avm_calib/config/camera_info/{front,back,left,right}.yaml`（`distortion_model: equidistant`）。`~/ros2_ws/install/j501_avm_calib/share/j501_avm_calib/config/camera_info/` にもコピーされます。

## 成果物と受け入れ基準

「ツールに成功と表示された」だけで終わらせないでください。キャリブレーション後、パラメータファイルをドライバーで読み込めるか、歪み補正後に直線がよりまっすぐになるか、単眼の再投影誤差が妥当か、ステレオの対応点が同じ水平行にあるかを順に確認します。4 項目すべてに合格して初めて、このキャリブレーションを後続のシステムで信頼して使用できます。

### 成果物チェックリスト

1. **キャリブレーションパラメータの YAML ファイル**：上記の標準形式で、単眼は 1 個、ステレオは 2 個（left.yaml / right.yaml）。
2. **キャリブレーション精度レポート**：再投影誤差（全体の RMS とフレームごとの分布）、内部パラメータ行列、歪み係数、ステレオの外部パラメータ（ある場合）、撮影画像数、有効フレーム数を含みます。
3. **生データ**（任意ですが推奨）：後で再現や最適化を行うためのキャリブレーション画像セットまたは ROS bag。
4. **発展編（任意。ただし 2.4 に進む前には必須）**：`calib_results/{front,back,left,right}.json`、`extrinsics.json`、および 4 個の `camera_info/<dir>.yaml`（`distortion_model: equidistant`）。この時点では `avm_ros2` を起動しなくても合格できます。基本編の `plumb_bob` YAML はこのリストに含まれません。

### 受け入れ基準

- 一般的な透視投影レンズでは、再投影 RMS が 1.0 ピクセル以下を初期の目安にできます。超広角、魚眼、高精度測定の用途では、単一のしきい値ではなく、レンズモデル、解像度、誤差分布、実際の用途に照らして評価します。
- YAML ファイルのフィールドがすべて揃っており、$image\_proc$ またはカメラドライバー（$camera\_info\_url$）で正常に読み込めます。
- ステレオ平行化後、エピポーラ線が水平に揃い、左右画像の対応点の行座標の差が 1 ピクセル以下です。
- 精度レポートのデータがすべて揃っており、誤差分布に異常な外れ値のフレームがありません。
- 発展編：4 台の魚眼カメラを `plumb_bob` でキャリブレーションしない理由、フレームを重ねるより多様性が重要な理由、内部パラメータの更新後に外部パラメータをやり直す必要がある理由、チェスボードに 180° の曖昧さがある理由を口頭で説明できます。また、ディスク上の成果物がすべて揃い、YAML が `equidistant` です。

## よくある質問とトラブルシューティング

### コーナー検出に失敗する、または不安定になる

- **原因**：ボードが小さすぎる、画像がぼやけている、照明が不足しているか露出過多になっている、またはチェスボードのコントラストが不足している。
- **対処法**：視野内でボードが占める割合を大きくし、画像が鮮明であることを確認し、反射を避けるように照明を調整して、コントラストの高いボードを使用します。

### 再投影誤差が大きすぎる

- **原因**：撮影姿勢が単調である、フレームに動きによるぼけがある、オートフォーカスによって焦点距離が変化している、またはボードのマス目のサイズが正確に測定されていない。
- **対処法**：姿勢の多様性を増やし、フレームごとに確認して誤差の大きいフレームを除去し、カメラのフォーカスと露出を固定して、マス目のサイズを正確に測り直します。

### ステレオ画像の平行化後にエピポーラ線がずれる

- **原因**：左右のカメラ間の時刻同期誤差が大きい、ステレオキャリブレーションデータが不足している、またはカメラ間にたわみによる振動がある。
- **対処法**：ハードウェア同期トリガーを使用するか `--approximate` の許容値を小さくし、ステレオキャリブレーション用の画像ペアの数を増やして、カメラが剛性を保って取り付けられていることを確認します。

### Kalibr でエラーが発生する、または収束しない

- **原因**：bag ファイル内の画像トピックが連続していない、ボードの設定が実物と一致していない、または画像の解像度が高すぎてメモリが不足している。
- **対処法**：bag のトピックとフレームレートを確認し、`aprilgrid.yaml` のパラメータを検証して、画像の解像度を下げるか、`--dont-show-extract` オプションを使用します。

### 応用：4台の魚眼カメラのキャリブレーションに失敗する、または生成ファイルが 2.4 と一致しない

- **内部パラメータによる画像端のずれ／外部パラメータによる継ぎ目が不安定**：`plumb_bob` の次数を増やしても解決しません。同じ姿勢を重ねるのではなく、X/Y/サイズ/スキューを網羅して `/intrinsics` の `equidistant` を実行したことを確認してください。
- **新しい内部パラメータの適用後に古い外部パラメータが無効になる**：`H` はこの `K/D/balance` に紐付いています。`/extrinsics` のみをやり直し、メインラインの ROS YAML に戻って変更しないでください。
- **方向が車両の反対側に反転する**：まずコーナーの順序が 180° 反転していないか確認してください（手前の辺が大きく見えるはずです）。最初に内部パラメータを再キャリブレーションしないでください。
- **2.4 でファイルを読み込めない**：ディスク上に 4 個の JSON、`extrinsics.json`、4 個の `equidistant` YAML があることを確認してください。メインラインの `plumb_bob` は `avm_ros2` に入力できません。

> **次のステップ：** このレッスンのキャリブレーションが完了したら、M3（ビジュアル SLAM）または M4（物体検出）に進み、$camera\_info$ YAML を対応するアルゴリズムに設定できます。ロボットアームのビジョンについては、M9 のハンドアイキャリブレーションとビジュアルサーボに進んでください。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
