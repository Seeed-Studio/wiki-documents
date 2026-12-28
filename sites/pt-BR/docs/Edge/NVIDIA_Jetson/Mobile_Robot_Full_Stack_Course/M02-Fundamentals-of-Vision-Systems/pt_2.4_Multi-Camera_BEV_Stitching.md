---
title: "2.4 Composição BEV multicâmera e fundamentos da percepção de visão panorâmica"
description: "Curso full-stack de robótica móvel: 2.4 Composição BEV multicâmera e fundamentos da percepção de visão panorâmica"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_camera_bev_stitching
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.4 Composição BEV multicâmera e fundamentos da percepção de visão panorâmica

## Visão geral do curso

A calibração responde a "como cada câmera enxerga, onde está instalada e para onde aponta"; a composição responde a "como dispor o que as quatro câmeras enxergam em um único mapa". Ao final da seção 2.3, `calib_results/` já contém os arquivos de parâmetros intrínsecos das quatro direções e um `extrinsics.json`. Este capítulo coloca esses parâmetros em prática: primeiro explica detalhadamente a geometria da projeção e da composição e, em seguida, executa a visão aérea em tempo real no Jetson.

### Antes de começar: o que você aprenderá nesta lição

| Etapa | O que você entenderá | O que poderá fazer ao final |
| --- | --- | --- |
| Ler | Como a homografia $H$ mapeia "pontos no solo" para "pixels na imagem" | Acompanhar cada etapa da projeção BEV, sem mais tratar a composição como uma caixa-preta |
| Compreender | Por que as imagens das quatro câmeras podem compartilhar uma mesma tela sem conflitos | Diagnosticar desalinhamento nas emendas, diferenças de brilho e lacunas de cobertura |
| Executar | Como o `avm_ros2` utiliza os resultados da calibração e quais tópicos publica | Obter uma BEV em tempo real no RViz2 e verificá-la item por item |

Todo o fluxo de percepção de visão panorâmica pode ser dividido em seis etapas: 4 entradas de câmeras olho de peixe → calibração das câmeras → correção da distorção olho de peixe → transformação de perspectiva / projeção BEV → composição e mesclagem de imagens → saída de uma visão panorâmica de 360°. **A seção 2.3 avançada já produziu** `calib_results/{front,back,left,right}.json`, `extrinsics.json` e 4 arquivos YAML `equidistant`. Este capítulo não refaz a calibração; apenas utiliza esses arquivos e executa as últimas quatro etapas para gerar uma BEV em tempo real.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/SadCb2VUrocSAPxunAKcS5b1nNV.png" alt="Six-stage pipeline" /></div>

### Objetivos de aprendizagem

- Entender o significado geométrico da homografia $H$ e explicar sua relação com os parâmetros intrínsecos e extrínsecos calculados na seção 2.3.
- Entender onde está o "inverso" no mapeamento inverso de perspectiva (IPM): partir de cada pixel da tela BEV e voltar até a posição de amostragem na imagem original da câmera olho de peixe.
- Entender a estratégia de fusão multicâmera: seleção exclusiva de câmera, faixa estreita de transição, alinhamento do ganho de brilho e refinamento das emendas, além do problema que cada recurso evita.
- Executar o fluxo BEV em tempo real do `avm_ros2` no Jetson e visualizar e verificar sua saída no RViz2.
- Conhecer os limites da hipótese de planaridade e avaliar quais elementos de uma imagem BEV são confiáveis e quais são apenas artefatos de projeção.
- Distinguir a BEV métrica, a `valid_mask` e a visualização panorâmica em formato de tigela, e explicar por que regiões desconhecidas não devem ser preenchidas com cor.

### Lista de verificação de hardware e software

| Categoria | Descrição |
| --- | --- |
| Plataforma computacional | reComputer J501 (Jetson AGX Orin 32GB, JetPack 6.2.1, ROS 2 Humble) |
| Câmeras | 4 câmeras olho de peixe GMSL 3G (Hov 198) em um suporte fixo, espaçadas em intervalos de 90°, já calibradas quanto aos parâmetros intrínsecos e extrínsecos conforme a seção 2.3 |
| Tabuleiro de calibração | Tabuleiro de xadrez A4 (8×6 cantos internos, quadrados de 25 mm; usado para o posicionamento na calibração extrínseca da seção 2.3) |
| Pacotes ROS 2 | `avm_ros2` (renderização BEV e publicação de tópicos), `j501_avm_calib` (driver da câmera e configuração de calibração), RViz2 |
| Resultados da calibração | Arquivos JSON de parâmetros intrínsecos das quatro direções em `calib_results/` e `extrinsics.json` (saída da seção 2.3 e entrada direta deste capítulo) |

