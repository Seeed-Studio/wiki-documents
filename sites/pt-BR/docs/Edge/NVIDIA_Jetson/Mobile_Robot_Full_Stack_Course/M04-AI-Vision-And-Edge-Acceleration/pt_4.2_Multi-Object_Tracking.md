---
title: "Rastreamento de múltiplos objetos no NVIDIA Jetson para robôs móveis"
description: "O módulo de rastreamento de múltiplos objetos do NVIDIA Jetson usa código de experimentos do GitHub e builds do workspace ROS para detectar, rastrear e visualizar vários objetos na visão de IA de robôs móveis."
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_object_tracking
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.2 Rastreamento de múltiplos objetos

## Visão geral

### Ponto de entrada do código do curso

Comece no diretório `code/` do M4, no código-fonte do curso que você clonou, e compile o espaço de trabalho uma vez:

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

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/XCQhblwpeo0Zu1x2vOecGZLcnyb.gif" alt="Course Overview" /></div>

Na seção 4.1, o modelo passou a desenhar caixas em cada quadro, mas elas não têm nomes: o mesmo carrinho parece quase idêntico nos quadros 10 e 40, e o detector não informa que se trata do mesmo alvo. O rastreamento de múltiplos objetos (MOT) preenche exatamente essa lacuna de continuidade de identidade: ele recebe as caixas de detecção de cada quadro e produz trajetórias com IDs estáveis.

Código do curso: o pacote ROS 2 `bev_tracking` envia as caixas de detecção de `/perception/detections` para um rastreador ByteTrack e publica os resultados em `/perception/tracks`. Você não precisa escrever o rastreador; precisa entender o que ele rastreia, o que cada um dos cinco parâmetros altera e qual parâmetro ajustar para cada sintoma.

A entrada do rastreamento são os resultados de detecção da seção 4.1, portanto a qualidade da detecção determina diretamente o limite de desempenho do rastreamento. Se a detecção da seção 4.1 ainda estiver deixando de identificar alvos, os ajustes deste capítulo não conseguirão compensar uma entrada ruim. Primeiro, faça o pipeline da seção 4.1 funcionar sem problemas; depois, volte para ler este capítulo.

### Antes de começar: o que você aprenderá nesta lição

| Etapa       | O que você entenderá                                                                                           | O que você poderá fazer ao final                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Ler        | Por que as caixas de detecção não são suficientes: em que etapa ocorre uma troca de ID e o que a previsão e a associação resolvem | Entender a configuração inicial do rastreador e saber qual etapa cada parâmetro afeta |
| Compreender | A motivação para a associação em duas etapas: por que caixas com baixa pontuação não podem simplesmente ser descartadas                            | Explicar por que um ID pode ser recuperado após uma oclusão e quando isso não é possível                  |
| Executar         | Como os resultados do rastreamento se tornam um tópico ROS 2 e de onde vem o campo `id`                                   | Executar `bev_tracking` no J501 e verificar a continuidade das trajetórias com `ros2 topic`    |
| Ajustar        | O que cada um dos cinco parâmetros da implementação real altera                                                              | Identificar qual parâmetro ajustar a partir do sintoma, em vez de ajustar às cegas             |

### Resultados de aprendizagem

- Descrever claramente as quatro ações do rastreamento por detecção (previsão, associação, criação e exclusão) e o parâmetro da configuração correspondente a cada ação.

- Explicar claramente a divisão de responsabilidades entre detecção e rastreamento: por que a pergunta "este é o mesmo alvo?" não deve ser respondida pelo nó de detecção.

- Explicar a associação em duas etapas do ByteTrack: o papel das caixas com pontuação alta e baixa e por que caixas com pontuação baixa não iniciam novas trajetórias.

- Explicar claramente o papel de `lost_track_buffer` em cenários de oclusão e sua relação de compromisso com as "trajetórias fantasmas".

- Executar `bev_tracking` no J501 e observar a continuidade dos IDs com `ros2 topic echo /perception/tracks`.

- Saber por que este capítulo não produz MOTA / IDF1 e o que falta caso você realmente queira quantificar os resultados.

### Lista de verificação de hardware e software

- Plataforma: reComputer Robotics J501 (Jetson AGX Orin 32GB)
- JetPack 6.2.1
- ROS 2 Humble
- Câmera GMSL ou USB

### Pré-requisitos

- 4.1: primeiro, entenda o contrato das mensagens de detecção. O script de execução com um clique inicia a detecção e o rastreamento juntos; somente um nó de rastreamento independente precisa de um fluxo `/perception/detections` existente. Este capítulo não treina novamente o detector.

