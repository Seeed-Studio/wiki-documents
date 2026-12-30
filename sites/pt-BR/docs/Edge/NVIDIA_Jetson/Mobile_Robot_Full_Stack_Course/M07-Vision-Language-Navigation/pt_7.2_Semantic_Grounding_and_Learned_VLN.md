---
title: "Ancoragem semântica LightNav-0 no Jetson para VLN aprendida"
description: "Curso completo de robótica móvel: 7.2 Entendendo o LightNav-0"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_grounding_learned_vln
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 7.2 Entendendo o LightNav-0

[Inglês](/pt-br/jetson_mobile_robot_semantic_grounding_learned_vln)

O capítulo 7.1 apresentou a VLN por meio da instrução “Localize a geladeira no cômodo e pare ao lado dela.” Este capítulo explica como o LightNav-0 transforma imagens da câmera e linguagem em um caminho local que um robô pode seguir.

Tenha uma ideia em mente: **o modelo lê a instrução e o histórico visual, gera dois símbolos de apontamento na imagem e três códigos de ação, e um decodificador reconstrói dez pontos de passagem a partir desses códigos.**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/13-lightnav-pipeline-v1.png" alt="LightNav-0 pipeline: instruction and visual history to ten local waypoints" /></div>

*Fluxo principal do LightNav-0. APOS e OPOS expressam o apontamento da ação e do alvo; a decodificação RVQ converte três códigos de ação em dez poses locais acumuladas.*

## Objetivos de aprendizagem

- Explicar como o LightNav usa um modelo de visão e linguagem para produzir saídas de navegação.
- Descrever as funções de SlowFast, APOS/OPOS e RVQ.
- Distinguir um caminho previsto, a execução pelo controlador e o resultado final da tarefa.

## 7.2.1 Como um modelo de linguagem pode gerar um caminho de navegação?

Um modelo de linguagem gera **tokens**, símbolos de seu vocabulário, um de cada vez. Um token pode ser um fragmento de texto ou um marcador definido especialmente. Um **modelo de visão e linguagem (VLM)** também converte imagens em características numéricas e as processa junto com o texto. Assim, ele pode responder a perguntas como “O que há na imagem?” ou “De que lado está a geladeira?”

Dizer “vá em direção à geladeira” ainda é insuficiente para o controle. A camada de execução precisa de uma direção de movimento, uma distância e um comportamento de giro. O LightNav adiciona **símbolos específicos de navegação com significados espaciais definidos** ao vocabulário do modelo.

Sua saída contém cinco tokens da tarefa:

| Saída | Pergunta que responde |
| --- | --- |
| APOS: apontamento da ação | Para onde na imagem a próxima ação deve ser direcionada? |
| OPOS: apontamento do objeto/alvo | Onde está o alvo indicado pela instrução na imagem? |
| Três códigos de ação | Qual caminho local é proposto para esta decisão? |

Os dois símbolos de apontamento expressam a intenção no espaço da imagem, enquanto os três códigos de ação representam juntos um caminho geométrico. O modelo gera símbolos em sequência; o decodificador os converte em posições na imagem e dados de movimento.

Suponha que a geladeira esteja no cômodo ao lado. OPOS pode apontar para o eletrodoméstico, APOS para a passagem da porta e os códigos de ação para um caminho que se aproxima dessa abertura. Isso permite inspecionar a intenção espacial e fornece informações de movimento mais específicas do que “em frente” ou “à esquerda”.

## 7.2.2 A arquitetura geral

O LightNav-0 é baseado no Qwen3-VL-4B-Instruct. Ele mantém a arquitetura principal compartilhada do modelo e a geração autorregressiva de tokens, aprendendo símbolos de navegação por meio de treinamento em vez de adicionar uma cabeça separada de previsão de trajetória contínua.

Uma solicitação pode ser entendida em cinco etapas:

1. **Selecionar observações.** Escolher a imagem atual e algumas imagens anteriores da câmera no histórico ordenado da tarefa.
2. **Extrair características visuais.** Codificar essas imagens numericamente e, em seguida, comprimir os detalhes espaciais de acordo com suas faixas no histórico.
3. **Interpretar as entradas em conjunto.** Fornecer ao modelo de linguagem as características das imagens, as informações temporais e a instrução para que ele possa relacionar o alvo, a cena e as visualizações anteriores.
4. **Gerar símbolos de navegação.** Produzir APOS, OPOS e três códigos de ação em ordem. Os símbolos gerados anteriormente também condicionam as previsões posteriores.
5. **Decodificar o caminho.** Consultar as características de movimento e compor dez poses acumuladas relativas ao referencial do robô no momento da captura.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/01-decision-loop.gif" alt="One LightNav decision" /></div>

*Figura 7.2-1. As entradas, os cinco tokens de navegação e a saída de dez pontos de passagem de uma decisão do LightNav.*

O histórico visual é a sequência de imagens capturadas durante essa tarefa de navegação. Ele permite que o modelo consulte móveis, passagens de portas e alvos vistos anteriormente, além da visualização atual.

**Por que gerar cinco símbolos ainda pode levar segundos?** O modelo precisa processar as imagens e todo o contexto de entrada antes de gerá-los. O cache pode reutilizar cálculos elegíveis. O SlowFast reduz a quantidade de informações visuais que cada solicitação precisa processar. Meça a latência real de toda a solicitação.

## 7.2.3 SlowFast: mais detalhes para visualizações recentes

Perto da geladeira, o robô precisa de detalhes sobre a passagem da porta, o chão e os obstáculos. Visualizações anteriores ainda podem ajudá-lo a inferir a direção do alvo. Fornecer todas as imagens com todos os detalhes faria o custo computacional crescer com a duração da tarefa.

**O SlowFast processa o histórico visual em diferentes resoluções temporais e espaciais.** As visualizações recentes são amostradas com maior frequência e mantêm mais detalhes; as mais antigas são amostradas com menor frequência e representadas de forma mais simplificada. O nome não descreve a velocidade de deslocamento do robô.

### Compressão temporal: selecionar menos imagens para esta previsão

A 4 Hz, a câmera fornece uma imagem a cada 0,25 segundo. Após aproximadamente um minuto, o buffer contém 240 quadros. O SlowFast seleciona os quadros por antiguidade em vez de enviar todos os 240 para a previsão atual.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/slowfast/time-selection.gif" alt="SlowFast temporal selection" /></div>

*Figura 7.2-2. O SlowFast seleciona observações atuais, recentes, de médio prazo, de longo prazo e iniciais de acordo com sua antiguidade.*

O princípio é **manter visualizações atuais e recentes consecutivas, amostrar grupos em intervalos no período intermediário, distribuir as seleções pelo histórico mais antigo e manter as observações iniciais como âncoras.**

Neste exemplo, os outros 158 quadros não são selecionados para esta previsão; eles podem permanecer no histórico original. A seleção é repetida em relação ao próximo quadro atual. Ela segue regras temporais, em vez de primeiro reconhecer qual imagem contém uma geladeira, portanto ainda pode deixar passar informações úteis.

### Compressão espacial: manter menos características das visualizações mais antigas

Após a seleção, o codificador visual produz características organizadas por localização espacial. Imagine uma grade sobre a imagem, com cada célula contendo números que descrevem a aparência e o contexto locais. O **agrupamento espacial** resume células vizinhas em um número menor de células.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/slowfast/spatial-pooling.gif" alt="SlowFast spatial pooling" /></div>

*Figura 7.2-3. O agrupamento espacial resume uma grade de características de 8×8 em grades de 4×4 ou 2×2.*

Para a mesma grade de exemplo de 8×8:

| Fator de agrupamento | Operação | Localizações espaciais mantidas |
| --- | --- | ---: |
| 1 | Manter as células inalteradas | 8×8 = 64 |
| 2 | Resumir cada região de 2×2 em uma célula | 4×4 = 16 |
| 4 | Resumir cada região de 4×4 em uma célula | 2×2 = 4 |