### Pré-requisitos

Conclua a seção 2.3 avançada: `~/workspace/ros2_bev/calib_results/` já deve conter os arquivos JSON das quatro direções e `extrinsics.json`, além de `camera_info/<dir>.yaml` (`distortion_model: equidistant`). O YAML `plumb_bob` do percurso principal não pode ser usado como entrada neste capítulo.

- Coordenadas homogêneas e multiplicação de matrizes (continuação dos pré-requisitos da seção 2.3; este capítulo também faz uso intenso de matrizes inversas).
- Fundamentos do ROS 2: inicialização, assinatura de tópicos e configuração de exibição no RViz2.

## Leia primeiro: dos resultados da calibração à visão aérea

### Por que precisamos de BEV?

A BEV (visão aérea) converte o mundo visto pelas câmeras em um mapa visto de cima. Uma câmera comum captura uma imagem em perspectiva — objetos próximos aparecem grandes, e objetos distantes, pequenos —, na qual é difícil determinar diretamente as posições reais dos objetos entre si; a BEV, por outro lado, usa as informações de calibração para projetar o conteúdo da superfície da via em um plano, fazendo com que veículos, pedestres e obstáculos apareçam como em um mapa. Isso não é apenas mais intuitivo para as pessoas, mas também facilita que as máquinas calculem distâncias, avaliem posições relativas e planejem movimentos. Assim, seja para a visão panorâmica de 360° de um carro, o estacionamento automatizado ou a percepção do ambiente por um robô, o papel central da BEV é transformar a "imagem vista" em um "mapa espacial compreensível".

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/E657bSIT5oAl7jxX2VjcOAWYnNg.png" alt="The role of BEV" /></div>

### Dos resultados da calibração a um mapa: a homografia H

A geometria da composição BEV se baseia quase inteiramente em uma hipótese: **o solo ao redor do veículo é aproximadamente plano**. Sob essa hipótese, o mundo 3D se reduz a 2D, e cada ponto no solo pode ser descrito por apenas duas coordenadas $(X, Y)$ (o referencial segue o referencial do corpo do veículo da seção 2.3, com `base_link` como origem).

Para cada câmera, a $H$ calculada pela calibração extrínseca da seção 2.3 descreve exatamente a correspondência entre "pontos no solo" e "pixels na imagem":

$s \begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = H \begin{bmatrix} X \\ Y \\ 1 \end{bmatrix}$

em que $(X, Y)$ é a posição do ponto no solo no referencial do corpo do veículo, $(u, v)$ é sua coordenada em pixels na imagem dessa câmera e $s$ é um fator de escala específico de cada ponto; "multiplicar pela mesma matriz e depois dividir mais uma vez" é a característica de uma transformação projetiva. $H$ é uma matriz 3×3 com 8 graus de liberdade, portanto, 4 pares de correspondências "ponto no solo ↔ ponto em pixels" são suficientes para calculá-la.

$H$ não é um novo parâmetro mágico — ela é a compressão de toda a cadeia de formação de imagem da seção 2.3 no plano do solo. Para o modelo de câmera estenopeica, se o solo for definido como $Z=0$, a fórmula completa de projeção se reduz a uma única matriz:

$H = K \begin{bmatrix} r_1 & r_2 & t \end{bmatrix}$

ou seja, os parâmetros intrínsecos $K$ multiplicados pelas duas primeiras colunas da rotação extrínseca e pela translação. Mas este projeto não deriva $H$ de $K, R, t$ — ele faz uma **medição direta**: durante a calibração extrínseca da seção 2.3, o tabuleiro de xadrez é colocado plano no solo e sua posição é medida com uma trena (borda mais próxima a 0,35 m do centro do veículo); as coordenadas dos cantos no solo são medidas, suas coordenadas em pixels são detectadas e `findHomography` calcula $H$ diretamente a partir dessas correspondências. Isso contorna o erro do modelo: $H$ encapsula "como esta câmera enxerga esta área do solo" como um todo — exatamente como era no momento da calibração é como será usado durante a execução.