- [1.4 Middleware de software para robôs: primeiros passos com ROS 2 Humble](https://seeedstudio.feishu.cn/docx/QdL7dbITroR6btxqesrcNJE9nib): você pode usar `ros2 topic` para examinar tópicos e mensagens. Este capítulo não exige que você escreva nós.

- Noções básicas de álgebra linear: basta saber ler multiplicações de matrizes e compreender uma representação como "estado mais covariância". Este capítulo não deduz o ganho de Kalman.

### Prévia da execução

Em `$M4_CODE_ROOT` no Jetson, execute `./scripts/m4/run_m4_2_demo.sh`; o script inicia o pipeline de detecção e rastreamento necessário, portanto não é preciso iniciar a demonstração da seção 4.1 separadamente. Para o modo de navegador, execute `./scripts/m4/run_m4_web_hub.sh`, abra `http://<Jetson-IP>:8080/m4/2` e selecione “4.2 Tracking.” Confirme que `/perception/tracks` continua publicando e observe os IDs dos alvos na tela.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/m4_runtime_m42_tracking.png" alt="M4.2 tracking preview from a local video on the Jetson, with IDs on vehicle boxes" /></div>

*Jetson Hub reproduzindo o arquivo local `test_seg.mp4` em 2026-09-23. Este único quadro mostra como os IDs aparecem; ele não comprova que um ID permanece estável entre quadros.*

## Leia primeiro: de um conjunto de caixas de detecção a trajetórias individuais

### Os três problemas que o rastreamento de múltiplos objetos precisa resolver

A diferença entre detecção e rastreamento pode ser resumida em uma frase: a detecção responde "o que há neste quadro", enquanto o rastreamento responde "a qual alvo de qual quadro pertence a caixa neste quadro". Responder à segunda pergunta exige lidar com três questões ao mesmo tempo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-detection-vs-tracking.png" alt="Detection versus tracking" /></div>

Um alvo se move entre dois quadros, portanto o modelo de movimento deve ser capaz de prever aproximadamente onde ele estará no próximo quadro; caso contrário, a associação não será possível. Um alvo recém-aparecido precisa de uma nova trajetória, uma trajetória cujo alvo sai do quadro deve ser encerrada, e aberturas e encerramentos repetidos nesse intervalo constituem uma troca de ID (IDSW). Oclusão, desfoque de movimento e cruzamento de alvos também podem fazer as caixas de detecção desaparecerem ou serem atribuídas a outro alvo; a camada de associação deve conter esses erros no quadro atual e impedir que se propaguem para o próximo.

**Para memorizar em uma frase:** a detecção informa "o que há neste quadro", enquanto o rastreamento informa "qual é o número deste alvo".

#### Rastreamento por detecção e a máquina de estados das trajetórias

Esta página usa o paradigma de **rastreamento por detecção**.

O detector encontra alvos quadro a quadro; o rastreador decide se as detecções em quadros diferentes pertencem ao mesmo alvo e mantém o ID de trajetória correspondente.

> **O detector responde "o que há neste quadro"; o rastreador responde "ainda é o mesmo alvo de antes".**

Por exemplo, quando uma pessoa caminha da esquerda para a direita do quadro, o detector produz uma nova caixa em cada quadro. Isoladamente, essas caixas não têm relação entre si; o rastreador deve associá-las e manter o mesmo ID para a pessoa durante todo o percurso.

## O que acontece em cada quadro

Um ciclo completo de rastreamento geralmente consiste em quatro etapas:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-per-frame-pipeline.png" alt="Per-frame tracking pipeline" /></div>

1. **Prever as posições das trajetórias:** usando a posição anterior e a tendência de movimento de cada alvo, prever onde ele pode aparecer no quadro atual.

2. **Associar as detecções atuais:** associar as caixas de detecção do quadro atual às trajetórias existentes. Quando a associação for bem-sucedida, atualizar a posição e o estado de movimento da trajetória com a nova detecção.

3. **Criar novas trajetórias:** se uma caixa de detecção não corresponder a nenhuma trajetória existente, criar uma nova trajetória provisória para ela.

4. **Manter trajetórias temporariamente sem correspondência:** se uma trajetória existente não encontrar uma detecção correspondente no quadro atual, não excluí-la imediatamente; mantê-la por algum tempo e aguardar uma nova associação em quadros posteriores.

Esse mecanismo lida com falhas ocasionais de detecção e oclusões breves, e é a razão pela qual existe a máquina de estados das trajetórias.

## A máquina de estados das trajetórias (conceitual)

Os rótulos Provisória / Confirmada / Perdida / Excluída na figura abaixo são uma abstração didática; a implementação real chama `supervision.ByteTrack`, portanto não trate esses rótulos como campos de mensagem definidos pelo projeto ou como uma interface ROS real.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-track-state-machine.png" alt="Track lifecycle" /></div>

Uma trajetória não continua existindo para sempre depois de criada.

Desde a primeira aparição de um alvo, passando pelo rastreamento estável, até seu desaparecimento temporário ou saída definitiva, uma trajetória passa por diferentes estados em seu ciclo de vida:

```text
                    consecutive hits reach the threshold
new detection ──→ Tentative ─────────────→ Confirmed
              │                         │
              │ unmatched before        │ unmatched in the
              │ confirmation            │ current frame
              ↓                         ↓
           Deleted                    Lost
                                       │
                         ┌─────────────┴─────────────┐
                         │                           │
                     re-matched                window exceeded
                         │                           │
                         ↓                           ↓
                     Confirmed                    Deleted
```

Os quatro estados podem ser resumidos como:

| Estado         | Significado                                        |
| ------------- | ---------------------------------------------- |
| **Provisório** | Alvo recém-encontrado; precisa de mais observação   |
| **Confirmado** | Alvo confirmado; pode ser apresentado de forma estável         |
| **Perdido**      | Nenhuma detecção no momento, mas a trajetória é mantida |
| **Excluído**   | Ciclo de vida da trajetória encerrado; não é mais associada        |

### Provisório: trajetórias provisórias

Quando um novo alvo aparece pela primeira vez, geralmente ele não é tratado imediatamente como uma trajetória confiável; primeiro, entra no estado **Provisório**.

O motivo é simples: uma detecção em um único quadro pode ser apenas um falso positivo. A trajetória só passa ao estado Confirmado quando o número de detecções consecutivas atinge `minimum_consecutive_frames`. Se ocorrer uma falha de associação antes de a condição de confirmação ser atendida, a trajetória será excluída imediatamente.

Por exemplo:

| `minimum_consecutive_frames` | Efeito                                                          |
| ---------------------------- | --------------------------------------------------------------- |
| `1`                          | Resposta rápida, mas detecções falsas se tornam trajetórias com mais facilidade    |
| `3`                          | Mais estável, mas um novo alvo aguarda vários quadros para ser confirmado |

O que esse parâmetro realmente controla é o **equilíbrio entre a rapidez de confirmação de uma trajetória e a intensidade da supressão de detecções falsas**.

### Confirmado: trajetórias estáveis

Quando uma trajetória Provisória acumula detecções em quadros consecutivos suficientes, ela entra no estado **Confirmado**.

Nesse ponto, o rastreador considera o alvo real e estável, e o ID da trajetória é apresentado normalmente.

Enquanto as detecções subsequentes continuarem sendo associadas, o ID será mantido continuamente:

```text
Frame 120    ID = 7
Frame 121    ID = 7
Frame 122    ID = 7
```

Se nenhuma caixa de detecção correspondente for encontrada em algum quadro, a trajetória não desaparecerá imediatamente; ela entrará no estado Perdido.

### Perdido: temporariamente ausente

**Perdido não significa que o alvo tenha saído.**

Isso significa que nenhum alvo foi detectado no quadro atual, mas o rastreador ainda mantém essa trajetória.

Entre os motivos comuns estão:

- o alvo é brevemente ocluído por outro objeto;

- o detector ocasionalmente deixa de detectar o alvo;

- desfoque de movimento;

- mudanças na iluminação;

- o alvo sai brevemente da área efetiva de detecção.

No estado Perdido, o rastreador ainda pode continuar prevendo a posição do alvo com base em seu histórico de movimento.

Por exemplo:

```text
Frame 100    ID = 5
Frame 101    not detected
Frame 102    not detected
Frame 103    detected again → ID = 5
```

Desde que a trajetória não tenha sido excluída, um alvo que reapareça no quadro 103 tem chance de continuar usando seu ID original. Portanto, **o estado Perdido determina se a trajetória original pode ser reconectada após uma breve oclusão.**

### Excluído: fim da trajetória

Quando uma trajetória entra no estado **Excluído**, ela deixa de participar das associações posteriores.

Geralmente há dois casos:

- a trajetória Provisória não foi associada antes de ser confirmada;

- o estado Perdido durou mais do que a janela de retenção permitida.

Quando uma trajetória é excluída, seu ID original também deixa de ser usado. Mesmo que o mesmo alvo reapareça mais tarde, ele será tratado como um novo alvo:

```text
original track: ID = 5
        ↓
long absence
        ↓
track deleted
        ↓
reappears: ID = 12
```

Do ponto de vista de uma pessoa, ainda pode ser o mesmo alvo; mas, para o rastreador, a trajetória original terminou.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-id-continuity.png" alt="ID changes after brief occlusion and track deletion" /></div>

### Por quanto tempo uma trajetória perdida é mantida

`lost_track_buffer` controla por quantos quadros uma trajetória Perdida pode ser mantida quando não chegam resultados de detecção.

Esse parâmetro afeta diretamente a continuidade do ID em cenários de oclusão.

| `lost_track_buffer` | Vantagem                                                                          | Custo                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Maior**          | Após uma oclusão mais longa, o ID original ainda pode ser recuperado; melhor continuidade | Alvos que saíram do quadro permanecem por mais tempo; podem aparecer breves “trajetórias fantasmas”                      |
| **Menor**         | Trajetórias inválidas são removidas mais rapidamente; a imagem fica mais limpa                    | Mesmo uma breve oclusão pode excluir a trajetória; um alvo que reaparece recebe um novo ID com mais facilidade         |

Pense nisso como uma compensação direta:

> **Retenção mais longa → melhor continuidade do ID**
> **Retenção mais curta → remoção mais rápida de trajetórias**

### Não interprete o buffer em segundos

`lost_track_buffer` é um buffer de perda contado em quadros; o tempo real decorrido em segundos também depende da taxa de quadros de entrada. A configuração atual usa **90** como base, com `frame_rate` definido como **30**. A tabela abaixo mostra apenas quanto tempo duram “os mesmos 90 quadros processados” em diferentes taxas reais de processamento:

O tempo de oclusão que pode ser tolerado também depende da taxa de quadros do vídeo:

| Taxa de quadros real | Tempo de retenção da trajetória |
| ----------------- | -------------------- |
| 30 FPS            | cerca de 3 s            |
| 15 FPS            | cerca de 6 s            |
| 10 FPS            | cerca de 9 s            |

Portanto, ao ajustar o sistema na máquina real, não basta considerar apenas o valor de `lost_track_buffer`; também é preciso levar em conta a taxa de quadros real do sistema.

## Predição de Kalman e associação húngara: o que cada uma resolve

No rastreamento de alvos, o filtro de Kalman e o algoritmo húngaro costumam aparecer juntos, mas resolvem problemas completamente diferentes:

> **O filtro de Kalman prevê "aproximadamente onde está o alvo"; o algoritmo húngaro decide "qual caixa de detecção pertence a qual trajetória".**

### Predição de Kalman: onde o alvo estará

As caixas produzidas por um detector oscilam, e ele ocasionalmente deixa de detectar alvos, portanto não é possível confiar apenas na posição do quadro atual. Um rastreador geralmente mantém um estado para cada trajetória, como a **posição, o tamanho e a velocidade** do alvo. Ao receber um novo quadro, o filtro de Kalman faz principalmente duas coisas:

1. **Prever**: estimar onde o alvo pode aparecer agora, com base no estado de movimento do quadro anterior;

2. **Atualizar**: se uma caixa de detecção for associada com sucesso no quadro atual, usar essa nova observação para corrigir a predição.

Isso pode ser entendido como:

```text
previous frame's state
    ↓
motion-model prediction
    ↓
predicted position
    ↓
match the current detection box
    ↓
correct the state with the detection
```

O filtro de Kalman mantém não apenas "onde está o alvo", mas também a **incerteza** dessa estimativa. Quando vários quadros consecutivos não trazem nenhuma observação, a predição se torna cada vez menos confiável e a incerteza aumenta; quando uma detecção volta a ocorrer, a nova observação ajuda a trajetória a convergir novamente.

Portanto, ele não calcula simplesmente a média entre "a posição prevista" e "a posição detectada"; ele decide em qual delas confiar mais com base em suas incertezas.

### Associação húngara: qual caixa de detecção pertence a qual trajetória

Após a predição, resta outra pergunta:

Suponha que existam atualmente `N` trajetórias e `M` alvos detectados ao mesmo tempo; como eles devem ser associados um a um?

Por exemplo:

```text
existing tracks              current detections

Track 1  ─────────────── Detection A
Track 2  ─────────────── Detection B
Track 3  ─────────────── Detection C
```

Na realidade, é claro, essas conexões não são conhecidas de antemão. O rastreador primeiro calcula o **custo de associação** de cada par "trajetória–detecção" para formar uma matriz de custos e, em seguida, o algoritmo húngaro procura o conjunto de associações com o menor custo total. O próprio algoritmo húngaro não sabe o que é um alvo nem o que é IoU. **Ele é responsável apenas por concluir a atribuição com base nos custos já calculados.** Portanto, uma das chaves para a qualidade do rastreamento é:

> **Como o custo entre uma trajetória e uma caixa de detecção é efetivamente calculado.**

### Critérios comuns de associação

Existem principalmente três tipos de critérios de associação:

| Critério                 | O que avalia                                            | Características                                              |
| ------------------------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| **IoU / sobreposição**         | Se as caixas prevista e de detecção se sobrepõem o suficiente      | Simples e rápido de calcular                                   |
| **Características de aparência**   | Se o alvo atual se parece com alvos anteriores  | Melhor em casos de oclusão e cruzamento, mas exige ReID       |
| **Distância de Mahalanobis**  | Se a detecção está dentro de uma faixa plausível da trajetória prevista | Pode incorporar a incerteza do filtro de Kalman |

Entre eles, **IoU é a abordagem mais direta**. Quanto maior a sobreposição entre uma caixa prevista e uma caixa de detecção, maior a probabilidade de pertencerem ao mesmo alvo; se a correspondência estiver abaixo do limite permitido, a associação será descartada. O `minimum_matching_threshold` no código deste capítulo participa da filtragem desses resultados de associação.

Mas a posição, por si só, nem sempre é confiável. Quando várias pessoas se cruzam ou se ocultam, as caixas de diferentes alvos podem ficar muito próximas, e é por isso que o DeepSORT introduziu **características de aparência ReID**. Ele extrai características visuais adicionais para avaliar se a pessoa detectada agora ainda é a mesma de antes. A configuração deste capítulo não habilita o ReID, portanto não usa essas informações de aparência.

A **distância de Mahalanobis** resolve outro problema: uma caixa de detecção se desvia da posição prevista, mas esse desvio é realmente anormal? Ela considera não apenas a distância em si, mas também a incerteza mantida pelo filtro de Kalman. Quanto mais estável for a previsão da trajetória, mais restrita poderá ser a faixa de correspondência; após vários quadros sem observações, a incerteza da previsão aumenta, e a faixa de busca adequada muda com ela.

Esses critérios não são "escolas de algoritmos" independentes entre as quais um rastreador escolhe uma; na prática, um rastreador seleciona um critério ou uma combinação deles de acordo com sua estratégia de associação. As diferenças entre SORT, DeepSORT, ByteTrack e BoT-SORT também não se resumem a uma função de distância diferente; eles fazem escolhas de projeto distintas para **previsão de movimento, critérios de correspondência e fluxo de associação**.

| Algoritmo     | Ideia principal                                                                                                                          |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **SORT**      | Usa a filtragem de Kalman para prever o movimento e IoU para associar trajetórias a caixas de detecção                                        |
| **DeepSORT**  | Acrescenta características de aparência ReID à correspondência de movimento e posição para reforçar a associação de identidades                             |
| **ByteTrack** | Não depende de ReID; aproveita ao máximo as caixas de detecção de baixa confiança para reduzir interrupções de trajetória causadas pela queda da confiança da detecção |
| **BoT-SORT**  | Acrescenta ainda a compensação de movimento da câmera à estratégia de associação e pode combinar características de aparência ReID                         |

O ByteTrack merece atenção especial. Seu ponto principal não é ter inventado uma nova distância de correspondência, mas ter mudado **como as caixas de detecção participam da associação**: as caixas de alta confiança concluem primeiro a correspondência principal, e as trajetórias ainda sem correspondência são então associadas uma segunda vez às caixas de baixa confiança.

Dessa forma, mesmo que a confiança da detecção de um alvo caia temporariamente devido a uma oclusão ou ao desfoque, desde que a posição da caixa ainda seja razoável, ela pode manter a trajetória original em vez de ser descartada imediatamente por uma "pontuação baixa demais". A próxima seção detalha esse mecanismo de associação em duas etapas.

> **O nome de um parâmetro não pode ser interpretado sem considerar sua implementação.**
> Diferentes bibliotecas de rastreamento podem usar nomes de parâmetros semelhantes com significados, sentidos e intervalos diferentes. Por exemplo, "limiar de correspondência = 0,8" não descreve necessariamente a mesma condição em implementações diferentes. Portanto, sempre que este capítulo mencionar um limiar, também identificará a implementação específica e o parâmetro usado na máquina real.

### Correspondência em duas etapas do ByteTrack: por que caixas com pontuação baixa ainda são usadas

Antes, dissemos "comparar caixas previstas com caixas de detecção", mas não respondemos a uma pergunta: **quais caixas podem entrar nessa tabela de correspondência**. Um alvo ocluído muitas vezes ainda pode ser detectado, apenas com sua confiança caindo para um valor entre 0,1 e 0,3. A abordagem convencional descarta essas caixas durante a filtragem por pontuação, interrompendo a trajetória. A observação central do ByteTrack é que, entre essas caixas de pontuação baixa, algumas correspondem precisamente à posição do alvo ocluído. Descartá-las significa abrir mão justamente da observação de que você mais precisa.

Por isso, ele divide a correspondência em duas rodadas:

1. **Primeira rodada**: caixas de pontuação alta (pontuação ≥ limiar de ativação) são comparadas com todas as trajetórias.

2. **Segunda rodada**: as caixas restantes de pontuação baixa são comparadas novamente, apenas com as trajetórias que **não tiveram correspondência** na primeira rodada.

Duas restrições são fundamentais. Uma caixa de pontuação baixa **apenas recupera uma trajetória existente; ela não inicia uma nova trajetória**. Caso contrário, qualquer região de ruído no quadro se tornaria uma nova trajetória. Além disso, o limiar da segunda rodada costuma ser mais rigoroso que o da primeira, pois a própria posição de uma caixa de pontuação baixa não é muito confiável.

Na máquina real, esse mecanismo é condensado em um parâmetro: `track_activation_threshold` (0,25) determina "qual pontuação é alta o suficiente para que uma detecção mereça ser considerada"; uma caixa abaixo desse valor não pode ativar uma nova trajetória, mas ainda tem chance de participar da recuperação na segunda rodada.

**Para lembrar em uma frase:** caixas de pontuação alta são responsáveis por "descobrir novos alvos", e caixas de pontuação baixa por "não perder alvos antigos".

### Compensação de movimento da câmera: quando ela é realmente necessária

Todo o raciocínio acima pressupõe que a câmera esteja parada. Quando o robô está se deslocando ou um estabilizador está girando, a imagem inteira sofre um deslocamento rígido, e a hipótese de "velocidade constante" do modelo de movimento deixa imediatamente de ser válida: a posição extrapolada pode diferir da posição real da detecção em centenas de pixels, a IoU cai diretamente para zero e a trajetória é interrompida. A compensação de movimento da câmera (compensação global de movimento, GMC) destina-se a estimar exatamente esse deslocamento rígido; a abordagem consiste em estimar uma transformação global a partir de dois quadros adjacentes e deslocar a posição prevista de acordo com ela.

Se o robô tiver sua própria odometria ou IMU, há uma alternativa mais confiável: usar as informações externas de movimento para transformar a previsão do referencial da câmera para o referencial do mundo, em vez de inferi-la a partir da imagem.

> **A GMC não está habilitada na máquina real deste capítulo.** `supervision.ByteTrack` não oferece essa opção, e `config/bytetrack.yaml` também não tem um parâmetro correspondente. Esta seção foi mantida para que você saiba: quando passar para um cenário com câmera em movimento, este será o primeiro recurso a implementar, e não é algo que possa ser contornado ajustando `lost_track_buffer`.

### Do algoritmo aos parâmetros da máquina real: o que cada um dos cinco parâmetros altera

Os cinco parâmetros em `config/bytetrack.yaml` correspondem diretamente aos parâmetros do construtor de `supervision.ByteTrack`:

| Parâmetro                    | Valor na máquina real | O que altera                                                                                    | Efeito                                                                                                                                                                                                                                                                                                                      |
| ---------------------------- | ------------------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `track_activation_threshold` | 0.25               | O limiar para uma **detecção de pontuação alta** e a pontuação da qual depende a ativação de uma nova trajetória | Aumentar: as trajetórias ficam mais limpas e estáveis, mas alvos com detecção fraca são perdidos; diminuir: alvos com detecção fraca também podem iniciar trajetórias, mas ruído e instabilidade vêm junto. Ele **não** é "a confiança mínima para uma detecção participar do rastreamento" — uma caixa abaixo desse valor ainda pode participar da associação na segunda etapa |
| `lost_track_buffer`          | 90                 | A **base do buffer** para trajetórias perdidas                                                                | Aumentar: a tolerância à oclusão dura mais e as trajetórias são interrompidas com menos facilidade, ao custo de trajetórias fantasmas mais duradouras; diminuir: as trajetórias são removidas mais cedo, mas os IDs podem mudar após uma oclusão. A duração real também depende de `frame_rate`                                                                      |
| `minimum_matching_threshold` | 0.8                | O **custo máximo de correspondência** permitido na associação da primeira etapa                                   | Aumentar: a correspondência fica mais flexível, pares com sobreposição pior são aceitos e as trajetórias são interrompidas com menos facilidade; diminuir: fica mais rigorosa e, quando um alvo se move rapidamente ou a sobreposição das caixas é ruim, a trajetória é facilmente interrompida e recebe um novo ID. Ele controla apenas a primeira etapa e não é um limiar compartilhado por todas as etapas                              |
| `frame_rate`                 | 30                 | O fator de escala correspondente à taxa real de quadros processados                               | Participa do cálculo da janela de perda; se a taxa de processamento mudar sem que ele seja atualizado, a previsão de movimento e a tolerância à oclusão podem divergir do esperado                                                                                                                                                               |
| `minimum_consecutive_frames` | 1                  | Quantas correspondências consecutivas uma trajetória precisa ter antes de ser usada externamente como uma **trajetória estável**      | Aumentar: suprime trajetórias acidentais produzidas por falsas detecções breves, mas um novo alvo precisa esperar vários quadros antes de receber um ID estável                                                                                                                                                                       |

Há mais dois parâmetros que não afetam o comportamento do rastreamento, mas que você encontrará ao ler os registros: `tracker_type` (fixado em `bytetrack`, o único rastreador na máquina real) e `publish_log_throttle_ms` (limitação da frequência dos registros, 1000 ms).

**`frame_rate` e `lost_track_buffer` devem ser interpretados em conjunto.** A janela real de perda não é o próprio `lost_track_buffer`, mas:

```text
max_time_lost = int(frame_rate / 30 × lost_track_buffer)
```

Substituindo pela configuração atual (`frame_rate = 30`, `lost_track_buffer = 90`), obtêm-se 90 quadros processados. A cerca de 30 FPS, isso equivale a 3 segundos; se a taxa real de processamento cair para cerca de 15 FPS sem alterar a configuração, os mesmos 90 quadros abrangerão cerca de 6 segundos.

O comentário em `config/bytetrack.yaml` afirma que `frame_rate` corresponde à taxa de processamento observada de `bev_detection` no Orin. Se você mudar a detecção para outra fonte de entrada e a taxa de quadros mudar, esse valor também deverá ser alterado; caso contrário, a janela real de tolerância à oclusão será diferente da esperada.

## Na prática: conecte as caixas de detecção a um tópico de rastreamento

Três etapas. Todos os comandos são executados no J501 a partir de `$M4_CODE_ROOT`. O pré-requisito é que o pipeline de detecção da seção 4.1 já esteja em execução ou que você use o `mock_detection_publisher` do repositório para produzir um fluxo de detecções.

### Etapa 5: Inicie o pipeline de rastreamento

Conecte a saída de detecção da seção 4.1 ao rastreamento. A maneira mais simples é executar diretamente o script de inicialização com um clique:

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_2_demo.sh
```

O script segue o caminho GMSL2 do hardware do curso, inicia o próprio `camera_adapter_node` para converter as imagens de entrada no tópico esperado pelo nó de rastreamento e, em seguida, inicia o `tracking_node` e o visualizador. Para executar apenas o nó de rastreamento, use `tracking_demo.launch.py`, cujos parâmetros padrão já configuram os tópicos de entrada e saída.

### Etapa 6: Verifique `/perception/tracks`

Em seguida, não verifique apenas se o tópico existe; confirme se as mensagens de rastreamento podem realmente ser consumidas.

```bash
ros2 topic info -v /perception/tracks
ros2 topic hz /perception/tracks
ros2 topic echo /perception/tracks --once
```

Verifique cada item:

- O **tipo de mensagem** é `vision_msgs/msg/Detection2DArray`, o mesmo de `/perception/detections`. O rastreamento reutiliza a mensagem padrão; não há um tipo de mensagem de rastreamento desenvolvido especificamente para isso.

- A **QoS** é a mesma da seção 4.1 (`BEST_EFFORT` / `KEEP_LAST` com profundidade 10 / `VOLATILE`). Ambos os lados estão configurados para dados de sensores, e o assinante deve usar a mesma QoS.

- **Cada caixa de detecção contém um `id`**. Esse `id` é o número da trajetória e também é o campo que a seção 4.1 deixa vazio intencionalmente: o nó de detecção não o preenche; apenas o nó de rastreamento o faz.

O `tracking_visualizer` também publica `/perception/tracking_debug_image`, na qual cada alvo exibe seu ID. Em um ambiente sem interface gráfica, você pode usar `--no-gui` para ignorar o `rqt_image_view`, mas a imagem de depuração continua sendo publicada normalmente.

### Etapa 7: Observe os sintomas e ajuste os parâmetros

Execute a mesma cena, observe os sintomas a seguir e identifique o problema pelo parâmetro correspondente:

```bash
# Restart after changing a parameter, then compare the same scene
vim 4.2-multi-object-tracking/ros2/bev_tracking/config/bytetrack.yaml
```

| Sintoma                                                            | Qual parâmetro verificar primeiro                                                                                                              |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| O ID muda imediatamente após a oclusão                         | Aumente `lost_track_buffer` (e, ao mesmo tempo, confirme se `frame_rate` corresponde à taxa de quadros real)                                         |
| O alvo saiu do quadro, mas a caixa ainda se desloca no local    | Reduza `lost_track_buffer`                                                                                                                 |
| As trajetórias são interrompidas com frequência quando o alvo se move rapidamente                 | Primeiro verifique se as caixas de detecção estão estáveis; se a associação da primeira etapa for realmente rigorosa demais, **aumente** `minimum_matching_threshold` |
| O ruído no quadro se torna uma trajetória                                 | Aumente `track_activation_threshold` ou aumente `minimum_consecutive_frames`                                                                 |
| A duração da tolerância à oclusão difere muito da esperada | Verifique se `frame_rate` corresponde à taxa de quadros real da entrada                                                                                |

Alterar `lost_track_buffer` é o experimento mais intuitivo: a configuração atual é 90, e aumentá-la pode reconectar um ID após uma oclusão mais longa, mas também mantém por mais tempo um alvo que saiu de cena. Registre ambos os efeitos na mesma cena.

## Entregáveis e critérios de aceitação

### Lista de entregáveis

1. Um pipeline de rastreamento em execução: `./scripts/m4/run_m4_2_demo.sh` inicia normalmente e `/perception/tracks` continua publicando.

2. Um registro de verificação do contrato de rastreamento: o tipo e a QoS obtidos com `ros2 topic info -v` e um trecho com caixas de detecção que contêm um `id`, obtido com `ros2 topic echo`.

3. Uma comparação de ajuste de parâmetros: altere pelo menos um parâmetro (recomendado: `lost_track_buffer`) e registre a diferença nos sintomas antes e depois.

4. Uma evidência visual: uma captura de tela de `/perception/tracking_debug_image` com os IDs na imagem.

### Critérios de aceitação

| Verificação                  | Critério de aprovação                                                                                                                | Em caso de falha, verifique primeiro                                                                                                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Conectividade do pipeline  | `tracking_node` inicia normalmente, `/perception/tracks` contém dados e sua taxa corresponde à entrada de detecção                       | Se o tópico de origem `/perception/detections` está publicando; se `camera_adapter_node` deixou de ser iniciado                                                                                                                                                     |
| Contrato de mensagem       | O tipo é `vision_msgs/msg/Detection2DArray`; a QoS é a mesma da seção 4.1                                                        | Se o assinante usou a QoS padrão confiável                                                                                                                                                 |
| Atribuição de IDs           | Cada caixa de detecção em `/perception/tracks` contém um `id` não vazio; os campos correspondentes em `/perception/detections` continuam vazios       | Se os dois tópicos foram confundidos                                                                                                                                                                 |
| Continuidade             | A mesma trajetória contínua mantém o mesmo `id` antes e depois da oclusão (dentro da duração coberta por `lost_track_buffer`) | Se `lost_track_buffer` é pequeno demais; se `frame_rate` não corresponde à taxa de quadros real                                                                                                  |
| Aplicação dos parâmetros | Após alterar `config/bytetrack.yaml` e reiniciar, o comportamento muda de acordo                                       | Se você alterou a cópia pertencente a `bev_tracking`; se o pacote foi reinstalado (após alterar a configuração de um pacote Python, é necessário reinstalá-lo ou editar diretamente a cópia no diretório de instalação) |
| Registro de sintomas         | Pelo menos uma comparação de antes e depois, indicando claramente o que foi alterado e o que foi observado                                      | —                                                                                                                                                                                                    |

## Perguntas frequentes e solução de problemas

### O ID do mesmo alvo muda com frequência

- **Sintoma**: o alvo está continuamente visível no quadro, mas o ID muda a cada poucos quadros.

- **Causa**: em ordem de probabilidade. As próprias posições das caixas de detecção oscilam muito (volte à seção 4.1 para verificar), `minimum_matching_threshold` está alto demais, fazendo com que um pequeno movimento impeça a associação, ou `frame_rate` não corresponde à taxa de quadros real, fazendo com que a duração da janela de perda seja calculada incorretamente.

- **Solução**: primeiro, compare lado a lado a imagem de depuração de `/perception/detections` e a de `/perception/tracks` para confirmar se as próprias caixas de detecção estão estáveis; se a detecção estiver correta, ajuste o limiar de associação; por fim, verifique `frame_rate`. Observe que os recursos de aparência não estão habilitados na máquina real, portanto **ajustar apenas os parâmetros não resolve o problema de "dois alvos de aparência semelhante trocarem de ID"**; isso exige informações de aparência e é outra abordagem.

### O alvo saiu do quadro, mas a trajetória ainda está lá

- **Sintoma**: depois que o alvo sai do quadro, a caixa original ainda se desloca perto da borda por alguns quadros.

- **Causa**: esse é exatamente o comportamento previsto de `lost_track_buffer`: ele mantém uma janela de perda de N quadros, usada para reconectar alvos ocluídos. O rastreador não consegue distinguir, no quadro atual, se o alvo realmente saiu ou está ocluído.

- **Solução**: decida entre a necessidade de lidar com oclusões e o custo de manter trajetórias fantasmas. Reduzir `lost_track_buffer` remove as trajetórias mais rapidamente, ao custo de uma mudança inevitável de ID após a oclusão. Não há solução que satisfaça ambos os requisitos; escolha de acordo com o cenário.

### O tópico de rastreamento contém dados, mas o destinatário não recebe nada

- **Sintoma**: `ros2 topic hz /perception/tracks` parece normal, mas o assinante que você escreveu não recebe nenhuma mensagem e também não informa nenhum erro.

- **Causa**: incompatibilidade de QoS. Ambos os tópicos usam `SensorDataQoS` (BEST_EFFORT); se o assinante usar o padrão RELIABLE, o DDS determina que eles não podem se conectar, simplesmente não estabelece uma conexão e não informa nenhum erro.

- **Solução**: confirme o QoS do publicador com `ros2 topic info -v` e altere o assinante para `rclcpp::SensorDataQoS()` (C++) ou `qos_profile_sensor_data` (Python).

### Após adicionar o rastreamento, o comportamento da detecção em quadros vazios deixa de funcionar

- **Sintoma**: o pipeline de detecção da seção 4.1 originalmente publicava uma mensagem a cada quadro (incluindo quadros vazios); após uma revisão do código, os rastreamentos são interrompidos imediatamente em cenários de oclusão.

- **Causa**: o nó de detecção retorna antecipadamente quando `detections` está vazio e não publica uma mensagem. O rastreamento incrementa seu contador de perdas com base em "nada foi observado neste quadro"; se nenhuma mensagem chegar, isso não conta como uma observação e se aproxima de "nada aconteceu".

- **Solução**: volte à seção 4.1 e confirme que o contrato para quadros vazios ainda é cumprido: publique a cada quadro e publique um array vazio para quadros vazios. Ao modificar o nó de detecção, não adicione sem cuidado um "retorno antecipado quando as caixas estiverem vazias".

> **Próxima etapa:** a seção 4.3 atribui uma classe semântica a cada pixel e deriva uma máscara de regiões candidatas a solo; ela não pode comprovar que o espaço está livre de colisões. Os IDs de rastreamento e as máscaras de segmentação são atualmente saídas independentes, portanto, qualquer integração posterior deve alinhar explicitamente seus carimbos de data e hora, e uma integração planejada não deve ser descrita como se já tivesse sido concluída.

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
