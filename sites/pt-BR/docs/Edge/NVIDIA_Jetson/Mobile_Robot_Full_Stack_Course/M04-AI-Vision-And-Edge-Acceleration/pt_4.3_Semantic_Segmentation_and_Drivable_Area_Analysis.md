---
title: "4.3 Segmentação semântica: das classes de pixels aos candidatos a solo"
description: "Curso completo de robótica móvel: 4.3 Segmentação semântica: das classes de pixels aos candidatos a solo"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_segmentation_drivable_area_analysis
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.3 Segmentação semântica: das classes de pixels aos candidatos a solo

## O que este capítulo explica

### Ponto de entrada do código do curso

Execute este capítulo a partir do diretório `code/` do M4 no código-fonte clonado do curso:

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

A detecção de objetos desenha caixas ao redor dos objetos. A segmentação semântica prevê uma classe para **cada pixel** de uma imagem. Ela mostra quais regiões se parecem com estrada, parede ou veículo, e um mapeamento de classes pode transformar regiões selecionadas em uma máscara de candidatos a solo. Uma classe prevista responde à pergunta “com o que este pixel se parece?”. Por si só, ela não responde à pergunta “o robô pode atravessar este local com segurança?”.

Este capítulo usa um modelo SegFormer-B0 com 19 classes do Cityscapes para explicar duas saídas. `/perception/semantic_mask` armazena um ID de classe para cada pixel. `/perception/drivable_mask` grava 255 onde a classe prevista é selecionada pela configuração e 0 nos demais locais. O segundo tópico mantém seu nome atual, mas sua interpretação útil é **candidato a solo**.

Ao final, você deverá ser capaz de distinguir três tarefas de segmentação, interpretar métricas de segmentação e logits, explicar por que a geometria é restaurada antes da atribuição das classes finais e interpretar corretamente as duas máscaras.

### Prévia da execução

A partir de `$M4_CODE_ROOT` no Jetson, execute a demonstração independente de segmentação:

```bash
./scripts/m4/run_m4_3_demo.sh
```

Para alternar entre módulos em um navegador, execute `./scripts/m4/run_m4_web_hub.sh` e abra `http://<Jetson-IP>:8080/m4/3`. Selecione “4.3 Segmentation” para visualizar a imagem original, a visualização semântica e a visualização de candidatos a solo. Execute um modo por vez.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/m4_runtime_m43_segmentation.png" alt="M4.3 semantic segmentation and ground-candidate view in the Jetson Hub" /></div>

*Um vídeo de uma estrada ao ar livre. O verde marca os pixels que o modelo prevê como estrada e que o mapeamento inclui na máscara de candidatos a solo.*

## 1. Classes de pixels e instâncias de objetos

Imagine um quadro com dois carros, um trecho de estrada e uma parede. As tarefas de segmentação diferem quanto à necessidade de distinguir os dois carros:

| Tarefa | Saída | Consegue separar os dois carros? |
| --- | --- | --- |
| Segmentação semântica | Um ID de classe por pixel | Não; ambos os carros têm pixels rotulados como carro |
| Segmentação de instâncias | Uma máscara e um ID de instância por objeto | Sim; cada carro tem sua própria máscara |
| Segmentação panóptica | Um resultado unificado para regiões como estrada e parede, além de instâncias identificáveis de objetos | Sim, mantendo a classe da região da estrada |

Este capítulo usa **segmentação semântica** para atribuir pixels a classes como estrada, parede e carro. Uma máscara semântica não contém ID de alvo, distância ou altura. Acompanhar um carro específico entre quadros também exige informações sobre a identidade do objeto.

## 2. Como uma imagem se torna um mapa de classes

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/6a769168c7fb4465ce536068fb66a385a2afde28.png" alt="Segmentation pipeline: source image → letterbox → SegFormer-B0 logits → restore to the original size → semantic mask and ground candidates" /></div>

Um quadro passa pela seguinte sequência:

```text
Original image → aspect-preserving resize and letterbox padding → normalized input
               → SegFormer-B0 → class logits
               → restore logits to the original image geometry → pixelwise argmax
               → semantic mask → configured class mapping → ground-candidate mask
```

**Redimensionamento e preenchimento.** O modelo recebe uma entrada de tamanho fixo, enquanto a imagem da câmera tem sua própria proporção. O redimensionamento sem distorção preserva as formas dos objetos; o preenchimento por letterbox ocupa a área restante. O pipeline registra a escala e o preenchimento para que a saída possa ser alinhada à imagem original. A implementação atual amostra a imagem redimensionada por interpolação bilinear e, em seguida, converte suas cores para a ordem de canais e os valores normalizados do modelo. A perda da geometria registrada deslocaria os limites da máscara no quadro original.