**Para memorizar em uma linha:** $T_{base_camera}$ responde a "onde a câmera está instalada no veículo e para onde aponta"; $H$ responde a "onde um ponto no solo aparece em sua imagem". A primeira serve ao TF do RViz; a segunda serve à projeção BEV.

### Mapeamento inverso de perspectiva: de onde cada pixel da tela BEV obtém sua cor

Com $H$ em mãos, o modelo mental mais direto é "projetar a imagem original no solo". Mas a implementação pergunta o inverso: **a qual pixel da imagem original corresponde este pixel na tela BEV?** Responder "de onde você vem" pixel por pixel preenche toda a tela em uma única passagem — sem lacunas e sem necessidade de lidar com correspondências de um para muitos. É isso que significa o "inverso" no mapeamento inverso de perspectiva (IPM).

A abordagem clássica tem duas etapas: primeiro corrigir a distorção da imagem olho de peixe para obter uma imagem comum em perspectiva e depois aplicar uma transformação de perspectiva à imagem corrigida. Ela é intuitiva e permite verificações intermediárias, mas a tela de correção tem tamanho limitado, e uma imagem olho de peixe com grande campo de visão perde suas bordas. Este projeto usa **mapeamento inverso direto**: ignora a tela intermediária e volta do pixel BEV até o pixel original da imagem olho de peixe. Usando os parâmetros padrão (tela de 600×600, área de solo de 4×4 m) como exemplo, cada pixel passa por cinco etapas:

**Etapa 1: pixel da tela → coordenadas no solo.** O centro da tela é o centro do veículo; a escala é $s_{px} = \text{canvas_px} / \text{view_m} = 600 / 4 = 150$ pixels/metro:

$X = \frac{u - c}{s_{px}}, \qquad Y = -\frac{v - c}{s_{px}}$

$Y$ recebe um sinal negativo porque as coordenadas da imagem crescem para baixo, enquanto a parte superior da tela corresponde à direção frontal do veículo.

**Etapa 2: solo → coordenadas da imagem corrigida.** A $H$ salva na calibração mapeia os pixels da imagem corrigida para a tela de calibração (1000×1000, 100 pixels/metro). Combine-a com uma transformação de visualização $T_{view}$ (que dimensiona e translada as coordenadas da tela de calibração para a tela atual) em $H_s = T_{view} \cdot H$ e, em seguida, inverta-a para levar o pixel da tela atual de volta à imagem corrigida:

$\begin{bmatrix} u_d \\ v_d \\ 1 \end{bmatrix} \sim H_s^{-1} \begin{bmatrix} u \\ v \\ 1 \end{bmatrix}$

**Etapa 3: coordenadas corrigidas → coordenadas normalizadas.** Multiplique as coordenadas homogêneas à esquerda pela inversa dos parâmetros intrínsecos de correção $K_{new}^{-1}$ e depois divida pelo terceiro componente para obter $(x, y)$. É exatamente isso que a seção "coordenadas normalizadas da imagem" da seção 2.3 descreve. $K_{new}$ é gerada na calibração com balance=0.8 (0 = recortar todas as regiões inválidas, 1 = manter todo o campo de visão, 0.8 tende a preservá-lo).

**Etapa 4: coordenadas normalizadas → pixels da imagem de origem olho de peixe.** Esta etapa é a mais contraintuitiva e elegante: em 2.3, a distorção $D$ é o erro a ser removido, mas aqui ela é **usada no sentido direto**. `cv2.fisheye.distortPoints` deforma a posição ideal do raio $(x, y)$ pelo modelo olho de peixe para obter $(u_{raw}, v_{raw})$, a posição em que a lente real efetivamente o captura.

A cadeia de formação de imagem de 2.3 segue no sentido direto, de "mundo → pixels"; a cadeia deste capítulo faz o **caminho inverso** pela mesma rota:

$(u, v)_{bev} \xrightarrow{\ \div s_{px}\ } (X, Y) \xrightarrow{\ H_s^{-1}\ } (u, v)_d \xrightarrow{\ K_{new}^{-1}\ } (x, y) \xrightarrow{\ \text{olho de peixe } D\ } (u, v)_{raw}$

