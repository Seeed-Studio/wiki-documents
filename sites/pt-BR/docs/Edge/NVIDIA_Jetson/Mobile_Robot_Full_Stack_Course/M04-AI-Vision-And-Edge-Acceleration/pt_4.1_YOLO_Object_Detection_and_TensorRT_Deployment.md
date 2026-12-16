---
title: "4.1 Detecção de objetos com YOLO: de um modelo pré-treinado ao TensorRT"
description: "Curso completo de robótica móvel: 4.1 Detecção de objetos com YOLO: de um modelo pré-treinado ao TensorRT"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_yolo_object_detection_tensorrt_deployment
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.1 Detecção de objetos com YOLO: de um modelo pré-treinado ao TensorRT

## Visão geral

### Ponto de entrada do código do curso

Execute os comandos a seguir a partir da cópia clonada do código-fonte do curso. Altere `M4_CODE_ROOT` uma vez para corresponder ao caminho da sua cópia:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
source /opt/ros/humble/setup.bash
cd ros2_ws
colcon build --symlink-install --packages-select \
  bev_interfaces bev_detection bev_tracking bev_segmentation bev_pose m4_demo_bringup
source install/setup.bash
cd "$M4_CODE_ROOT"
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/ZDIIbrRovoXY93x5OKAczK2NnNd.png" alt="Course Overview" /></div>

Uma câmera pode fornecer uma imagem completa de pixels, mas não informa o que está no quadro nem onde está. A detecção de objetos responde exatamente a essas duas perguntas: a qual classe cada objeto pertence e onde ele está em coordenadas de pixels. Ao final da seção 2.4, você tinha uma visão aérea atualizada em tempo real; essa imagem responde à pergunta "como é o traçado do solo", mas não consegue responder "o que há na estrada". O M4 começa pela detecção para adicionar essa camada, e este capítulo usa o amplamente utilizado detector de objetos YOLO como ponto de partida.

### O que esta aula abordará

| Etapa     | O que você entenderá                                                                              | O que você poderá fazer ao final                                                                               |
| --------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Ler      | O que é a saída `[1, 84, 8400]` do modelo e a que pergunta cada uma das métricas de confiança, IoU e mAP responde    | Ler resultados de detecção sem tratar o pós-processamento como uma caixa-preta                                |
| Implantar    | A exportação em três etapas PyTorch → ONNX → TensorRT e como um mecanismo está vinculado ao hardware e às versões | Explicar claramente se um mecanismo pode ser usado em outra máquina e saber por que o formato da entrada é fixo |
| Integrar | Como os resultados de detecção se tornam tópicos ROS 2: tipo de mensagem, QoS, carimbo de data e hora e quadros vazios                 | Entender cada decisão importante de projeto de `/perception/detections` e saber do que os componentes posteriores dependem                     |
| Verificar    | Como medir o desempenho do pipeline de detecção e quais condições registrar            | Produzir um registro de medição reproduzível e comparável                                                    |

### Resultados de aprendizagem

- Explicar o significado de cada dimensão no tensor de saída do YOLO `[1, 84, 8400]` e como o número 8400 é obtido.

- Entender o redimensionamento e o preenchimento Letterbox e por que a transformação inversa deve reutilizar os mesmos `s`, `dw` e `dh`.

- Explicar as diferenças de convenção entre IoU, mAP@0.5, mAP@0.5:0.95 e precisão / revocação, e saber quais condições devem acompanhar qualquer valor de mAP informado.

- Explicar o que cada uma das três etapas PyTorch → ONNX → TensorRT resolve e por que um mecanismo está vinculado à arquitetura da GPU e à versão do TensorRT.

- Executar o pipeline de detecção `bev_detection` no J501 e usar `ros2 topic` para verificar o tipo de mensagem de saída, o QoS e o carimbo de data e hora.

- Explicar a divisão de responsabilidades entre M4.1 e M4.2: por que o nó de detecção não preenche `id` e por que quadros vazios também devem ser publicados.