Para uma imagem original `W×H` e uma entrada do modelo `Wm×Hm`, a escala é `min(Wm/W, Hm/H)`. As dimensões redimensionadas são arredondadas, e a largura ou altura restante torna-se preenchimento. A restauração deve usar as **dimensões arredondadas e as posições de preenchimento reais**; esticar diretamente a área preenchida do modelo até o tamanho da imagem original desalinharia as regiões.

**Logits.** Este modelo recebe uma entrada de formato `[1,3,512,1024]` e produz logits de formato `[1,19,128,256]`: tamanho do lote, 19 classes e, em seguida, altura e largura com um quarto da resolução de entrada. Cada posição de saída tem 19 pontuações. Elas são chamadas de logits e ainda não são probabilidades. A classe com a maior pontuação pode se tornar a classe final depois que o resultado for restaurado para a imagem original.

**Restaurar antes de classificar.** A implementação usa a escala e o preenchimento salvos para restaurar os logits de cada classe às posições correspondentes na imagem original por interpolação bilinear. O preenchimento não faz parte da cena real. Em seguida, ela seleciona a classe com a maior pontuação (argmax) em cada pixel. Esses IDs de classe formam `/perception/semantic_mask`.

Considere um exemplo didático com apenas estrada e parede. Na posição de saída à esquerda, os logits são `road=4, wall=0`; à direita, são `road=0, wall=2`. Em um ponto a 60% do caminho da esquerda para a direita, a interpolação linear resulta em `road=1.6, wall=1.2`, portanto estrada ainda vence. Se cada extremidade for classificada primeiro e o mapa de classes for ampliado com amostragem pelo vizinho mais próximo, esse ponto herdará parede da direita. **Interpole as pontuações antes de escolher uma classe** para preservar a competição perto de um limite.

Uma geometria correta não garante uma classe correta. A geometria determina onde uma previsão é desenhada; os pesos do modelo determinam o que é previsto. Móveis e cabos em ambientes internos diferem das cenas e classes de um conjunto de dados de estradas, portanto a geometria, por si só, não elimina essa diferença entre cenas.

## 3. Interpretando métricas de segmentação

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/9cdd9d6e2fa9a2e0ee913415eb2c10e57ebf6560.png" alt="TP / FP / FN and the IoU convention" /></div>

A avaliação de um mapa de classes exige uma imagem de referência com pixels rotulados. Para uma classe, como estrada:

- **TP:** um pixel é estrada tanto na referência quanto na previsão.
- **FP:** um pixel não é estrada na referência, mas é previsto como estrada.
- **FN:** um pixel de estrada é previsto como outra classe.

Para essa classe, `IoU = TP / (TP + FP + FN)`. A **mIoU** calcula a média das IoUs por classe. A **acurácia por pixel** é a fração de todos os pixels classificados corretamente. A **FW-IoU** calcula a média das IoUs das classes com pesos baseados na proporção de pixels de referência de cada classe: `Σ(class frequency × class IoU)`.

Em uma imagem didática de 100 pixels, suponha que a referência tenha 80 pixels de solo, 15 de parede e 5 de pessoa. Se um modelo prever solo em toda a imagem, a acurácia por pixel ainda será de 80%. A IoU de solo é de 80%, enquanto as IoUs de parede e pessoa são zero; assim, a mIoU é de aproximadamente 26,7% e a FW-IoU é de 64%. A mesma previsão produz números diferentes porque as métricas respondem a perguntas diferentes: quantos pixels estão corretos no total, qual é o desempenho de cada classe e quanto as classes comuns contribuem.

Analise também a **IoU por classe e a matriz de confusão**. Classificar incorretamente muitos pixels de pessoa como parede pode quase não alterar a acurácia geral, mas ser muito relevante para a tarefa. Essas métricas descrevem a qualidade da previsão de classes; mesmo uma classe de solo prevista corretamente não comprova que a passagem é segura.

## 4. Por que este capítulo usa SegFormer-B0

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/aa16630b65003953c2aa5276a7a7bb82b2b29244.png" alt="SegFormer versus DeepLabV3+ architecture" /></div>

Modelos de segmentação semântica extraem características da imagem e as combinam em um mapa de pontuações de classes. Duas arquiteturas comuns obtêm contexto de maneiras diferentes:

| Arquitetura | Como obtém contexto | Como forma um resultado de segmentação |
| --- | --- | --- |
| SegFormer | Um Transformer MiT hierárquico extrai características em várias escalas | Um decodificador leve composto inteiramente por MLPs combina essas características em logits |
| DeepLabV3+ | Uma rede base convolucional usa convolução atrous e ASPP para combinar informações de diferentes campos receptivos | Um decodificador combina características de camadas menos profundas para refinar os limites dos objetos |

Por que usar várias escalas? Uma região extensa de estrada se beneficia de um contexto mais amplo, enquanto um poste fino ou o limite de um objeto precisa de detalhes locais. O SegFormer reúne informações de características em várias resoluções. O DeepLabV3+ usa ramificações de convolução atrous com diferentes taxas para observar diferentes alcances e, em seguida, combina características de camadas menos profundas para recuperar os limites.

O pipeline em execução aqui usa SegFormer-B0, portanto a ideia principal é **características em múltiplas escalas → logits → mapa de classes da imagem original**. A tabela descreve a arquitetura, não uma classificação universal de velocidade ou acurácia. A escolha do modelo depende de dados rotulados da cena de destino e das condições de implantação.

Leitura complementar: [artigo sobre SegFormer](https://arxiv.org/abs/2105.15203), [artigo sobre DeepLabV3+](https://arxiv.org/abs/1802.02611) e [documentação do modelo SegFormer](https://huggingface.co/docs/transformers/model_doc/segformer).

## 5. Da Máscara Semântica aos Candidatos a Solo

Os IDs de classe do modelo atual vêm do Cityscapes. A configuração `drivable_class_ids: [0]` seleciona o ID 0, `road`. A implementação primeiro cria uma tabela de consulta a partir da configuração e, em seguida, verifica a classe prevista de cada pixel. Um ID selecionado resulta em 255 na máscara de candidatos; qualquer outro ID resulta em 0. Assim, um pixel de estrada se torna 255, enquanto um pixel de calçada (ID 1) permanece 0. Adicionar 1 à lista altera o mapeamento, não a previsão de classe original do modelo.

| Tópico | Significado do pixel | Pergunta a fazer |
| --- | --- | --- |
| `/perception/semantic_mask` | ID de classe de 0 a 18 | Qual classe o modelo previu aqui? |
| `/perception/drivable_mask` | 0 ou 255 | Essa classe prevista foi selecionada como candidata a solo? |

“Drivable” no nome do tópico não significa que seja seguro atravessar a área. A máscara não sabe se a superfície suporta o robô, se há um cabo fino ou um obstáculo suspenso, ou se o corpo do robô cabe no espaço. Ela fornece uma **pista semântica**; a movimentação segura também exige geometria, informações sobre obstáculos e as dimensões do robô.

## 6. Inspecionando as Duas Saídas

Com a demonstração independente em execução, use outro terminal com o ambiente ROS 2 carregado para inspecionar exemplos de cabeçalhos dos dois tópicos:

```bash
source "$M4_CODE_ROOT/ros2_ws/install/setup.bash"
ros2 topic echo /perception/semantic_mask --once --field header
ros2 topic echo /perception/drivable_mask --once --field header
```

No navegador, alterne entre a imagem de origem, o mapa semântico e a visualização de candidatos a solo. Encontre um limite entre a estrada e outra classe: primeiro veja onde o modelo atribui classes e, em seguida, verifique se o mapeamento seleciona apenas as classes configuradas. Se um piso interno for previsto como estrada, interprete-o como um **candidato previsto como estrada**, não como uma rota aprovada para o robô.

### Verifique seu Entendimento

1. Dois carros próximos têm IDs diferentes em uma máscara semântica? Que informação adicional é necessária para distingui-los entre quadros?
2. Por que restaurar os logits ao tamanho da imagem original antes de aplicar argmax? O que muda se o exemplo de limite for classificado primeiro?
3. Qual métrica ainda pode parecer alta quando todos os pixels são previstos como a classe mais comum? O que mais você deve inspecionar?
4. Se a calçada for adicionada a `drivable_class_ids`, o que muda na máscara semântica e na máscara de candidatos a solo?

**Respostas:** 1. Ambos os carros pertencem à classe carro; IDs de instância ou de rastreamento são necessários para distingui-los ao longo do tempo. 2. Classificar primeiro faz com que o ponto intermediário do exemplo herde a classe parede e perca as informações de pontuação que ainda favorecem a estrada. 3. A acurácia por pixel pode permanecer alta; inspecione a IoU por classe, a mIoU e a matriz de confusão. 4. A máscara semântica permanece inalterada; os pixels previstos como calçada passam a ser 255 na máscara de candidatos.

---

## Suporte Técnico e Discussão sobre Produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