**Etapa 5: amostragem por tabela de consulta.** Juntas, as cinco etapas calculam uma coordenada de amostragem na imagem de origem para cada pixel da tela. Toda a tabela de consulta (mapx / mapy) é construída apenas uma vez; em tempo de execução, `cv2.remap` faz a amostragem com interpolação, sem resolver matrizes a cada quadro — é isso que permite cumprir o item de verificação "em tempo real" ao final do capítulo.

O fluxo completo dessa cadeia é o seguinte: a cadeia principal segue da esquerda para a direita por cinco transformações, e somente os pixels que também passam pelos três filtros abaixo contam como suporte válido — é isso que torna uma amostragem realmente confiável.

### Um mapeamento, três filtros

Uma coordenada calculada por mapeamento inverso é matematicamente válida, mas não necessariamente faz sentido amostrá-la do ponto de vista físico. A amostragem direta introduziria três tipos de "pixels falsos", então o código define um filtro para cada um:

| Filtro | O que bloqueia | Critério |
| --- | --- | --- |
| Verificação de limites | Coordenadas de amostragem fora da imagem de origem | $0 \le u_{raw} < w$ e $0 \le v_{raw} < h$ |
| Ramo frontal do solo | O mapeamento inverso da homografia tem dois ramos: o solo real à frente da câmera e a imagem dobrada atrás dela (esta última inverteria a visão para o lado oposto do veículo) | Teste de mesmo lado em relação aos pontos de referência do tabuleiro de xadrez salvos na calibração (insensível a uma inversão global de sinal de $H$) |
| Setor angular | Extrapolação da homografia: estender a visão de uma câmera além do seu setor de visada | Para cada câmera, um setor com transição suave em torno da própria linha de visada: peso total até um semiângulo de 50°, zero além de 75° |

Cada um dos três filtros bloqueia uma coisa: a verificação de limites bloqueia a "amostragem fora da imagem"; o ramo frontal da homografia bloqueia a "dobra para o lado oposto do veículo"; o setor angular bloqueia a "extrapolação da visão de uma câmera para um setor que ela não consegue enxergar". A interseção deles é o **suporte válido** dessa câmera. A união dos suportes das quatro câmeras é o conjunto de pixels efetivamente observados, publicado como `/avm/bev/valid_mask`. Pixels sem suporte de câmera permanecem desconhecidos: `owner` escolhe apenas entre as pontuações dos setores frontais e nunca usa câmeras vizinhas para preenchê-los. Se uma região desconhecida for preenchida, o mapa local tratará a lacuna como solo transitável. Uma proporção não observada abaixo de 5% fora da região da carroceria do veículo (0,46×0,46 m) é o limite de referência para a integridade do pipeline.

### Composição e mesclagem de múltiplas câmeras

As quatro câmeras estão posicionadas a 90° umas das outras, e o campo de visão da lente olho de peixe ultrapassa bastante 90°, portanto as visões adjacentes necessariamente se sobrepõem. A sobreposição é a base da qualidade da composição (o refinamento da emenda de 2.3 ocorre na faixa de sobreposição), mas também levanta uma questão: na região de sobreposição, a quem pertence cada pixel?

A resposta mais simples é uma média ponderada. Mas a média causa **imagens fantasma**: as projeções de um mesmo objeto nas duas visões adjacentes sempre diferem em alguns pixels, e a média em uma região ampla espalha essa diferença em uma imagem dupla e borrada.

A abordagem deste projeto é "primeiro uma seleção rígida, depois uma transição suave":

**Seleção rígida de propriedade (proprietário)**: cada pixel da tela pertence a exatamente uma câmera — aquela com a maior pontuação de "peso do setor angular × suporte válido". Pixels sem suporte de câmera permanecem desconhecidos e não são preenchidos com dados das câmeras vizinhas.