- Usar os scripts no dispositivo para produzir um registro de medição de desempenho com suas condições, em vez de apenas um número de taxa de quadros.

### Lista de verificação de hardware e software

- Plataforma: reComputer Robotics J501 (Jetson AGX Orin 32GB)
- JetPack 6.2.1
- ROS 2 Humble
- Câmera GMSL ou USB

### Pré-requisitos

- O sistema já está gravado: siga [1.2 Gravação do sistema JetPack 6.2 e configuração básica](https://seeedstudio.feishu.cn/docx/UweQdPUKYobmfMxYjZkcy1ZpnNh)
- Você pode usar `ros2 topic list` / `ros2 topic echo` / `ros2 topic info -v` para examinar tópicos e QoS. Este capítulo não exige que você escreva nós ROS 2.
- Conhecimentos gerais: uso básico de Python 3 (leitura de formatos de tensores e inspeção de fatias de arrays).

### Prévia da execução

No Jetson, execute `./scripts/m4/run_m4_1_demo.sh` a partir de `$M4_CODE_ROOT` para executar a detecção de forma independente. Para alternar entre módulos em um navegador, execute `./scripts/m4/run_m4_web_hub.sh`, abra `http://<Jetson-IP>:8080/m4/1` e selecione “4.1 Detection.” Ambas as opções publicam em `/perception/detections`, portanto, não inicie dois pipelines de câmera ao mesmo tempo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_runtime_m41_detection.png" alt="M4.1 running on the Jetson's physical indoor camera, with detection labels and scores" /></div>

## Leia primeiro: de uma imagem a uma caixa de detecção

### O que o modelo produz: ponto central, largura, altura e confiança

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/X0IebHJTPocTj3x7x0LcxEgRnHh.gif" alt="What the Model Outputs: Center Point, Width and Height, and Confidence" /></div>

A saída do YOLO não é diretamente um pequeno conjunto de caixas finais; primeiro, ele produz um grande número de previsões candidatas em várias escalas. Tomando como exemplo o **YOLO11, uma entrada de 640×640 e as 80 classes do COCO**, o tensor de saída bruta de inferência normalmente tem o formato:

`[1, 84, 8400]`

As três dimensões significam:

- `1`: tamanho do lote;

- `84 = 4 + 80`: 4 parâmetros da caixa + 80 pontuações de classe;

- `8400`: o número total de posições de previsão.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/yolo11.png" alt="YOLO11 output layout" /></div>

As 8400 posições de previsão vêm de três escalas diferentes: `80×80 + 40×40 + 20×20 = 8400`, correspondentes a camadas de características com passos de 8, 16 e 32. Em outras palavras, o YOLO faz previsões em mapas de características de diferentes resoluções ao mesmo tempo: camadas de maior resolução são melhores para encontrar objetos pequenos, enquanto camadas de menor resolução têm um campo receptivo maior. Para cada posição de previsão, o modelo fornece ao final:

`[cx, cy, w, h, class_0, class_1, ..., class_79]`

Aqui, `cx` e `cy` são o ponto central da caixa prevista, e `w` e `h` são sua largura e altura. Na saída de inferência usual do YOLO11, esses parâmetros da caixa já estão decodificados e normalmente correspondem ao sistema de coordenadas da imagem de entrada da rede, por exemplo, coordenadas de pixels em uma entrada de 640×640. Os 80 valores seguintes são as **pontuações previstas pelo modelo para cada classe**. Para uma caixa candidata, a maior pontuação de classe geralmente é considerada a confiança dessa caixa, e a classe correspondente é a classe prevista. Se essa pontuação estiver abaixo do limiar `conf` configurado, a caixa candidata poderá ser descartada diretamente. Portanto, nem todas as 8400 candidatas chegam ao resultado final. Um fluxo típico de pós-processamento é:

`8400 candidates → confidence filtering → NMS → final detection boxes`

### Definições das métricas: IoU, mAP, precisão / revocação, matriz de confusão

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/THqIbcVPuovArkxO4VAcgyhdngh.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

A interseção sobre a união (IoU) mede o grau de sobreposição entre uma caixa prevista e uma caixa de referência; ela fornece o limiar para decidir entre "detecção correta / detecção incorreta" e é a origem do limiar em cada métrica de mAP.

$\mathrm{IoU} = \frac{|A \cap B|}{|A \cup B|}$, **em que A é a caixa prevista e B é a caixa de referência**; o numerador é a área da interseção e o denominador é a área da união. Quanto mais próxima de 1 estiver a IoU, maior será a coincidência entre as duas caixas. A mAP@0.5 usa um limiar de correspondência de IoU de 0,5.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/MTT0bEIBdoVIKuxTsMccUISwnPb.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

- **mAP@0.5**: fixa o limiar de IoU em 0,5, calcula a área sob a curva de precisão–revocação para cada classe (precisão média, AP) e, em seguida, calcula a média da AP de todas as classes.

- **mAP@0.5:0.95**: calcula a média dos resultados em dez limiares de IoU de 0,5 a 0,95, em incrementos de 0,05. É mais sensível à precisão da localização das caixas e é uma métrica principal comum do COCO.

- **Precisão**: P = TP / (TP + FP), respondendo à pergunta "quantas das caixas informadas são reais". Ela aumenta à medida que o limiar `conf` aumenta.

- **Revocação**: R = TP / (TP + FN), respondendo à pergunta "quantos dos objetos que realmente existem no quadro foram encontrados". Ela diminui à medida que o limiar `conf` aumenta.

### Do PyTorch ao TensorRT: exportação em três etapas

Primeiro, vamos responder a uma pergunta natural: de onde vem o modelo? O `yolo11n` usado nesta página corresponde aos pesos pré-treinados no COCO disponibilizados pela Ultralytics e não precisa ser treinado por você. Se as classes da sua cena forem muito diferentes das do COCO (por exemplo, para reconhecer peças específicas em uma estação de trabalho), primeiro será necessário fazer o ajuste fino com seus próprios dados. Esse é um fluxo de treinamento separado, sem sobreposição com o pipeline de implantação abordado neste capítulo. Este capítulo parte do princípio de que "você já tem um modelo".

A implantação tem três etapas, cada uma das quais pode ser verificada separadamente; quando algo der errado, primeiro identifique a etapa e depois altere os parâmetros.

1. **PyTorch → ONNX**:

```bash
yolo export model=yolo11n.pt format=onnx simplify=True dynamic=False
```

- **simplify=True** mescla nós redundantes, o que reduz a chance de haver operadores sem suporte no momento da compilação;
- **dynamic=False** fixa o formato da entrada, em troca de um mecanismo estático cuja alocação de memória pode ser determinada no momento da compilação.

2. **ONNX → Mecanismo TensorRT**:

```bash
trtexec --onnx=yolo11n.onnx --saveEngine=yolo11n_fp16.engine --fp16 --memPoolSize=workspace:4096
```

Aqui ocorrem a fusão de operadores, a seleção de camadas e o ajuste automático de kernels, portanto, o mecanismo compilado a partir do mesmo ONNX em versões diferentes do TensorRT e em **GPUs diferentes não é portável!**

3. **Determinar o contrato de saída**: a saída do mecanismo nesta máquina é `output0: float32[1, 84, 8400]`, ou seja, o caminho um-para-muitos, portanto o pós-processamento deve incluir NMS. As escolhas feitas na exportação ficam incorporadas ao grafo computacional; passar parâmetros novamente no carregamento não reconstruirá o grafo.

**Um mecanismo está vinculado à arquitetura da GPU e à versão do TensorRT**, portanto, trocar de dispositivo exige reconstruí-lo. Isso não é um problema de configuração, mas a essência de um mecanismo serializado: ele armazena os kernels compilados e o plano de escalonamento, não uma representação intermediária portável.

Após a exportação, primeiro verifique se o próprio ONNX é válido e depois passe-o ao trtexec:

```bash
python3 -c "import onnx; m=onnx.load('yolo11n.onnx'); onnx.checker.check_model(m); print(len(m.graph.node))"
```

Se a contagem de nós diferir muito do esperado, `simplify` mesclou operadores que não deveria; volte e exporte novamente com `simplify=False`.

**Resumo para memorizar**: ONNX responde "**como os operadores são descritos**"; o mecanismo responde "**como executar mais rapidamente nesta GPU**".

### Modos de precisão: FP32 e FP16

| Modo de precisão | Como compilar                     | Custo                                                                                                                                                                                                                   |
| -------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FP32           | trtexec sem opção de precisão | A referência de exatidão, com a maior latência; usada como valor de referência para comparações de exatidão                                                                                                                  |
| FP16           | adicionar `--fp16`                     | Os Tensor Cores do AGX Orin oferecem suporte nativo à meia precisão, reduzindo pela metade tanto o acesso à memória quanto a computação; o ganho real depende da estrutura das camadas, portanto, meça-o nas mesmas condições e preencha a tabela |

### Pré-processamento e pós-processamento: Letterbox e restauração de coordenadas

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/resize.png" alt="Letterbox scaling" /></div>

O pré-processamento precisa resolver uma contradição: a rede aceita apenas entradas quadradas de tamanho fixo, enquanto a câmera fornece quadros com proporções arbitrárias. Esticar diretamente alteraria a proporção dos alvos e ensinaria à regressão de caixas o formato errado, por isso usa-se Letterbox (redimensionamento com preservação da proporção + preenchimento cinza).

Primeiro calcule a escala e depois as margens; essas duas etapas determinam se o pós-processamento conseguirá restaurar as coordenadas da imagem original.

$s = \min\left(\frac{640}{W_{src}},\ \frac{640}{H_{src}}\right)$

onde $W_{src}$ / $H_{src}$ são a largura e a altura da imagem original e $s$ é a escala. O novo tamanho após o redimensionamento é $(\mathrm{round}(W_{src}\cdot s),\ \mathrm{round}(H_{src}\cdot s))$, a parte restante é preenchida uniformemente à esquerda/direita e acima/abaixo com o valor de cinza 114, e as margens são representadas por $d_w$ e $d_h$. A transformação inversa consiste simplesmente em subtrair as margens das coordenadas das caixas produzidas pelo modelo e depois dividir pela escala:

$x_{src} = \frac{x_{model} - d_w}{s}, \quad y_{src} = \frac{y_{model} - d_h}{s}$

O erro mais comum aqui é tratar `dw` / `dh` como o tamanho redimensionado ou esquecer que a entrada da rede está organizada em CHW e fornecer HWC diretamente. Ao escrever o código, reúna essas etapas em uma função e faça a transformação inversa reutilizar os mesmos `s`, `dw` e `dh`; assim, o erro fica limitado a 1 px devido ao arredondamento para números inteiros.

```python
import cv2
import numpy as np

def letterbox(img, new_shape=640, color=114):
    h, w = img.shape[:2]
    s = min(new_shape / w, new_shape / h)
    nw, nh = int(round(w * s)), int(round(h * s))
    resized = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_LINEAR)
    canvas = np.full((new_shape, new_shape, 3), color, dtype=np.uint8)
    dw, dh = (new_shape - nw) // 2, (new_shape - nh) // 2
    canvas[dh:dh + nh, dw:dw + nw] = resized
    return canvas, s, dw, dh

def to_nchw_bgr2rgb(canvas):
    x = canvas[:, :, ::-1].astype(np.float32) / 255.0        # BGR -> RGB, normalized to 0-1
    return np.ascontiguousarray(x.transpose(2, 0, 1))[None]  # HWC -> 1CHW
```

O pós-processamento tem quatro etapas, e o `bev_detection` no dispositivo segue exatamente esse caminho:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/nms.png" alt="Non-maximum suppression (NMS)" /></div>

1. **Filtragem por confiança**: entre os 8400 pontos de previsão, as pontuações de classe do i-ésimo ponto estão em `output[4 + c][i]`, não nas "colunas 5 a 84 da linha i". Obtenha a pontuação máxima de classe de cada ponto de acordo com essa organização e descarte o ponto inteiro se ela estiver abaixo do limiar `conf`. Nesta máquina, `confidence_threshold` tem o valor padrão de 0.25. Se houver muitas detecções perdidas, reduza-o para 0.1 e verifique novamente.

2. **Conversão de coordenadas**: converta (cx, cy, w, h) nos cantos superior esquerdo / inferior direito (x1, y1, x2, y2).

3. **Supressão de não máximos**: ordene por pontuação dentro da mesma classe e suprima as caixas cuja IoU com uma caixa já mantida exceda o limiar `iou`. Nesta máquina, `nms_threshold` tem o valor padrão de 0.45. Esta etapa usa uma única thread e tem complexidade O(n²); com 8400 pontos candidatos, o pior caso exige cerca de 35 milhões de cálculos de IoU, tornando-a o custo que mais merece atenção neste fluxo.

4. **Restauração e recorte de coordenadas**: use as duas fórmulas acima para converter de volta às coordenadas da imagem original e depois limite-as às bordas da imagem para que as caixas não sejam desenhadas fora do quadro.

A NMS é realizada por classe, portanto, dois alvos sobrepostos de classes diferentes são mantidos; por outro lado, se o mesmo alvo receber duas classes, duas caixas ficarão sobrepostas. Se quiser que classes diferentes também suprimam umas às outras, você pode mudar para uma NMS independente de classe, que não é abordada nesta página.

### Visão geral: como este fluxo funciona

Com a teoria apresentada, não se apresse em digitar comandos ainda. Esta figura mostra a visão completa do fluxo `bev_detection`:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_1_detection_pipeline.png" alt="Detection pipeline overview: the journey of one frame and model preparation" /></div>

**1. A câmera produz imagens.** A câmera GMSL produz continuamente quadros a partir de `/dev/video0`, no formato bruto YUY2.

**2. Decodificar e publicar.** `csi_camera_publisher.py` usa GStreamer para decodificar YUY2 em imagens coloridas BGR, empacota-as como `sensor_msgs/Image` e as publica em `/perception/cameras/front/image`. A partir desse momento, qualquer nó pode se inscrever nesse fluxo de imagens. Se a origem não for esse script (por exemplo, se outro módulo publicar em um namespace de imagem diferente), você pode intercalar um `camera_adapter_node`, que apenas encaminha os dados e não participa da inferência.

**3. O nó de detecção entra em ação.** Cada vez que `yolo_trt_node` recebe um quadro, ele faz três coisas:

- **Pré-processamento (CPU)**: redimensionamento Letterbox para 640×640, preenchimento cinza, conversão de BGR para RGB — como colocar uma foto grande em uma moldura quadrada, guardando a escala e as margens para restauração posterior;
- **Inferência (GPU)**: o mecanismo TensorRT recebe `1×3×640×640` e produz `1×84×8400` — 8400 posições candidatas, cada uma informando as coordenadas da caixa e 80 pontuações de classe;
- **Pós-processamento (CPU)**: filtragem por confiança (padrão 0.25), remoção de duplicatas por NMS (padrão 0.45) e restauração das caixas às coordenadas da imagem original usando a escala e as margens registradas durante o pré-processamento.

**4. Publicar os resultados.** As caixas detectadas são empacotadas como `vision_msgs/Detection2DArray` e publicadas em `/perception/detections`, a mensagem padrão de detecção 2D do ROS 2 que os componentes posteriores podem consumir diretamente. Essa mensagem incorpora três decisões de projeto: o carimbo de data e hora é herdado da imagem de origem em vez de ser gerado novamente, um array vazio é publicado mesmo quando não há alvo, e `id` é deixado vazio. As duas primeiras são fáceis de entender; `id` é reservado para o identificador de rastreamento do rastreador da seção 4.2 — se o nó de detecção o preenchesse, o rastreamento não conseguiria distinguir "o alvo antigo do quadro anterior" de "um número criado pelo próprio detector".

**5. Transferência para o rastreamento (linha tracejada).** Aqui termina a responsabilidade do nó de detecção: ele apenas responde "o que foi visto neste quadro". A pergunta "este é o mesmo alvo do quadro anterior?" fica a cargo do ByteTrack da seção 4.2, que preenche um `id` de rastreamento estável para cada caixa.

O ramo à direita mostra de onde vem o mecanismo: `yolo11n.pt → yolo11n.onnx → trtexec --fp16 → yolo11n_fp16.engine`. O mecanismo é um artefato compilado para esta GPU; mudar o dispositivo ou a versão do TensorRT exige recompilá-lo. No caminho principal, cada quadro o utiliza e nunca mais acessa o modelo original.

Uma última observação sobre QoS: todos os tópicos de imagem usam `SensorDataQoS` (BEST_EFFORT) — descartar um quadro não importa, enquanto retransmitir quadros antigos apenas acumula latência; o assinante também deve usá-lo, caso contrário o DDS não estabelecerá uma conexão, o que se manifesta como "o publicador tem dados, mas o assinante não recebe nada". A seção de solução de problemas tem um item dedicado a isso.

Com a visão geral completa, o próximo passo é colocar o pipeline em execução e verificar cada decisão de projeto com `ros2 topic`.

## Na prática: execute o modelo de detecção em um tópico ROS 2

Quatro etapas, cada uma com uma saída verificável. Todos os comandos são executados no J501, e o diretório de trabalho é `$M4_CODE_ROOT`. Antes de executar, confirme que o modo de energia é MAXN; caso contrário, os números medidos posteriormente não serão comparáveis.

### Etapa 1: confirme o ambiente, os artefatos do modelo e os nós

Primeiro, confirme que o modelo, os rótulos e o nó estão prontos, para não confundir posteriormente um problema de ambiente com um erro operacional.

```bash
cd "$M4_CODE_ROOT"

# Model artifacts
ls -l models/m4/detection/engines/yolo11n_fp16.engine
ls -l models/m4/detection/labels/coco.names

# Installed executable
ls -l install/bev_detection/lib/bev_detection/yolo_trt_node

# Check the installed version
python3 -c "import tensorrt as trt; print('trt', trt.__version__)"   # 10.3.0
```

O mecanismo, os rótulos e o executável são todos indispensáveis. A configuração em `4.1-yolo-object-detection/ros2/bev_detection/config/yolo.yaml` também declara `expected_trt_version: "10.3"`; se a versão não corresponder, recompile o mecanismo no dispositivo de destino.

### Etapa 2: inicie a demonstração existente

Esta etapa coloca o pipeline de detecção em execução.

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_demo.sh
```

O script usa `CAMERA_SOURCE=csi` por padrão, lê `/dev/video0` e publica imagens de 1920×1080 a 30 quadros por segundo por padrão. Em seguida, envia as imagens para `yolo_trt_node` e publica a imagem de depuração em `/perception/demo/m4_1`.

Opções adicionais (todas variáveis de ambiente): `CAMERA_SOURCE`, `CAMERA_DEVICE`, `CAMERA_WIDTH` / `CAMERA_HEIGHT` / `CAMERA_FPS`, `VIEWER`, `DURATION`.

### Etapa 3: verifique a mensagem de `/perception/detections`

Em seguida, não verifique apenas se o tópico existe; confira uma a uma as três decisões de projeto apresentadas na visão geral.

```bash
ros2 topic list | grep perception
ros2 topic info -v /perception/detections
ros2 topic hz /perception/detections
ros2 topic echo /perception/detections --once
```

Verifique cada item:

- O **tipo de mensagem** é `vision_msgs/msg/Detection2DArray`;

- O **QoS** é `BEST_EFFORT` / `KEEP_LAST` (profundidade 10) / `VOLATILE`, correspondente a `SensorDataQoS` no lado do assinante;

- O **carimbo de data e hora e o frame_id** correspondem à imagem de origem, e não ao horário atual. Compare lado a lado o `header.stamp` de `/perception/cameras/front/image` e de `/perception/detections`; os dois devem ser idênticos;

- **Quadros vazios também publicam mensagens**: aponte a câmera para uma cena sem alvos detectáveis e confirme que `/perception/detections` continua publicando continuamente, com `detections` como um array vazio. Desconectar a câmera não testa essa decisão de projeto, pois sua premissa é "um quadro de entrada que concluiu a inferência". Para uma verificação rigorosa, use `./scripts/m4/test_empty_frame_contract.sh`;

- **O campo `id` está vazio**: `ros2 topic echo /perception/detections --field detections[0].id` não deve apresentar um valor válido. Preenchê-lo é responsabilidade da seção 4.2.

### Etapa 4: método de medição de desempenho

O que você precisa ao final é uma medição que registre todas as condições, não apenas uma taxa de quadros isolada.

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_benchmark.sh 30
```

O script mede a taxa de quadros e a latência desse pipeline com entrada real da câmera, e os resultados são salvos em `output/m4/4.1`.

**Esta página não fornece um valor de referência para a taxa de quadros.** Há dois motivos: primeiro, dois documentos de projeto no repositório apresentam resultados contraditórios para o mesmo mecanismo, e nenhum deles informa as condições de medição; segundo, a própria taxa de quadros depende muito do modo de energia, da resolução da câmera e da cena. Você precisa registrar todas as condições e fazer a medição por conta própria.

### Critérios de aceitação

| Verificação                      | Critério de aprovação                                                                                                                             | Em caso de falha, verifique primeiro                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Autoverificação do ambiente     | O mecanismo, `coco.names` e `yolo_trt_node` existem; a versão do TensorRT é 10.3.x                                           | Se `colcon build` foi executado; se o mecanismo foi substituído por outro compilado com uma versão diferente do TensorRT |
| Mensagem e QoS            | O tipo de `/perception/detections` é `vision_msgs/msg/Detection2DArray`; o QoS é `BEST_EFFORT` / `KEEP_LAST` (profundidade 10) / `VOLATILE` | Se o assinante também usa `SensorDataQoS` (consulte "o assinante posterior não recebe nada" na solução de problemas)                  |
| Herança do carimbo de data e hora      | O `header.stamp` da mensagem de detecção corresponde ao da imagem de origem                                                                            | Se alguém substituiu o carimbo de data e hora por `now()`                                                                    |
| Comportamento em quadros vazios       | O tópico continua publicando em uma cena sem alvos, com `detections` como um array vazio                                                 | Se o nó retorna antecipadamente quando o conjunto de caixas está vazio                                                                       |
| Limite de responsabilidade | `detections[i].id` está vazio                                                                                                                | Se a lógica de ID do rastreamento foi incluída por engano no nó de detecção                                               |
| Restauração de coordenadas     | Verifique com um alvo em uma posição de pixel conhecida; o erro de restauração está dentro de 1 px                                                       | Se `dw` / `dh` usaram o tamanho redimensionado; se `s` foi recalculado                                                     |
| Registro da medição         | Todas as sete condições são informadas, com a saída bruta do script anexada                                                                       | Se apenas a taxa de quadros foi copiada e as condições foram omitidas                                                        |

## Perguntas frequentes e solução de problemas

### As caixas de detecção estão deslocadas ou a escala está incorreta

- **Sintoma**: as posições das caixas estão sistematicamente deslocadas para um lado, ou as caixas são maiores ou menores que o alvo, enquanto as classes e as confianças estão normais.

- **Causa**: a transformação inversa de Letterbox usou valores incorretos de `dw` / `dh`, ou a imagem foi enviada diretamente à rede como HWC, ou a escala foi recalculada usando o tamanho esticado.

- **Solução**: primeiro, imprima as dimensões dos tensores de entrada e saída do modelo para confirmar a disposição; depois, desenhe uma imagem quadrada de tamanho conhecido (por exemplo, um marcador de ângulo reto de 100×100 pixels) e passe-a por todo o pipeline, verificando se a caixa restaurada retorna à posição original, com erro de até 1 px. Ao corrigir o problema, faça com que o pré-processamento e o pós-processamento compartilhem os mesmos valores de `s`, `dw` e `dh`.

### Taxa de quadros muito abaixo do esperado

- **Sintoma**: com um mecanismo obtido de outra fonte ou em outra máquina, a taxa de quadros difere muito para a mesma entrada.

- **Causa**: provavelmente não é a inferência. Os casos comuns são o pré-processamento redimensionar quadro a quadro na CPU, aguardar a GPU de forma síncrona a cada quadro, carregar um mecanismo FP32 ou o pós-processamento percorrer 8400 pontos de previsão em Python.

- **Solução**: use `jtop` para observar a utilização da GPU; abaixo de 50%, é possível concluir que o gargalo está na CPU ou em uma espera síncrona. Meça o tempo das três etapas de pré-processamento, inferência e pós-processamento por quadro e corrija primeiro a mais demorada. Confirme que o nó carrega `yolo11n_fp16.engine`, e não um mecanismo FP32 que você mesmo substituiu.

### O pipeline da câmera descarta quadros

- **Sintoma**: o vídeo é exibido, mas apresenta travamentos ocasionais, ou os carimbos de data e hora dos quadros lidos variam muito.

- **Causa**: armazenamento excessivo em buffer da câmera, conversão de formato feita na CPU ou taxa de quadros efetivamente alcançável abaixo do valor configurado.

- **Solução**: primeiro, verifique separadamente o pipeline da câmera e a inferência: execute apenas o nó de publicação da câmera e confirme que ele consegue atingir a taxa de quadros desejada de forma estável; depois, adicione a detecção. Se você investigar os dois juntos, não conseguirá distinguir um problema da câmera de um problema de inferência.

### `/perception/detections` tem dados, mas o assinante posterior não recebe nada

- **Sintoma**: `ros2 topic hz /perception/detections` parece normal, mas um assinante que você mesmo escreveu não recebe nenhuma mensagem e também não relata nenhum erro.

- **Causa**: **incompatibilidade de QoS**. O publicador usa `SensorDataQoS` (BEST_EFFORT); se o assinante usar o padrão RELIABLE, o DDS determina que os dois não podem se conectar, simplesmente não estabelece uma conexão e não informa nenhum erro.

- **Solução**: use `ros2 topic info -v /perception/detections` para confirmar a QoS do publicador e altere o assinante para `rclcpp::SensorDataQoS()` (C++) ou `qos_profile_sensor_data` (Python). Esse é o problema mais comum ao assinar tópicos de sensores em tempo real.

### Quadros de detecção vazios causam contagens anormais de rastreamento nas etapas seguintes

- **Sintoma**: após conectar a detecção à etapa 4.2, um rastreamento é interrompido imediatamente quando o alvo fica ocluído, como se `lost_track_buffer` não estivesse funcionando.

- **Causa**: o nó de detecção opta por não publicar nos quadros em que `detections` está vazio, ou as etapas seguintes interpretam "um array vazio" como "nenhuma mensagem recebida".

- **Solução**: confirme que o nó de detecção **publica todos os quadros** e que um quadro vazio publica um array vazio; as etapas seguintes também devem tratar um array vazio como uma observação válida para incrementar a contagem de perda. Esse comportamento tem uma verificação específica nos critérios de aceitação de M4.1; ao modificar o nó de detecção, não adicione sem cuidado um "retorno antecipado quando o conjunto de caixas estiver vazio".

> **Próxima etapa:** encaminhe o `/perception/detections` desta página para o rastreamento de múltiplos objetos da etapa 4.2. O rastreamento não treina novamente o detector nem altera os resultados da detecção; ele é responsável apenas por atribuir um ID estável às caixas do mesmo alvo. Três fatores do lado da detecção afetam diretamente o desempenho do rastreamento: a precisão das coordenadas das caixas, o limiar de `iou` e se os quadros vazios continuam sendo publicados. A divisão de responsabilidades já foi definida na visão geral: o nó de detecção não preenche `id`, pois essa é a função do rastreamento.

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