O fator 2 reduz ambas as dimensões, deixando um quarto da quantidade de localizações espaciais.

### Combinando as duas técnicas

| Faixa de observação | Tratamento temporal | Tratamento espacial |
| --- | --- | --- |
| Atual | Manter as visualizações mais recentes | Manter características detalhadas |
| Recente | Amostrar com maior frequência | Aplicar agrupamento moderado |
| Médio e longo prazo | Amostrar em intervalos ou ao longo da faixa | Usar representações mais simplificadas para visualizações mais antigas |
| Âncoras iniciais | Manter as observações iniciais | Resumi-las com menos características |

A compressão temporal reduz **quantas imagens entram na solicitação**. A compressão espacial reduz **quantas localizações de características cada imagem selecionada mantém**. A ordem é **seleção de quadros → codificação visual → agrupamento espacial das características codificadas**. A fonte chama a última operação de `post-ViT pooling`: agrupamento após o codificador Vision Transformer (ViT).

Consulte a [Leitura avançada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md#slowfast-configuration-and-time-representation) para conhecer as faixas e regras de seleção exatas.

## 7.2.4 APOS e OPOS: o objetivo e a próxima ação

Ver uma geladeira não significa que o robô possa se deslocar diretamente em direção a ela. Uma passagem de porta ou uma mesa pode exigir uma abordagem imediata diferente. O LightNav expressa essa distinção com dois canais de apontamento na imagem:

- **OPOS aponta para o alvo:** onde a geladeira aparece na imagem.
- **APOS aponta para a ação:** por exemplo, o piso transitável na passagem da porta.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/02-pointing-grid.gif" alt="APOS and OPOS pointing grid" /></div>

*Figura 7.2-4. O APOS laranja indica a direção da ação; o OPOS verde indica a localização do alvo.*

Para apontar com um símbolo, a implementação divide a imagem em **48 colunas e 27 linhas**, atribui um código a cada célula e mapeia um código previsto de volta ao centro da célula.

Em uma imagem de 480×270, uma célula tem 10×10 pixels. Com índices de linha e coluna começando em zero, a linha 10, coluna 24 tem o código `1 + 10×48 + 24 = 505`, correspondente ao pixel central `(245,105)`. O código 0 é reservado para um caso especial.

Pixels não fornecem distância, portanto uma coordenada de pixel OPOS não pode simplesmente ser convertida em metros por escala.

Quando o alvo está fora do campo de visão, OPOS pode indicar que nenhum ponto de alvo comum foi fornecido. APOS também aceita valores especiais para rotação à esquerda, rotação à direita e parada. Determine se uma saída é um ponto da grade ou um estado especial antes de interpretá-la.

No nosso exemplo, **OPOS na geladeira e APOS no chão da passagem podem ser apropriados**. Um ponto de ação no chão não garante que todo o chassi caiba na passagem. Verifique se há colisões no caminho e examine o apontamento na imagem capturada correspondente: uma posição de pixel antiga não pode ser aplicada a uma nova imagem após uma rotação.

## 7.2.5 RVQ: Como três códigos podem descrever um caminho?

Um caminho com dez pontos de passagem contém dez conjuntos de posição e orientação: 30 números no total. Em vez de escrever todos os 30, o LightNav **prevê três códigos que um decodificador usa para consultar e reconstruir características de movimento**.

### Pense em um esboço básico e duas correções

Você poderia desenhar uma rota curva esboçando sua forma geral, corrigindo as maiores diferenças e depois refinando o que resta. A RVQ funciona de modo semelhante: o primeiro nível representa o componente principal, o segundo fornece uma correção e o terceiro trata da diferença restante. Eles se combinam em um único caminho.

No programa, tanto o “esboço” quanto as “correções” são matrizes de características de movimento. Seus valores são somados antes da conversão em um caminho. O robô não percorre uma rota básica seguida de duas rotas de correção.

### Um código é um endereço; o conteúdo armazenado é somado

Comece com um número em vez de 30. Suponha que queremos representar `1.00` usando três tabelas preparadas. O modelo prevê os códigos `12, 7, 25`, e o decodificador consulta:

| Tabela | Código previsto | Valor armazenado | Soma acumulada |
| --- | ---: | ---: | ---: |
| Tabela básica | 12 | 0.80 | 0.80 |
| Primeira tabela de correção | 7 | 0.15 | 0.95 |
| Segunda tabela de correção | 25 | 0.05 | 1.00 |

Esses códigos e valores são um exemplo didático criado sem unidade de distância. O código 12 significa “ler a entrada 12 na tabela básica”. Ele não significa 12 metros nem o próprio número 0.80. **O decodificador soma os conteúdos recuperados, não os índices dos códigos `12 + 7 + 25`.**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/14-rvq-three-codes-v1.png" alt="RVQ: Three Codes, One Path" /></div>

*Figura 7.2-5. Três códigos selecionam entradas de tabelas cujas características de movimento são somadas e decodificadas em um caminho com dez pontos de passagem.*

### Um resíduo é a parte que ainda falta

Para representar 1.00, o primeiro nível fornece 0.80, restando 0.20. O segundo adiciona 0.15, restando 0.05. O terceiro adiciona 0.05. O valor alvo menos a aproximação atual é o **resíduo**.

Agora a terminologia tem um significado concreto: uma tabela de consulta é um **livro de códigos**, o vetor armazenado em uma entrada é uma **palavra de código**, e tabelas sucessivas que aproximam a diferença restante formam a **Quantização Vetorial Residual (RVQ)**. Este exemplo reconstrói o número exatamente; a quantização real geralmente deixa algum erro.

### Retorno ao caminho com dez pontos de passagem

O conjunto efetivamente usado aqui tem 256 entradas por tabela, cada uma contendo 30 valores de características de movimento. O modelo prevê um índice por tabela. O decodificador recupera os três vetores, soma os elementos correspondentes e restaura as unidades de movimento de acordo com as regras do conjunto:

**Três códigos → recuperar e somar palavras de código → recuperar dez incrementos de movimento → compor dez poses acumuladas.**

Um incremento descreve quanto se deslocar e girar em uma etapa. Uma pose acumulada descreve onde essa etapa termina em relação ao referencial inicial. A seção 7.2.6 explica a conversão.

Durante o treinamento, um caminho de demonstração conhecido pode ser codificado em três códigos como alvo de aprendizado. Durante a navegação, o modelo prevê códigos a partir de linguagem e imagens, e o decodificador reconstrói a proposta. Os livros de códigos são preparados com o modelo, não reconstruídos a cada solicitação. A consulta é determinística; a adequação à cena ainda depende da previsão e das verificações de execução.

## 7.2.6 Dez pontos de passagem: após girar, qual é a direção para a frente?

O decodificador recuperou dez incrementos de movimento, como “avançar um pouco” e “girar um pouco à esquerda”. Para transformá-los em um caminho, pergunte: **após cada etapa, onde está o robô em relação à sua posição inicial e para qual direção ele está voltado?**

### O robô gira; o referencial inicial não

Imagine estar no ponto de partida do robô. Chame sua direção inicial para a frente de X e sua direção inicial à esquerda de Y, e mantenha esses eixos fixos. Depois que o robô gira, sua própria direção “para a frente” muda, mas seus eixos de registro não.

Posição e orientação juntas formam uma **pose**, escrita como `(x, y, θ)`. Os dois primeiros números localizam o robô em relação ao ponto de partida; o terceiro registra seu ângulo em relação à orientação inicial.

### Acompanhe três movimentos

Comece em `(0, 0)`, voltado para X:

1. **Avance 0,5 m.** O robô chega a `(0.5, 0)`, ainda voltado para X.
2. **Gire 90° à esquerda no mesmo lugar.** A posição permanece `(0.5, 0)`, enquanto a orientação muda para Y.
3. **Avance mais 0,5 m na nova orientação.** O robô se desloca ao longo de Y e termina em `(0.5, 0.5)`, ainda voltado para Y.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/15-waypoints-turning-v1.png" alt="The robot turns while the starting axes stay fixed" /></div>

*Figura 7.2-6. O estado inicial e as três poses subsequentes. X permanece como a direção inicial para a frente e Y como a direção inicial à esquerda; o movimento para a frente após o giro à esquerda aumenta Y.*

O detalhe importante é a etapa 3: **“para a frente” refere-se à orientação do robô naquele momento.** Após um giro à esquerda, esse movimento não aumenta mais a coordenada X original. Um giro no mesmo lugar mantém a posição inalterada, mas afeta a direção do próximo movimento.

### Incrementos dizem “quanto mais”; pontos de passagem dizem “onde agora”

“Avance mais 0,5 m” é um **incremento**. “O robô está agora em `(0.5, 0.5)`, voltado 90° à esquerda de sua orientação inicial” é uma **pose acumulada**.

O movimento em linha reta torna a diferença especialmente clara. Dois movimentos sucessivos de 0,15 m têm incrementos idênticos, mas posições acumuladas de 0,15 m e 0,30 m. A segunda posição já inclui o primeiro movimento; adicionar 0,15 m novamente o contaria duas vezes.

Para movimentos com rotação, o decodificador considera a orientação anterior antes de acumular a translação. Essa composição de posição e orientação no plano é descrita matematicamente por **SE(2)**. O exemplo dos três movimentos é suficiente para entender a ideia principal; as fórmulas estão na Leitura avançada.

### As dez poses retornadas pelo LightNav já são acumuladas

Cada ponto retornado especifica **uma posição e uma orientação propostas em relação ao referencial do robô no momento em que a imagem de entrada foi capturada**. O decodificador já compôs os incrementos. A camada de execução não deve somar novamente as dez poses retornadas.

Ela usa a posição e a orientação do robô na sala no momento da captura para situar esse caminho local no referencial global da simulação e, em seguida, entrega o resultado ao controlador. O capítulo 7.3 mostra como executar a integração.

Os dez pontos especificam uma ordem espacial, não prazos. Eles não atribuem cada ponto a um segundo específico. O controlador escolhe a velocidade de deslocamento, e o percurso real deve ser registrado separadamente.

## 7.2.7 Como o modelo aprende a navegar?

Adicionar símbolos a um vocabulário não ensina um modelo quando usá-los. O artigo descreve três etapas de treinamento que adaptam suas capacidades de visão e linguagem para a navegação.

### Etapa 1: Fortalecer a compreensão espacial e de ações

Reconhecer uma geladeira é diferente de entender como chegar ao chão ao lado dela. O treinamento intermediário de raciocínio incorporado usa tarefas que envolvem relações espaciais, apontamento em imagens, respostas a perguntas sobre vídeos e associações entre pontos de vista. Avaliar qual abertura leva a outro cômodo, por exemplo, conecta a compreensão visual a ações possíveis.

### Etapa 2: Aprender saídas de navegação a partir de demonstrações

O ajuste fino supervisionado associa instruções e observações a APOS, OPOS e trajetórias de referência. As trajetórias de referência são codificadas em códigos RVQ, e o modelo aprende a prever esses símbolos. Isso conecta a compreensão visual à representação de ações.

Aprender apenas com rotas de especialistas deixa uma lacuna: o modelo pode se desviar durante suas próprias execuções e encontrar imagens ausentes das demonstrações. **DAgger (agregação de conjuntos de dados)** adiciona exemplos desses estados. Execute a política atual, obtenha rótulos corretivos de uma política de referência nos estados que ela realmente visita e adicione esses exemplos ao treinamento. O objetivo é abranger tanto os estados que o próprio modelo provavelmente encontrará quanto as rotas ideais.

### Etapa 3: Melhorar decisões usando execuções completas

Corresponder a uma demonstração em uma decisão não garante o sucesso da tarefa completa. O aprendizado por reforço on-line executa tarefas em simulação e usa os retornos resultantes para atualizar a política. O artigo usa **GRPO (otimização de política relativa ao grupo)**, que compara os retornos de várias tentativas da mesma tarefa para favorecer comportamentos melhores.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/05-training-stages.gif" alt="LightNav training stages" /></div>

*Figura 7.2-7. Raciocínio incorporado, ajuste fino supervisionado e aprendizado por reforço on-line desenvolvem as capacidades de navegação do LightNav.*

As etapas fortalecem a compreensão espacial e de ações, ensinam saídas de referência e refinam decisões por meio de feedback sobre as execuções. Dados de treinamento e recompensas fornecem sinais de aprendizado; durante a operação, o modelo faz previsões a partir de imagens e linguagem sem receber as coordenadas globais reais do alvo como uma dica oculta.

Um novo cômodo, câmera ou chassi ainda pode diferir daqueles usados no treinamento. O modelo pode apontar corretamente para a geladeira, mas propor um caminho pelo qual o robô não consegue passar pela porta, ou decidir parar cedo demais. Avalie as entradas, as previsões e a execução real em conjunto.

## Interpretação de paradas e resultados da tarefa

APOS STOP é um estado especial do canal de apontamento. A parada da ação é expressa pela decodificação da ação e pelo campo `stop` de nível superior da resposta. Interprete-os separadamente. Se APOS STOP acompanhar um movimento diferente de zero, a integração local rejeita a inconsistência e deve registrar um conflito semântico, em vez de classificar todos esses eventos como falhas de decodificação.

Uma parada do modelo, uma parada do usuário e uma parada de proteção contra colisão têm causas diferentes. **A conclusão da tarefa da geladeira ainda exige a verificação da posição e da velocidade reais, das colisões e das condições de parada definidas para a tarefa.** A parada do modelo é uma decisão observável, não uma pontuação de sucesso da tarefa.

## Revisão e autoavaliação

O algoritmo conecta **instrução e histórico visual → seleção e compressão SlowFast → dois símbolos de apontamento e três códigos de ação → decodificação RVQ → dez poses locais acumuladas**. A camada de execução os transforma em uma trajetória no referencial global, acompanha essa trajetória e fornece novas imagens.

1. Como o LightNav pode usar a geração de tokens de um modelo de linguagem para navegação? O que representam os dois símbolos de apontamento e os três códigos de ação?
2. O que a compressão temporal e a espacial reduzem, respectivamente? Por que o agrupamento com fator 2 transforma 64 posições espaciais em 16?
3. Por que tanto OPOS na geladeira quanto APOS na passagem da porta podem ser escolhas razoáveis?
4. Explique o RVQ de três níveis usando o exemplo do resíduo. Como a codificação de uma trajetória de treinamento difere da previsão de códigos durante a navegação?
5. Por que avançar 0,5 m, virar 90° à esquerda e avançar 0,5 m termina em `(0.5, 0.5)`? Por que as poses retornadas não devem ser acumuladas novamente?
6. Qual é a contribuição de cada etapa de treinamento? Por que é necessária uma avaliação independente após uma parada do modelo?

Não é necessário memorizar os campos de configuração. Consulte [Leitura avançada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md) para obter fórmulas, configurações exatas, localizações no código-fonte e verificações offline. Para associar imagens reais, tokens e todas as dez poses, siga o [Laboratório 2: Interprete uma previsão real](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#lab-2-interpret-a-real-prediction).

## Referências e próximos passos

O artigo, a versão fixa do código-fonte, a revisão do modelo e as verificações dos materiais didáticos estão listados em [Versões e código-fonte](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md#versions-and-source). A duração das animações ilustra os mecanismos, em vez de medir a latência de inferência ou o desempenho na tarefa.

[7.1 Introdução à VLN](/pt-br/jetson_mobile_robot_vln_fundamentals) · [Voltar ao M7](/pt-br/jetson_mobile_robot_vision_language_navigation_overview) · [7.3 Execute a demonstração](/pt-br/jetson_mobile_robot_navigation_prediction_closed_loop_control)

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