1. **Faixa de transição estreita**: aplique suavização gaussiana apenas dentro de 4 cm (`transition_m` = 0,04) de cada lado do limite de propriedade. Um limite rígido oscila entre quadros; uma transição ampla gera imagens fantasma. Os 4 cm são o compromisso entre os dois.
2. **Alinhamento do ganho de brilho**: multiplique cada câmera por um ganho escalar estimado a partir da mediana das razões de brilho na região de sobreposição (mínimos quadrados no domínio logarítmico, câmera frontal fixada em 1,0, limitado a 0,85–1,15), uniformizando as diferenças de exposição entre as quatro câmeras.
3. **Refinamento da emenda (opcional)**: execute uma vez quando a cena estiver estática: use corte em grafo dentro de uma faixa de aproximadamente 6 cm de cada lado do limite estável de propriedade para ajustar a emenda ao longo do caminho de menor diferença entre imagens, fazendo-a contornar o conteúdo com grandes diferenças.

O pipeline completo de mesclagem: a cadeia principal é o caminho de renderização por quadro; o ganho e o refinamento da emenda são ramificações de otimização executadas uma única vez após a calibração.

A composição final é expressa em uma linha de sobreposição ponderada:

$I_{bev} = \frac{\sum_{d} g_d \, w_d \, \mathcal{W}_d(I_d)}{\sum_{d} w_d}$

em que $\mathcal{W}_d$ é a projeção por tabela de consulta da $d$-ésima câmera, $w_d$ é o peso da faixa de transição e $g_d$ é o ganho. A região de 0,46×0,46 m coberta pela própria carroceria do veículo é mascarada — nenhuma das quatro câmeras consegue enxergar sob o próprio chassi.

**Resumo em uma linha:** a contradição na composição é "as emendas devem ser suaves" versus "os objetos não devem ser cortados ao meio"; a solução é uma faixa de transição estreita e o direcionamento da emenda por um caminho de baixa diferença, em vez de uma média em larga escala.

### BEV e AVM

BEV (visão aérea) é um "mapa espacial visto de cima", enquanto AVM (monitor de visão ao redor) é um "recurso de visão panorâmica de 360° para pessoas". O foco do BEV é unificar as visões das várias câmeras em um único referencial de coordenadas para que o sistema possa compreender a posição, a distância e as relações de movimento dos objetos; **o AVM, além disso, compõe e mescla essas visões em uma imagem aérea intuitiva** para que o motorista observe os arredores do veículo. **BEV trata de "compreender o espaço"; AVM trata de "apresentar o espaço"** — o primeiro é voltado à percepção de máquina, o segundo à interação humano-máquina, e os sistemas automotivos modernos de visão panorâmica geralmente são construídos sobre a tecnologia BEV.

O sistema em execução separa os dois: `/avm/bev/metric/image` é o mapa mensurável do solo de 4×4 m, que só pode ser incorporado ao mapa local junto com `valid_mask`; `/avm/bev/surround/image` é a visão de observação em formato de tigela para pessoas, cuja geometria não pode ser usada para medições. O nome oficial da cobertura é `valid_mask`: o desconhecido permanece desconhecido.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/DKD5b3gWZo4ozaxLxcoch6L3nuf.png" alt="BEV and AVM" /></div>

### Os limites da suposição de planaridade

A única condição para que a homografia seja válida é que "o ponto esteja no solo". Para conteúdo acima do solo, a imagem BEV não mostra sua forma real, mas a projeção de sua relação de contato com o solo:

- **Objetos acima do solo são alongados**: pedestres, mesas e cadeiras aparecem no BEV como borrões apontando para a câmera: o ponto de contato está correto, mas a "altura" se transforma em um rastro ao longo da linha de visada. Ao avaliar obstáculos, confie no ponto de contato, não no contorno do borrão.
- **Ondulações do solo**: rampas e meios-fios violam a suposição de planaridade, e a projeção se desloca com eles; o piso interno plano deste curso é aceitável.
- **Diferenças de iluminação**: o alinhamento de ganho compensa pequenas diferenças; quando a exposição automática das quatro câmeras difere muito, fixe a exposição e o balanço de branco na origem (retomando a verificação pré-calibração de 2.3).
- **Defasagem temporal**: `avm_bev` obtém o quadro mais recente de cada câmera independentemente (um tempo limite de 0,7 s o marca como inválido) e não faz sincronização por hardware. Com o veículo parado, isso é imperceptível; em movimento, a composição apresenta desalinhamentos momentâneos.

Mais um lembrete que retoma o final de 2.3: o BEV desta seção é uma projeção do **plano do solo**, não uma reconstrução 3D. Ele fornece "dados confiáveis da visão do solo" para grades de ocupação e navegação, mas não prevê a forma de objetos acima do solo. O projeto tem uma linha principal separada de BEV neural (o BEVDet estima a percepção 3D diretamente a partir das imagens de múltiplas câmeras); é uma abordagem diferente da composição geométrica clássica deste capítulo e não será detalhada aqui.

## Prática: use os resultados da calibração para gerar uma visão aérea em tempo real

A numeração das etapas continua a partir da seção avançada de 2.3: a estação de calibração já disponibilizou os arquivos. Este capítulo **não refaz a calibração**. Antes de começar, pare a estação de calibração (exclusão mútua do V4L2) e execute `avm_ros2` no Jetson. A página web `/bev` é apenas uma prévia; a aceitação formal verifica os tópicos ROS.

### Etapa 5: compile o pacote AVM ROS 2

`avm_ros2` apenas se inscreve nos tópicos de imagem do ROS 2, renderiza o BEV e publica o resultado; ele não abre `/dev/video*` diretamente — o controle do dispositivo de câmera permanece com o driver e a estação de calibração.

```bash
cd /home/seeed/workspace/ros2_bev/ros2_ws
source /opt/ros/humble/setup.bash
source /home/seeed/ros2_ws/install/setup.bash
colcon build --packages-select avm_ros2 --symlink-install
source install/setup.bash
```

### Etapa 6: inicie a composição BEV em tempo real

```bash
ros2 launch avm_ros2 avm_rviz.launch.py start_camera_driver:=true
```

Se os quatro tópicos `/cameras/{front,back,left,right}/image_raw` já tiverem publicadores (por exemplo, na reprodução de um arquivo bag), você pode omitir `start_camera_driver` e iniciar apenas a renderização. A prática do curso inicia o driver junto por padrão. Se a estação de calibração não for parada, o dispositivo estará ocupado e nenhum quadro será capturado.

```bash
ros2 launch avm_ros2 avm_rviz.launch.py
```

> **Dica:** a estação de calibração `calib_web.py` e o driver da câmera não podem usar o dispositivo V4L2 ao mesmo tempo: pare a estação de calibração antes de iniciar `start_camera_driver`, caso contrário, o dispositivo estará ocupado e nenhum quadro será capturado.

O RViz2 abre automaticamente uma visualização pré-configurada, exibindo `/avm/bev/image_annotated` por padrão (com uma sobreposição do estado de integridade). Para medições, marque `/avm/bev/metric/image` e `/avm/bev/valid_mask`; `/avm/bev/surround/image` serve apenas para observação — sua geometria não pode ser usada para medir. Os nomes antigos `/avm/bev/image` / `/avm/bev/coverage` existem apenas para compatibilidade. Parâmetros comuns do nó de renderização BEV `avm_bev`:

| Parâmetro | Padrão | Significado |
| --- | --- | --- |
| `view_m` | 4.0 | Extensão da cobertura do solo (metros); o centro da tela é o centro do veículo |
| `canvas_px` | 600 | Comprimento do lado da tela (pixels), pode ser de 400 a 1000; equilíbrio entre detalhes e latência |
| `rate_hz` | 5.0 | Frequência de renderização |
| `transition_m` | 0.04 | Largura da faixa de transição da junção (metros) |
| `require_all_cameras` | true | Nenhuma imagem é produzida se qualquer uma das quatro câmeras estiver ausente (pode ser desativado durante a solução de problemas) |

Principais tópicos de saída:

| Tópico | Conteúdo |
| --- | --- |
| `/avm/bev/metric/image` | Mapa mensurável do solo de 4×4 m. Só pode entrar no mapa local junto com `valid_mask` |
| `/avm/bev/surround/image` | Visualização em forma de tigela para observação humana; a geometria não pode ser usada para medir |
| `/avm/bev/valid_mask` | Pixels confiáveis do solo em mono8; o desconhecido permanece desconhecido, sendo proibido preenchê-lo |
| `/avm/bev/camera_mask` | Atribuição final em mono8: 0 = desconhecido, 1–4 = as quatro câmeras |
| `/avm/local_costmap` | Grade de ocupação de 4×4 m, 5 cm/célula (-1 desconhecido / 0 livre / 50 candidato / 100 candidato persistente) |
| `/avm/bev/diagnostics` | Backend de renderização (cuda/cpu), taxa de cobertura, estado de conexão das quatro câmeras |

O RViz também exibe `/avm/bev/image_annotated` (com sobreposição de integridade; não serve para medir). Os nomes antigos `/avm/bev/image` e `/avm/bev/coverage` são apenas aliases de compatibilidade para metric / valid_mask. A entrada pode ser a resolução de calibração de 1920×1536 ou o fluxo DDS de 960×768 do driver; o renderizador dimensiona a tabela de amostragem na mesma proporção, de modo que a geometria não seja distorcida.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/XcDkb0TrxoTVGTx64agcUG4rnkg.png" alt="Real-time BEV" /></div>

### Etapa 7: Verificar e ajustar

- **Alinhamento das junções**: observe as regiões de sobreposição das câmeras adjacentes — o tabuleiro de xadrez deve ser contínuo na junção, sem desalinhamento; se houver desalinhamento evidente, recalibre os parâmetros extrínsecos da câmera correspondente.
- **Precisão das distâncias**: coloque um objeto de tamanho conhecido em diferentes posições, meça-o em `/avm/bev/metric/image` e verifique `/avm/bev/valid_mask` ao mesmo tempo para confirmar a cobertura observada. A visualização panorâmica/em forma de tigela não pode ser usada para medir.
- **Consistência do brilho**: quando as câmeras apresentarem grandes diferenças de exposição/balanço de branco, fixe primeiro a exposição e o balanço de branco (consulte a verificação pré-calibração da seção 2.3) e depois utilize o alinhamento de ganho.
- **Desempenho em tempo real**: prefira tabelas de consulta de remapeamento ao cálculo de matrizes para cada quadro. Este projeto já está implementado dessa forma; verifique `/avm/bev/diagnostics` para confirmar que o backend de renderização e a cobertura estão em boas condições. Pixels desconhecidos devem permanecer desconhecidos — não os preencha na imagem.

### Executar o código

> **Observação**: substitua `<Jetson IP>` pelo IP real do seu Jetson. Para encontrá-lo, execute `hostname -I` no Jetson; não reutilize um endereço fixo.

O código deste capítulo está em `code/2.4_bev_avm/` neste repositório; o núcleo é `ros2_ws/src/avm_ros2`. Os demais pacotes `bev_*` / `bevdet_vendor` em `ros2_ws/src/` compõem a linha principal de BEV neural; sua inferência depende de CUDA/TensorRT e de arquivos de modelo que não estão no repositório, portanto servem apenas como referência de código-fonte. As ferramentas de calibração são compartilhadas com a seção 2.3 e não são duplicadas aqui: consulte [2.3](/pt-br/jetson_mobile_robot_camera_calibration) e `code/2.3_camera_calibration/` para `j501_avm_calib` e `calib_web.py`.

**clonar / obter o código** (envie a cópia local deste repositório para o Jetson)

```bash
scp -r code/2.4_bev_avm/ros2_ws/src/avm_ros2 \
      seeed@<Jetson IP>:~/workspace/ros2_bev/ros2_ws/src/
```

`avm_ros2` depende de `j501_avm_calib`, já compilado na seção 2.3: `start_camera_driver:=true` no arquivo de inicialização inicia seu nó `camera_driver`. Antes da implantação, conclua a seção "Executar o código" da seção 2.3 e certifique-se de que o pacote possa ser carregado a partir de `~/ros2_ws`.

**configurar (compilar)**

```bash
cd ~/workspace/ros2_bev/ros2_ws
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash        # 提供 j501_avm_calib 的接口与驱动
colcon build --packages-select avm_ros2 --symlink-install
source install/setup.bash
```

**executar (iniciar)**

```bash
# 标定台 calib_web.py 与相机驱动互斥占用 V4L2，先停掉
pkill -f calib_web.py || true
ros2 launch avm_ros2 avm_rviz.launch.py start_camera_driver:=true
```

**Verificar tópicos**: confirme que `/avm/bev/metric/image`, `/avm/bev/valid_mask`, `/avm/bev/surround/image` e `/avm/bev/diagnostics` continuam publicando; visualize `/avm/bev/image_annotated` no RViz.

## Entregáveis e critérios de aceitação

### Lista de verificação dos entregáveis

1. Um pipeline BEV em tempo real em execução: `/avm/bev/metric/image` e `/avm/bev/valid_mask` continuam publicando.
2. Capturas de tela do RViz2: BEV métrico e valid_mask, com um tabuleiro de xadrez ou objeto de tamanho conhecido colocado na junção. Uma imagem panorâmica pode ser anexada, mas não serve como base para medições.
3. (Avançado) capturas de tela de antes e depois de um refinamento de junção (a página web da estação de calibração fornece a comparação de antes e depois).

### Critérios de aceitação

| Verificação | Critério de aprovação | Em caso de falha, inspecione primeiro |
| --- | --- | --- |
| Geometria da composição | As linhas do solo são contínuas nas junções, sem desalinhamento evidente | Medições de posicionamento extrínseco, se os parâmetros intrínsecos estão desatualizados e se as quatro câmeras estão conectadas. Em caso de desalinhamento na junção, volte à direção correspondente em `/extrinsics` da seção 2.3, não à página de parâmetros intrínsecos, a menos que os próprios parâmetros intrínsecos estejam desatualizados |
| Integridade da cobertura | Proporção não observada fora da região da carroceria do veículo < 5%; regiões desconhecidas permanecem desconhecidas e não são preenchidas com dados vizinhos | Quedas de conexão das câmeras (diagnósticos), filtros de setor e de ramificação |
| Brilho | Nenhuma mudança brusca de brilho visível na região de sobreposição | Exposição fixa das quatro câmeras, eficácia do alinhamento de ganho |
| Tempo real | `/avm/bev/metric/image` continua publicando, os diagnósticos não apresentam ERRO | Backend de renderização, `canvas_px`, resolução de entrada |

## Perguntas frequentes e solução de problemas

### O BEV não produz nenhuma imagem

- **Causa**: `require_all_cameras` está ativado e o tópico de uma direção está ausente ou excedeu o tempo limite (0,7 s).
- **Solução**: verifique cada direção com `ros2 topic hz /cameras/front/image_raw`; durante a solução de problemas, você pode desativar temporariamente `require_all_cameras` e usar a composição parcial para identificar a direção com problema.

### Desalinhamento da junção

- **Causa**: medição incorreta do posicionamento extrínseco, especificação incompatível do tabuleiro de xadrez ou deformação do suporte da câmera.
- **Solução**: pare `avm_ros2`, volte à seção avançada `/extrinsics` da seção 2.3 e recalibre a direção correspondente. Não volte primeiro à página de parâmetros intrínsecos, a menos que os parâmetros intrínsecos dessa direção tenham sido marcados como desatualizados. Quando o desalinhamento aparecer consistentemente em um par de câmeras adjacentes, verifique primeiro o near_m dessa direção e a ordem dos cantos a 180°.

### Mudanças bruscas de brilho na região de sobreposição

- **Causa**: a exposição automática das quatro câmeras é inconsistente, ultrapassando o limite de 0,85–1,15 do alinhamento de ganho.
- **Solução**: fixe a exposição e o balanço de branco e, em seguida, recalibre os parâmetros extrínsecos para que o ganho seja estimado a partir da nova região de sobreposição.

### A inicialização informa que o dispositivo está ocupado

- **Causa**: `calib_web.py` e o driver da câmera não podem usar o dispositivo V4L2 ao mesmo tempo.
- **Solução**: pare a estação de calibração e use `start_camera_driver:=true`; ou mantenha o modo padrão e deixe que uma fonte de tópicos existente forneça as imagens.

> **Próxima etapa:** após concluir esta seção, a visão panorâmica de 360° pode servir como entrada para algoritmos de nível superior: ao conectar a detecção de faixas/obstáculos (M4) ou o SLAM visual (M3), forneça aos nós correspondentes os resultados de calibração da seção avançada 2.3 (camera_info `equidistant`, homografia H) junto com os tópicos BEV deste capítulo (`/avm/bev/metric/image`, `/avm/bev/valid_mask`, `/avm/local_costmap`). A visualização panorâmica/em forma de tigela destina-se apenas à observação humana.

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
