---
title: "2.3 Calibração de câmeras: da compreensão dos parâmetros intrínsecos e extrínsecos à conclusão da calibração estéreo"
description: "Curso completo de robótica móvel: 2.3 Calibração de câmeras: da compreensão dos parâmetros intrínsecos e extrínsecos à conclusão da calibração estéreo"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_camera_calibration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.3 Calibração de câmeras: da compreensão dos parâmetros intrínsecos e extrínsecos à conclusão da calibração estéreo

## Visão geral do curso

Uma câmera captura um quadro, mas não sabe por si só onde um pixel está localizado no mundo real. A calibração fornece essa relação geométrica ausente: correção de distorção de imagens, localização por SLAM, medição de distância estéreo, reconstrução 3D e preensão robótica utilizam o mesmo resultado de calibração. Esta aula transforma um conjunto de parâmetros abstratos em uma configuração `camera_info` que os nós ROS2 podem carregar e validar diretamente.

### Antes de começar: o que esta aula abordará

| Etapa     | O que você entenderá                                                | O que você poderá fazer ao final                                          |
| --------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Interpretar | Como os pixels se relacionam com o espaço e a que respondem os parâmetros intrínsecos e extrínsecos | Ler resultados de calibração sem tratar os parâmetros como uma caixa-preta |
| Capturar   | Por que o tabuleiro deve ocupar diferentes posições, distâncias e inclinações | Capturar dados suficientemente variados para a calibração                                |
| Validar  | O que o erro de reprojeção e o alinhamento epipolar indicam            | Avaliar se um arquivo de calibração é realmente utilizável                 |

### Objetivos de aprendizagem

- Entender o significado físico do modelo de câmera pinhole e dos modelos de distorção, e dominar o cálculo da matriz intrínseca $K$ e dos coeficientes de distorção $(k_1, k_2, p_1, p_2, k_3)$.
- Entender o significado geométrico dos parâmetros extrínsecos (rotação $R$ e translação $t$) e ser capaz de construir a transformação entre o referencial da câmera e o referencial do mundo.
- Concluir a calibração de câmeras monoculares e estéreo, produzindo um arquivo YAML $camera\_info$ utilizável.
- Avaliar quantitativamente a precisão da calibração por meio do erro de reprojeção e identificar e descartar dados de calibração de baixa qualidade.
- Entender os conceitos básicos da calibração mão-olho (câmera na mão / câmera fixa), preparando a base para o módulo de visão do braço robótico M9.
- Percurso avançado: explicar por que uma lente olho de peixe de 198° não usa `plumb_bob`, por que a diversidade é mais importante do que acumular quadros, por que novos parâmetros intrínsecos exigem refazer os extrínsecos e por que o tabuleiro apresenta uma ambiguidade de 180°; e produzir os arquivos YAML + JSON `equidistant` que a seção 2.4 utiliza diretamente.

### Lista de verificação de hardware e software

| Categoria           | Descrição                                                                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Plataforma de computação   | Placa J501 (ou um computador x86/ARM equivalente executando Ubuntu 22.04)                                                                                                                                                                                                                            |
| Câmeras            | 1–2 câmeras (GMSL / USB / MIPI; este curso usa câmeras GMSL como exemplo) — 1 câmera para calibração monocular, 2 câmeras sincronizadas para calibração estéreo                                                                                                                          |
| Alvo de calibração | Tabuleiro de xadrez ou ChArUco. O exemplo principal do ROS usa um tabuleiro 9×7 em papel A4; **o fluxo de trabalho avançado com quatro câmeras olho de peixe deve usar 8×6 cantos internos com quadrados de 25 mm**, correspondendo à configuração em tempo real da seção 2.4. O tamanho dos quadrados deve ser conhecido e preciso, a impressão deve ser feita sem redimensionamento e os dois tabuleiros não devem ser confundidos. |
| Ferramentas de calibração  | Principal: ROS `camera_calibration` ou Kalibr. Avançado: `python3 tools/calib_web.py` (navegador `http://<jetson-ip>:8090`). Não use o hub de GPU do `fisheye-avm-calib` em `:8787`.                                                                                                                |
| Acessórios        | Trena (para medir o tamanho dos quadrados do alvo), tripé ou suporte rígido, iluminação uniforme                                                                                                                                                                                                |

### Pré-requisitos

- M2.1–M2.3: o driver da câmera funciona corretamente e você consegue obter um fluxo de imagens de forma confiável por meio de tópicos ROS ou de um SDK.
- Noções básicas de álgebra linear: multiplicação de matrizes, coordenadas homogêneas e operações básicas com matrizes de rotação e vetores de translação.
- Noções básicas de ROS: saber publicar e assinar tópicos de imagem e entender os formatos de mensagem $sensor\_msgs/Image$ e $sensor\_msgs/CameraInfo$.

> **Verificação antes da calibração:** É necessário travar o foco ou desativar o foco automático; caso contrário, os parâmetros intrínsecos mudarão durante a captura e o resultado não poderá ser reutilizado. A lente deve estar limpa e o tabuleiro de calibração, plano. Ajuste a exposição e o balanço de branco para obter "cantos nítidos, sem superexposição e sem reflexos fortes"; a decisão de desativar a exposição automática depende da câmera e da iluminação local — não é necessário aplicar uma regra fixa mecanicamente.

## Leia primeiro: como uma câmera transforma o mundo em pixels

Pense primeiro em uma câmera como um instrumento de medição que "comprime o mundo 3D em uma foto 2D". A calibração não exige que você domine matemática complexa de antemão; basta responder a três perguntas em ordem:

1. Como esta câmera transforma luz em pixels?
2. Quanto a lente curva as linhas retas?
3. Qual é a distância e a orientação da câmera em relação a outro referencial de coordenadas?

As fórmulas abaixo respondem a essas três perguntas.

### Modelo de câmera pinhole e distorção

A essência da calibração de câmeras é usar um conjunto de pontos cujas posições são conhecidas para determinar, por cálculo inverso, **como uma câmera projeta o mundo 3D em pixels 2D**: onde um mesmo ponto espacial aparece, qual é seu tamanho aparente e quanto as bordas se deslocam são aspectos determinados por esse modelo. Primeiro, descrevemos o processo com o modelo de câmera pinhole (o caso mais ideal).

#### Formação de imagem por orifício: a "câmera" mais simples

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ILTUbTCaJo627QxZcM9cIPZKnie.gif" alt="Pinhole imaging illustration" /></div>

Antes de mergulhar nas fórmulas, é útil entender intuitivamente a formação de imagem por orifício. Imagine uma caixa escura completamente fechada, com apenas uma abertura do tamanho de um pequeno orifício em uma das paredes. Cada ponto da superfície de um objeto reflete luz em todas as direções, mas apenas o raio que passa exatamente pelo orifício entra na caixa. Como a luz se propaga em linha reta, a luz da parte superior do objeto passa pelo orifício e atinge a parte **inferior** da parede interna oposta, enquanto a luz da parte inferior atinge a parte **superior**. Uma imagem invertida de cima para baixo e da esquerda para a direita aparece então na parede oposta. Essa é a câmera mais primitiva: a câmara escura — a palavra "câmera" vem da palavra latina para "quarto".

O tamanho do orifício cria uma compensação inevitável: quanto menor o orifício, mais fino é o feixe de luz de cada ponto do objeto e mais nítida é a imagem, mas menos luz entra na caixa e a imagem fica mais escura; um orifício maior torna a imagem mais clara, mas a mancha de luz de cada ponto do objeto se espalha e a imagem fica desfocada. As câmeras reais resolvem essa compensação com uma lente convexa: a abertura maior capta mais luz para garantir o brilho, enquanto a lente focaliza novamente a luz em um ponto para garantir a nitidez. A "parede oposta" que recebe a imagem é substituída pelo sensor de imagem.

O modelo de câmera pinhole idealiza essa relação geométrica: todos os raios de luz convergem para um "centro óptico" de volume zero, passam por ele em linha reta e são projetados no plano de imagem. A seguir, usamos triângulos semelhantes para converter a posição de um ponto espacial no referencial da câmera em sua posição no plano de imagem; o desvio de uma lente real em relação a esse modelo ideal é explicado mais adiante na seção "Distorção da lente".

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Uxllb8S0joMT8cxfzCmcHLsinqf.png" alt="Pinhole model and extrinsics" /></div>

Sejam as coordenadas 3D de um ponto espacial $P$ no referencial do mundo:

$P_w = \begin{bmatrix} X_w \\ Y_w \\ Z_w \end{bmatrix}$

Primeiro, precisamos transformar o ponto do referencial do mundo para o referencial da câmera por meio dos **parâmetros extrínsecos da câmera**:

$P_c = R P_w + t$

Aqui, **$R$ representa a diferença de orientação entre os dois referenciais e $t$ representa a diferença entre suas origens**; juntos, são chamados de parâmetros extrínsecos. É importante sempre especificar "em relação a quê" os parâmetros extrínsecos são definidos. Na captura monocular, geralmente se estima a pose temporária da câmera em relação a cada tabuleiro de calibração; em um sistema estéreo ou multicâmera, o que realmente importa é a pose relativa fixa entre as câmeras.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OGRrbXTGvoZ03Px04vxc9tIXnDe.png" alt="Normalized imaging plane" /></div>

No referencial da câmera, o centro óptico da câmera está na origem:

$O_c = (0, 0, 0)$

Na convenção do referencial da câmera comumente usada no OpenCV, o eixo $X_c$ aponta para a direita da imagem, o eixo $Y_c$ aponta para baixo e o eixo $Z_c$ aponta para a frente ao longo do eixo óptico da câmera.

O raio emitido pelo ponto espacial $P_c=(X_c, Y_c, Z_c)$ passa pelo centro óptico da câmera e intersecta o plano de imagem. Usando a relação de semelhança entre triângulos, obtemos as coordenadas do ponto no plano de imagem normalizado:

$x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$

Aqui, $(x, y)$ são chamadas de **coordenadas de imagem normalizadas**. Elas ainda não são as coordenadas finais em pixels na imagem; descrevem a posição do ponto espacial em relação ao eixo óptico da câmera.

---

### Parâmetros intrínsecos da câmera e coordenadas em pixels

As coordenadas de imagem normalizadas ainda precisam ser convertidas nas coordenadas finais em pixels por meio dos parâmetros intrínsecos da câmera.

A matriz intrínseca da câmera geralmente é escrita como:

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

onde:

- $f_x$: a distância focal efetiva na direção horizontal, em pixels;
- $f_y$: a distância focal efetiva na direção vertical, em pixels;
- $(c_x, c_y)$: as coordenadas em pixels do ponto principal da câmera;
- $K$: a matriz intrínseca da câmera.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Zh6UbJquxo3EzExc4GscxxTXn4d.png" alt="Intrinsic matrix" /></div>

No modelo ideal de câmera estenopeica, as coordenadas normalizadas e as coordenadas em pixels satisfazem:

$u = f_x x + c_x$

$v = f_y y + c_y$

Portanto:

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = K \begin{bmatrix} x \\ y \\ 1 \end{bmatrix}$

Combinando com $x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$,

obtemos a fórmula usual de projeção da câmera estenopeica:

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = \frac{1}{Z_c} \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} X_c \\ Y_c \\ Z_c \end{bmatrix}$

A distância focal física $f$ impressa na lente é expressa em mm, enquanto os valores calibrados $(f_x, f_y)$ são expressos em pixels; não são a mesma grandeza física.

Se o tamanho de cada pixel do sensor nas duas direções for $s_x$ e $s_y$, respectivamente, eles poderão ser expressos aproximadamente como:

$f_x = \frac{f}{s_x}, \qquad f_y = \frac{f}{s_y}$

Portanto, na prática, geralmente usamos $f_x$ e $f_y$ diretamente, em vez da distância focal $f$ da lente em milímetros.

---

### Distorção da lente

O modelo ideal de câmera estenopeica pressupõe que a luz passe por um orifício ideal para realizar a projeção, mas uma lente real é composta por vários elementos ópticos, de modo que imagens reais geralmente apresentam alguma distorção geométrica. As distorções comuns da lente incluem principalmente a **distorção radial** e a **distorção tangencial**. O modelo de distorção atua sobre as coordenadas de imagem normalizadas $(x, y)$, não sobre as coordenadas finais em pixels $(u, v)$.

Definição: sejam $(x, y)$ as coordenadas de imagem normalizadas e seja $r$ a distância radial desse ponto ao centro da imagem (ponto principal), satisfazendo:

$r^2 = x^2 + y^2$

No modelo de distorção Brown–Conrady, comumente usado, a distorção radial corrige as coordenadas normalizadas para:

$x_r = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

$y_r = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

onde $(k_1, k_2, k_3)$ são os coeficientes de distorção radial.

A distorção radial geralmente aparece de duas formas:

- **Distorção em barril**: as bordas da imagem se curvam para fora;
- **Distorção em almofada**: as bordas da imagem se curvam para dentro.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/PG2ibERDtot1aBx2JPIcclBEnif.png" alt="Radial distortion" /></div>

Além da distorção radial, quando o eixo óptico da lente não pode ser perfeitamente alinhado com o plano do sensor de imagem, também surge a distorção tangencial, expressa como:

$x_t = 2p_1 xy + p_2(r^2 + 2x^2)$

$y_t = p_1(r^2 + 2y^2) + 2p_2 xy$

onde $(p_1, p_2)$ são os coeficientes de distorção tangencial.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/WcB3bPgN3oEttJxpKj8cdb8ZnRf.png" alt="Tangential distortion" /></div>

Considerando as distorções radial e tangencial em conjunto, obtemos as coordenadas normalizadas distorcidas:

$x_d = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + 2p_1 xy + p_2(r^2 + 2x^2)$

$y_d = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + p_1(r^2 + 2y^2) + 2p_2 xy$

Em seguida, as coordenadas normalizadas distorcidas são convertidas em coordenadas em pixels por meio dos parâmetros intrínsecos da câmera:

$u = f_x x_d + c_x$

$v = f_y y_d + c_y$

Portanto, o processo completo de formação de imagem de uma câmera real pode ser resumido como:

**Coordenadas do mundo → Coordenadas da câmera → Coordenadas de imagem normalizadas → Distorção da lente → Coordenadas em pixels**

ou seja:

$P_w \xrightarrow{R,t} P_c \xrightarrow{\div Z_c} (x,y) \xrightarrow{\text{Distorção}} (x_d,y_d) \xrightarrow{K} (u,v)$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/GdNgbONSfoNdZYxxPyfcgvdCnHg.png" alt="Imaging pipeline" /></div>

---

### O que a calibração da câmera realmente determina

Agora podemos entender a "calibração" como uma medição inversa: as posições dos cantos no tabuleiro de calibração são conhecidas, o software encontra esses cantos na imagem e, em seguida, ajusta os parâmetros do modelo para que as "posições em pixels previstas pelo modelo" correspondam o mais próximo possível às "posições realmente detectadas". O resultado não é um conjunto de números misteriosos, mas um manual que descreve como a câmera forma imagens, como corrigi-las e como alinhá-la a outros referenciais de coordenadas.

Os parâmetros a serem determinados geralmente se dividem em três categorias:

#### Parâmetros intrínsecos da câmera

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

Descrevem as características próprias de formação de imagem da câmera, incluindo a distância focal e a posição do ponto principal.

#### Parâmetros de distorção

Uma forma comum é:

$D = (k_1, k_2, p_1, p_2, k_3, \ldots)$

Usados para descrever a distorção geométrica de uma lente real em relação ao modelo ideal de câmera estenopeica.

#### Parâmetros extrínsecos da câmera

$R, \quad t$

Descrevem a relação de posição e orientação entre o referencial da câmera e o referencial do mundo, do tabuleiro de calibração ou do veículo.

Portanto, o resultado da calibração pode ser entendido simplesmente como:

$\{K, D, R, t\}$

**Resumo para memorizar:** os parâmetros intrínsecos $K$ e a distorção $D$ descrevem "como esta câmera enxerga"; os parâmetros extrínsecos $(R,t)$ descrevem "onde ela está e para onde aponta em relação a algum referencial". Para uma câmera monocular, a referência geralmente é o tabuleiro de calibração; para um sistema estéreo, a referência é a outra câmera; para sistemas de veículos ou robôs, a referência geralmente é a carroceria do veículo ou a base do braço robótico.

Para aplicações de AVM, BEV e composição de imagens de várias câmeras, obter apenas os parâmetros intrínsecos das câmeras não é suficiente. Além de corrigir com precisão a distorção da lente de cada câmera, também é necessário obter os parâmetros extrínsecos de cada câmera em relação ao referencial do veículo ou a um referencial de mundo unificado, para que o que as diferentes câmeras observam possa ser mapeado corretamente no mesmo plano de visão aérea.

> **Nota complementar:** Para lentes de perspectiva comuns, pode-se usar o modelo de câmera estenopeica acima com o modelo de distorção Brown–Conrady. Para lentes ultragrande-angulares ou olho de peixe com campo de visão muito amplo, o modelo estenopeico comum pode não descrever com precisão suas características de projeção; nesse caso, geralmente são necessários modelos específicos de câmera olho de peixe, como OpenCV Fisheye ou Kannala–Brandt, em vez de simplesmente adicionar parâmetros de distorção radial de ordem superior.

### Fundamentos da calibração mão-olho (base para M9)

A calibração mão-olho determina a transformação entre o referencial da câmera e o referencial do efetuador final (ou da base) do braço robótico; ela é um pré-requisito para o servocontrole visual e o planejamento de preensão. Dependendo de onde a câmera é montada, existem duas configurações típicas:

| Aspecto          | Olho na mão                                                                | Olho externo à mão                                                                            |
| ---------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Montagem         | Câmera fixada ao efetuador final do braço e que se move com ele             | Câmera fixada fora do espaço de trabalho e que não se move com o braço                        |
| Objetivo da calibração | Determinar a transformação da câmera para o flange final $T_{cam \to tool}$ | Determinar a transformação da câmera para a base do braço $T_{cam \to base}$              |
| Campo de visão   | Move-se com o braço, pode observar o alvo de perto, mas há risco de desfoque por movimento | Visão fixa, pode observar o braço e o alvo durante todo o processo, mas a resolução é limitada pela distância de trabalho |
| Equação típica   | $AX = XB$                                                                  | $AX = ZB$                                                                                     |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/EXzwbTRkMoVNR3xl8ubcoQKDndf.png" alt="Two hand–eye configurations" /></div>

Este curso não aborda a resolução propriamente dita da calibração mão-olho; exige apenas a compreensão da diferença entre as duas configurações e seus cenários de aplicação. As expressões $AX=XB$ e $AX=ZB$ na tabela são apenas notações comuns; diferentes referências usam convenções distintas para as direções dos referenciais e os nomes das transformações, portanto elas não podem ser aplicadas diretamente sem as definições dos referenciais. O módulo M9 de visão para braços robóticos definirá completamente os referenciais antes de explicar a solução e a prática.

### Calibração estéreo e retificação epipolar

A calibração estéreo parte da calibração monocular e determina adicionalmente a relação extrínseca $(R, t)$ entre as câmeras esquerda e direita — isto é, a rotação $R$ e a translação $t$ do referencial da câmera esquerda para o da câmera direita. Com esses parâmetros extrínsecos, é possível realizar a **retificação epipolar** das imagens esquerda e direita.

Primeiro, entenda a **geometria epipolar**: para qualquer ponto espacial $P$ projetado em $p_L$ na imagem esquerda, seu ponto correspondente $p_R$ na imagem direita deve estar sobre uma linha determinada — essa linha é a **linha epipolar**. Antes da retificação, as linhas epipolares geralmente são inclinadas, de modo que a correspondência estéreo precisa buscar pontos correspondentes em uma região 2D, o que tem alto custo computacional e é propenso a erros.

A **retificação estéreo** usa $(R, t)$ da calibração estéreo para aplicar uma rotação virtual a cada uma das imagens esquerda e direita, tornando os planos de imagem das duas câmeras coplanares e alinhados por linha. Após a retificação, todas as linhas epipolares tornam-se horizontais, e as projeções do mesmo ponto espacial nas imagens esquerda e direita ficam exatamente na mesma linha horizontal — assim, a correspondência estéreo é reduzida de uma busca 2D para uma busca 1D na direção horizontal, melhorando significativamente a eficiência e a precisão.

As etapas principais da retificação:

1. Calibrar separadamente os parâmetros intrínsecos e os coeficientes de distorção das câmeras esquerda e direita (calibração monocular).
2. Com base em pares de imagens do tabuleiro de calibração capturados de forma sincronizada, determinar a rotação $R$ e a translação $t$ entre as câmeras esquerda e direita (a etapa central da calibração estéreo).
3. Usar $(R, t)$ para construir as matrizes de rotação virtual $R_1, R_2$ para as câmeras esquerda e direita, tornando os dois planos de imagem coplanares e alinhados por linha.
4. Gerar as tabelas de mapeamento para retificação e remapear as imagens originais esquerda e direita para obter o par de imagens retificadas.

Após a retificação, as projeções do mesmo ponto espacial nas imagens esquerda e direita ficam exatamente na mesma linha horizontal, portanto a correspondência estéreo precisa apenas de uma busca 1D na direção horizontal.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/O2pFbJn65ouMDwxJyn6cTuUQnwg.png" alt="Epipolar rectification" /></div>

## Calibração na prática: das imagens aos parâmetros utilizáveis

### Antes de começar: confirme estes 4 itens

| Verificação                  | Por que é importante                                                                          | Critério de aprovação                                                        |
| ---------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Imagens estáveis          | Desfoque e quadros perdidos tornam as posições dos cantos pouco confiáveis                                | O tópico de imagem continua publicando; as bordas do tabuleiro estão nítidas              |
| Estado fixo da lente       | O foco automático altera a distância focal efetiva; a exposição automática pode afetar a detecção de cantos | Trave o foco; mantenha a exposição e o balanço de branco fixos tanto quanto possível        |
| Tamanho preciso do tabuleiro    | Um tamanho de quadrado incorreto compromete toda a escala de distância                                   | Meça a borda de um quadrado e converta para metros                         |
| Sincronização estéreo | Ambas as câmeras devem ver o mesmo tabuleiro no mesmo instante                                 | Prefira a sincronização por hardware; caso contrário, registre e controle a tolerância de tempo |

> **Observação:** Esta seção realiza a calibração da câmera com ROS2. Se o ROS2 ainda não estiver instalado, consulte primeiro [1.4 Middleware de software para robôs: guia rápido do ROS2 Humble](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md).

### Configuração do ambiente e captura de dados

**Etapa 1: Instale o pacote de calibração de câmera do ROS2**

```bash
sudo apt install ros-humble-camera-calibration
sudo apt install ros-${ROS_DISTRO}-v4l2-camera
```

**Etapa 2: Inicie o nó da câmera**

*Terminal 1*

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

**Confirme primeiro a versão do driver:** os parâmetros acima se aplicam ao uso comum de `v4l2_camera`; diferentes drivers GMSL / USB / MIPI podem usar nomes de parâmetros diferentes. Após a inicialização, execute `ros2 param list /gmsl/cam0` para confirmar que os parâmetros de dispositivo, resolução, codificação e `camera_info_url` existem e estão realmente em vigor antes de prosseguir com a calibração.

Abra outro terminal para verificar se os dados do nó da câmera estão normais:

*Terminal 2*

```bash
#查看相机话题是否存在
ros2 topic list -t
#查看画面数据是否正常
ros2 topic hz /gmsl/cam0/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/CjIybHUa9our1nxs7ZFcCTJjn5g.png" alt="Topic list" /></div>

O resultado acima indica que o nó da câmera consegue transmitir normalmente.

**Etapa 3: Prepare o tabuleiro de calibração e inicie a ferramenta de calibração**

Este exemplo usa o [tabuleiro de xadrez 9×7](https://www.mrpt.org/downloads/camera-calibration-checker-board_9x7.pdf): ele tem 9×7 quadrados, portanto seus cantos internos detectáveis são 8×6. Meça a borda de um quadrado com uma régua; se ela medir 20 mm, informe o tamanho do quadrado no comando como `0.020` (unidade: metros). Ao imprimir, desative opções de dimensionamento como "fit to page".

*Inicie a calibração monocular*

```bash
ros2 run camera_calibration cameracalibrator \
  --no-service-check \
  --size 8x6 --square 0.020 \
  --ros-args -r image:=/gmsl/cam0/image_raw
```

> Parâmetros e salvamento:
>
> - `--size 8x6` é o número de cantos internos: 9×7 quadrados correspondem a 8×6 cantos internos.
> - `--square 0.020` é o comprimento da borda de um único quadrado em metros; ele deve corresponder ao valor medido.
> - `--no-service-check` permite que drivers sem um serviço `SetCameraInfo` iniciem a ferramenta de calibração. Após o cálculo, clique em **SAVE** para salvar o resultado; use **COMMIT** somente quando o driver realmente fornecer esse serviço.

**Etapa 4: Capture imagens de calibração**

Coloque o tabuleiro de calibração no campo de visão da câmera e varie sua posição e orientação para cobrir diferentes áreas da imagem (centro, quatro cantos e bordas) e diferentes profundidades. Dicas de captura:

- Para calibração monocular, capture **20–40** imagens válidas; para calibração estéreo, capture **30–50** pares sincronizados.
- O tabuleiro deve ocupar **1/3 a 2/3** do campo de visão — evite que fique pequeno demais (baixa precisão na detecção de cantos) ou grande demais (fora do campo de visão).

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/VJetbzVdfoyMkWxA3qhcZDyHnGe.jpg" alt="Calibration board size comparison" /></div>

- As poses devem incluir inclinação (rotação de 30°–45° em torno dos eixos X/Y) e rotação no plano (em torno do eixo óptico), evitando poses semelhantes em todas as imagens.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZJvkbcxIMoI2ucxjUfGcL3N3nnb.png" alt="Capture coverage strategy" /></div>

- Garanta que o tabuleiro permaneça nítido, sem desfoque de movimento durante toda a captura, com iluminação uniforme e sem reflexos intensos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/UOzBbirknoeGWyx3Zxcc6o3Dn7b.png" alt="Stereo calibration capture" /></div>

> **Dica de captura:** Use a janela de visualização ao vivo da ferramenta $camera\_calibration$ e capture somente quando as quatro barras de progresso (X/Y/tamanho/inclinação) estiverem na zona verde — isso ajuda a garantir a diversidade dos dados.

Após capturar dados suficientes, clique em **CALIBRATE** para calcular os parâmetros. Quando o cálculo terminar, verifique os parâmetros intrínsecos, os coeficientes de distorção e o erro de reprojeção exibidos no terminal e clique em **SAVE** para salvar o resultado; o arquivo padrão é `/tmp/calibrationdata.tar.gz`. **COMMIT** é apenas para drivers que fornecem o serviço `SetCameraInfo`; este tutorial salva um YAML e o carrega quando o driver é iniciado, portanto não é necessário que a operação COMMIT seja bem-sucedida.

**Converta os resultados para YAML:** extraia `/tmp/calibrationdata.tar.gz`; a saída monocular contém `ost.yaml` (ou seja, o formato YAML padrão de camera_info), e a saída estéreo contém `left.yaml` / `right.yaml`. Renomeie e copie os arquivos conforme necessário para o caminho de `camera_info_url` da Etapa 2 (por exemplo, `/home/seeed/.ros/camera_info/gmsl_cam0.yaml`) e reinicie o nó da câmera para que o driver carregue a nova calibração.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/rectification.png" alt="rectification.png" /></div>

### Calibração estéreo

A calibração estéreo exige a captura sincronizada de imagens das câmeras esquerda e direita. Ao usar $camera\_calibration$, o comando de inicialização deve especificar os tópicos esquerdo e direito:

```bash
ros2 run camera_calibration cameracalibrator \
  --size 8x6 \
  --square 0.020 \
  --no-service-check \
  --ros-args -r left:=/stereo/left/image_raw \
  -r right:=/stereo/right/image_raw
```

**Princípio de sincronização:** prefira a sincronização por hardware, por isso o comando padrão acima não define `--approximate`. Se o dispositivo só puder fazer sincronização por software, verifique primeiro a diferença entre os carimbos de data e hora das imagens esquerda e direita e comece com uma tolerância pequena (por exemplo, `--approximate=0.01`); não use 0,1 s como padrão, pois um tabuleiro de calibração em movimento pode mudar de pose em apenas 100 ms. Após a calibração, além dos parâmetros intrínsecos e da distorção de cada câmera, você também obtém $R$ e $T$ entre as câmeras, bem como $R_1/R_2$ e $P_1/P_2$ usados para retificação.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ByPmbVDHRobNHfx0OhYcQdmAnfH.png" alt="Before/after epipolar rectification" /></div>

Ao usar o Kalibr para calibração estéreo, basta listar os tópicos esquerdo e direito em `--topics` e especificar os dois modelos de câmera correspondentes em `--models`.

### Avaliação da precisão e erro de reprojeção

O erro de reprojeção é o primeiro indicador da confiabilidade de uma calibração. Pense nele como a distância em pixels entre "os cantos que o software desenha usando os parâmetros de calibração" e "os cantos realmente detectados na imagem": quanto menor a diferença, melhor o modelo explica esse conjunto de imagens. Mas ele não representa tudo por si só — combine-o com a nitidez da imagem, a cobertura dos cantos e o alinhamento epipolar estéreo na avaliação.

$e_{rms} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} \| \hat{p}_i - p_i \|^2}$

em que $\hat{p}_i$ é o ponto projetado, $p_i$ é o canto realmente detectado e $N$ é o número total de cantos.

| Erro de reprojeção (pixels) | Nível de precisão | Observações                                                                             |
| --------------------------- | -------------- | --------------------------------------------------------------------------------------- |
| < 0.5                       | Excelente      | Adequado para medição de alta precisão e reconstrução 3D                                |
| 0.5 – 1.0                   | Bom            | Adequado para a maioria das aplicações de SLAM e detecção                               |
| 1.0 – 2.0                   | Aceitável      | Utilizável em cenários menos exigentes; recomenda-se melhorar os dados de captura       |
| > 2.0                       | Inaceitável    | Recalibre; verifique a lente, o tabuleiro de calibração e a qualidade da captura        |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OAzGbzkpBoSutixCSFxcYUkLntc.png" alt="Reprojection error" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/RZLZbnjCioHYDSximPFc20vPnih.png" alt="Per-frame error" /></div>

Os valores da tabela são uma referência inicial para câmeras de perspectiva comuns, não um limite universal para todas as lentes e resoluções: para imagens ultragrande-angulares, olho de peixe ou de baixa resolução, avalie de acordo com o modelo específico. Independentemente do valor, sempre examine a distribuição do erro imagem por imagem; algumas imagens claramente acima da média geralmente indicam desfoque de movimento, detecção incorreta de cantos ou um tabuleiro empenado e devem ser removidas antes de recalcular.

### Exportação do YAML camera_info

Após a calibração, salve os parâmetros no formato YAML padrão para uso pelos módulos posteriores. Abaixo está o formato padrão de um arquivo YAML $camera\_info$ monocular:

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

| Campo                     | Como interpretá-lo                                                                             | Principais usos                      |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------ |
| `camera_matrix`           | Parâmetros intrínsecos K: escala e centro usados pela câmera para converter coordenadas normalizadas em pixels | Correção de distorção, PnP, SLAM, medição |
| `distortion_coefficients` | Distorção D: regra pela qual a lente desloca os pixels das bordas de suas posições ideais       | Correção de imagem                   |
| `rectification_matrix`    | Rotação de retificação R: transformação que alinha as linhas do par de imagens estéreo         | Correspondência estéreo               |
| `projection_matrix`       | Projeção retificada P; na câmera direita, também codifica informações da linha de base          | Cálculo de profundidade estéreo      |

No caso estéreo, salve um YAML para cada uma das câmeras esquerda e direita; o $projection\_matrix$ da câmera direita contém as informações da linha de base ($P[0][3] = -f_x \cdot b$, em que $b$ é o comprimento da linha de base).

Em um sistema ROS, recomenda-se carregar esse YAML pelo parâmetro $camera\_info\_url$ do driver da câmera (conforme a Etapa 2 deste curso): por exemplo, $v4l2\_camera$ especifica `-p camera_info_url:=file:///home/seeed/.ros/camera_info/gmsl_cam0.yaml`, e o driver publica o tópico $sensor\_msgs/CameraInfo$ de acordo com essa calibração, para que nós como os de correção de imagem e SLAM possam assiná-lo.

### Avançado: calibração de quatro câmeras olho de peixe (Web) e entrega dos artefatos à seção 2.4

**Problema que esta seção resolve:** o percurso principal já usou o ROS para calibrar `K/D` e `(R,t)` da câmera de orifício. O percurso avançado calibra as quatro câmeras olho de peixe de 198° em arquivos que a seção 2.4 pode usar diretamente: JSON para AVM e YAML `equidistant` para o driver ROS. A composição em tempo real, `valid_mask` e a validação métrica e da visão ao redor ficam na seção 2.4 — `avm_ros2` não é iniciado aqui.

> **Ponto de partida didático:** abra `http://<jetson-ip>:8090` em um navegador e siga as páginas existentes: `/intrinsics` → `/extrinsics` (`/seam` é opcional; `/bev` na Web é apenas uma prévia). Use um tabuleiro de xadrez com **8×6 cantos internos, 25 mm**, diferente do tabuleiro do exemplo ROS do percurso principal — não os misture. O YAML `plumb_bob` do percurso principal não é usado na seção 2.4.

#### Leia primeiro: o que são os parâmetros extrínsecos avançados

Defina o centro da carroceria do veículo como `base_link`. Para cada câmera, o programa usa o tabuleiro de xadrez no chão para calcular `T_base_camera` (a pose da câmera em relação à carroceria) e a homografia planar `H` que mapeia "este conjunto de coordenadas corrigidas de distorção com `K/D/balance` → o chão". `T_base_camera` é para TF; `H` é o que a IPM posterior realmente usa. A BEV aqui é uma projeção no **plano do chão**, não uma reconstrução 3D em altura arbitrária.

O referencial do plano do chão segue a convenção interna do pacote fornecido: `+X` para a direita, `+Y` para a frente, `+Z` para cima — diferente da ROS REP-103 (`+X` para a frente, `+Y` para a esquerda). Ao consultar outros materiais ROS ou integrar módulos, troque os eixos primeiro; não copie os números diretamente.

#### Por que a página de parâmetros intrínsecos deve ser usada desta forma

Nas bordas do quadro de uma câmera olho de peixe de 198°, "adicionar mais algumas ordens ao `k` de `plumb_bob`" já não consegue compensar a distorção. A hipótese do modelo de orifício diz que, após passar pelo centro óptico, a luz ainda pode ser descrita por uma perspectiva planar; quando o campo de visão é grande demais, os resíduos nas bordas são amplificados por `H` e pela IPM posteriores, portanto use o modelo Kannala–Brandt / `equidistant` de 4 parâmetros, por meio de `cv2.fisheye.calibrate`.

**Diversidade, não acúmulo de quadros.** A calibração é um problema inverso: quando as poses são muito semelhantes, `K/D` ficam subdeterminados. A página segue a cobertura de X/Y/tamanho/inclinação do `camera_calibration` do ROS, em vez de "apenas tirar mais fotos". São necessárias pelo menos 15 imagens; recomenda-se usar Calibrate somente quando os quatro eixos estiverem totalmente cobertos ou a contagem chegar a cerca de 40. Se você clicar para calcular com amostras insuficientes, as bordas podem parecer corrigidas, mas as junções extrínsecas apresentarão desvios.

**Calcule antes de salvar.** O cálculo produz apenas um candidato. Primeiro verifique a prévia da correção de distorção e o relatório de qualidade: uma falha bloqueia o salvamento, um aviso exige confirmação e, em seguida, os dados são gravados em disco. Se erros nas bordas da imagem olho de peixe forem gravados nos parâmetros intrínsecos oficiais, toda a `H` usada posteriormente estará incorreta.

**`balance` ajusta a escala de `K_new` corrigida de distorção, não da lente.** `0` recorta a região inválida, `1` mantém todo o campo de visão e o padrão em torno de `0.8` tende a preservar mais da imagem. A prévia dos parâmetros intrínsecos e os parâmetros extrínsecos/BEV devem usar a mesma configuração, caso contrário `H` não corresponderá.

**Artefatos gravados em dois formatos:** YAML para o driver ROS, JSON para AVM. Novos parâmetros intrínsecos marcam os parâmetros extrínsecos antigos como desatualizados, pois `H` é medida sobre "este conjunto de coordenadas corrigidas de distorção com `K/D/balance`". Não use o YAML `plumb_bob` do percurso principal neste percurso.

#### Etapa 1: iniciar a estação de calibração

A estação de calibração acessa diretamente o dispositivo V4L2 e não pode ser usada simultaneamente com o driver de câmera ROS. Primeiro, interrompa qualquer `camera_driver` / `avm_ros2` e, em seguida, inicie no Jetson:

```bash
python3 tools/calib_web.py
```

Abra `http://<jetson-ip>:8090` em um navegador em um computador externo. Não use o hub de GPU `fisheye-avm-calib` em `:8787` — esse não é um comando deste curso.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Lc1sbKOiVonIhtxGzoMcOzglnFg.png" alt="Four-fisheye interface" /></div>

#### Etapa 2: Acesse /intrinsics primeiro

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/KoFMbMvwgokPQ7xyQpEctsgRnQf.png" alt="Intrinsics calibration page" /></div>

1. Capture imagens de cada câmera separadamente: o tabuleiro de xadrez deve ocupar diferentes posições, distâncias e inclinações no quadro; observe X/Y/Size/Skew e não capture várias imagens da mesma pose apenas para aumentar a contagem.
2. Calibre somente quando houver amostras suficientes. Primeiro, verifique a prévia da correção de distorção: as linhas retas devem ficar retas e as bordas não devem apresentar ondulações.
3. Um relatório de qualidade com resultado de falha não pode ser salvo; em caso de aviso, leia o motivo antes de confirmar. Após salvar, o JSON dessa direção e um YAML com `distortion_model: equidistant` devem aparecer.

#### Por que a página de parâmetros extrínsecos deve ser usada dessa forma

**Meça `H` diretamente, sem derivá-la de `K[r1 r2 t]`.** Quando o solo é aproximadamente plano, `H` reúne em uma única matriz "como esta câmera vê este solo", evitando resíduos do modelo. A equação principal:

$s\begin{bmatrix}u\\v\\1\end{bmatrix}=H\begin{bmatrix}X\\Y\\1\end{bmatrix}$

**Posicionamento com trena:** os pontos no mundo são medidos, e os pontos em pixels são detectados. Se a distância da borda próxima estiver errada, a escala de toda a BEV também será alterada.

**Média de capturas em sequência:** os cantos de um único quadro apresentam oscilações e detecções falsas. Após a estabilização, capture cerca de 8 quadros em sequência, alinhe a ordem, descarte valores discrepantes, calcule a média dos cantos e execute `findHomography`.

**Ambiguidade de 180°:** um tabuleiro de xadrez girado em 180° parece quase igual. Primeiro, use as bordas longa e curta para descartar a solução falsa de 90°; depois, use a regra de perspectiva de que "a borda próxima parece maior" para resolver a ambiguidade de 180°. Se a solução ficar invertida, a imagem dessa direção aparecerá no lado oposto do veículo.

**A página web `/bev` é apenas uma prévia.** A composição em tempo real no ROS, a máscara e a validação métrica e da visão ao redor ficam para a seção 2.4. `/seam` é opcional: o corte de grafo traça a linha de junção pelo caminho de menor diferença, em vez de calcular a média de uma grande região de sobreposição.

#### Etapa 3: Acesse /extrinsics em seguida

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZpkCbeTqNowTyvxtqd1clvQvnog.png" alt="Extrinsics calibration page" /></div>

1. Prepare apenas uma direção por vez. Coloque o tabuleiro de xadrez plano no chão e, seguindo `near_m` / `lateral_m` da página, meça até o centro do veículo com uma trena; a borda próxima fica, por padrão, a cerca de 0,35 m, com a borda longa na lateral.
2. Após a estabilização dos cantos, capture imagens em sequência para fixar a `H` dessa direção. As quatro direções devem ser fixadas e salvas para que a calibração extrínseca seja considerada concluída.
3. Se a imagem de uma direção aparecer no lado oposto, verifique primeiro a ordenação dos cantos em 180° — não volte imediatamente para alterar os parâmetros intrínsecos.
4. Opcionalmente, acesse `/seam` para visualizar a linha de junção entre duas direções adjacentes; a página web `/bev` apenas confirma que as imagens "se encaixam aproximadamente" e não constitui a validação da seção 2.4.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Ry6mbg0uDoTOYPx2UyUcCKtSnyv.png" alt="Seam diagnosis page" /></div>

#### Etapa 4: Verifique apenas os arquivos gerados, não inicie avm_ros2

A conclusão da etapa avançada é verificada no disco, não no RViz. Você deve ter todos os itens a seguir:

- `calib_results/{front,back,left,right}.json`
- `calib_results/extrinsics.json`
- `camera_info/{front,back,left,right}.yaml` (`distortion_model: equidistant`)

O diretório padrão de resultados é `/home/seeed/workspace/ros2_bev/calib_results/`. Novos parâmetros intrínsecos fazem com que os parâmetros extrínsecos antigos sejam marcados como desatualizados: nesse caso, refaça apenas a calibração extrínseca — não é necessário executar novamente a calibração ROS do fluxo principal. O início da seção 2.4 usa esses arquivos diretamente; nenhuma recalibração é feita lá.

#### Lista de verificação e orientações para depuração

| Verificação               | Critério de aprovação                                                                          | Em caso de falha, verifique primeiro                                          |
| ------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Modelo intrínseco    | Os YAML das quatro direções usam `equidistant`, não `plumb_bob` do fluxo principal                  | Se um arquivo de calibração monocular ROS foi fornecido por engano ao AVM |
| Diversidade           | Pelo menos 15 imagens por direção com cobertura de X/Y/Size/Skew, sem acumular a mesma pose | Desvios na correção de distorção das bordas e junções extrínsecas instáveis                 |
| Arquivos extrínsecos | Quatro arquivos JSON + `extrinsics.json`, sem marcação de desatualizados                                     | near_m, tabuleiro de xadrez 8×6/25 mm, ordenação dos cantos em 180°                   |
| Prévia web         | `/bev` mostra as quatro direções aproximadamente ao redor do veículo                             | Apenas uma prévia; a validação métrica formal está na seção 2.4                 |

**Lembrete sobre o escopo:** esta seção não controla o chassi nem trata a BEV web como um mapa LiDAR. Ela apenas fornece os arquivos de calibração necessários para a seção 2.4.

#### Execute o código

> **Observação**: substitua `<Jetson IP>` pelo IP real do seu Jetson. Descubra-o executando `hostname -I` no Jetson; não reutilize um endereço fixo.

O código desta seção está em `code/2.3_camera_calibration/` deste repositório. `run_calib_web.sh` e `calib_web.py` usam por padrão os seguintes caminhos no Jetson; implante-os com esta estrutura:

| Arquivo do repositório                             | Destino no Jetson              |
| ------------------------------------- | ------------------------------- |
| `j501_avm_calib/`                     | `~/ros2_ws/src/j501_avm_calib`  |
| `calib_web.py`, `camera_probe_gui.py` | `~/workspace/ros2_bev/tools/`   |
| `run_calib_web.sh`                    | `~/workspace/ros2_bev/scripts/` |

**clonar / obter o código** (envie a cópia local deste repositório para o Jetson)

```bash
scp -r code/2.3_camera_calibration/j501_avm_calib \
      seeed@<Jetson IP>:~/ros2_ws/src/
scp code/2.3_camera_calibration/calib_web.py \
    code/2.3_camera_calibration/camera_probe_gui.py \
    seeed@<Jetson IP>:~/workspace/ros2_bev/tools/
scp code/2.3_camera_calibration/run_calib_web.sh \
    seeed@<Jetson IP>:~/workspace/ros2_bev/scripts/
```

`j501_avm_calib` é o pacote de algoritmos importado por `calib_web.py` (`config`, `fisheye_math`, `homography`, `detect_board` etc.). As dependências Python são `numpy` / `opencv-python` (cv2) / `PyYAML`, usando o python3 do sistema — não é necessário um ambiente virtual.

**configurar (compilar)**

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
colcon build --packages-select j501_avm_calib --symlink-install
source install/setup.bash
```

**executar (iniciar a estação de calibração)**

```bash
# 先确认 camera_driver / avm_ros2 已停（共享 V4L2 设备，否则 device busy）
pkill -x camera_driver || true
cd ~/workspace/ros2_bev
bash scripts/run_calib_web.sh        # 等价 python3 tools/calib_web.py --port 8090
```

Abra `http://<Jetson IP>:8090` em um navegador externo e siga `/intrinsics` → `/extrinsics` (`/seam` é opcional; `/bev` é apenas uma prévia).

**Localização dos arquivos gerados**

- JSON dos parâmetros intrínsecos + parâmetros extrínsecos: `~/workspace/ros2_bev/calib_results/{front,back,left,right}.json`, `~/workspace/ros2_bev/calib_results/extrinsics.json`
- YAML de camera_info: `~/ros2_ws/src/j501_avm_calib/config/camera_info/{front,back,left,right}.yaml` (`distortion_model: equidistant`), espelhado em `~/ros2_ws/install/j501_avm_calib/share/j501_avm_calib/config/camera_info/`

## Entregáveis e critérios de aceitação

Não encerre apenas porque "a ferramenta indica sucesso". Após a calibração, verifique nesta ordem: se o arquivo de parâmetros pode ser carregado pelo driver, se as linhas retas ficam mais retas após a correção de distorção, se o erro de reprojeção monocular é razoável e se as correspondências estéreo estão na mesma linha horizontal. Somente quando os quatro critérios forem atendidos a calibração poderá ser usada com confiabilidade pelos sistemas posteriores.

### Lista de entregáveis

1. **Arquivos YAML de parâmetros de calibração**: 1 para monocular, 2 para estéreo (left.yaml / right.yaml), no formato padrão acima.
2. **Relatório de precisão da calibração**: incluindo erro de reprojeção (RMS geral + distribuição por quadro), matriz intrínseca, coeficientes de distorção, parâmetros extrínsecos estéreo (se houver), quantidade de imagens capturadas e quantidade de quadros válidos.
3. **Dados brutos** (opcional, mas recomendado): o conjunto de imagens de calibração ou o bag ROS, para reprodução e otimização posteriores.
4. **Avançado (opcional, mas obrigatório antes de iniciar a seção 2.4)**: `calib_results/{front,back,left,right}.json`, `extrinsics.json` e 4 arquivos `camera_info/<dir>.yaml` (`distortion_model: equidistant`). Você pode ser aprovado sem iniciar `avm_ros2` neste momento. O YAML `plumb_bob` do fluxo principal não está nesta lista.

### Critérios de aceitação

- Para lentes de perspectiva comuns, um RMS de reprojeção ≤ 1,0 pixel pode servir como referência inicial; para tarefas com lentes ultragrande-angulares, olho de peixe e medições de alta precisão, avalie o modelo da lente, a resolução, a distribuição de erros e a aplicação real, em vez de usar um único limite.
- Os arquivos YAML têm todos os campos preenchidos e podem ser carregados normalmente por $image\_proc$ ou pelo driver da câmera ($camera\_info\_url$).
- Após a retificação estéreo, as linhas epipolares estão alinhadas horizontalmente, e a diferença entre as coordenadas de linha dos pontos correspondentes nas imagens esquerda/direita é ≤ 1 pixel.
- O relatório de precisão contém dados completos, sem quadros anômalos na distribuição de erros.
- Avançado: conseguir explicar verbalmente por que as quatro câmeras olho de peixe não são calibradas com `plumb_bob`, por que a diversidade é importante em vez de acumular quadros, por que novos parâmetros intrínsecos exigem refazer a calibração extrínseca e por que o tabuleiro de xadrez apresenta uma ambiguidade de 180°; os arquivos no disco estão completos e o YAML usa `equidistant`.

## Perguntas frequentes e solução de problemas

### A detecção de cantos falha ou é instável

- **Causa**: tabuleiro muito pequeno, imagem desfocada, iluminação insuficiente ou excessiva, ou contraste insuficiente no tabuleiro de xadrez.
- **Solução**: aumente a área do campo de visão ocupada pelo tabuleiro, garanta que a imagem esteja nítida, ajuste a iluminação para evitar reflexos e use um tabuleiro de alto contraste.

### Erro de reprojeção muito alto

- **Causa**: poses de captura pouco variadas, quadros borrados por movimento, foco automático alterando a distância focal ou medição imprecisa do tamanho dos quadrados do tabuleiro.
- **Solução**: aumente a diversidade de poses, inspecione quadro a quadro e remova os quadros com erro elevado, bloqueie o foco e a exposição da câmera e meça novamente o tamanho dos quadrados com precisão.

### Linhas epipolares desalinhadas após a retificação estéreo

- **Causa**: grande erro de sincronização temporal entre as câmeras esquerda e direita, dados insuficientes de calibração estéreo ou vibração causada por uma montagem flexível entre as câmeras.
- **Solução**: use disparo sincronizado por hardware ou reduza a tolerância de `--approximate`, aumente o número de pares de imagens para calibração estéreo e garanta que as câmeras estejam montadas rigidamente.

### O Kalibr apresenta erros ou não converge

- **Causa**: tópicos de imagem descontínuos no arquivo bag, configuração do tabuleiro incompatível com o tabuleiro real ou resolução de imagem muito alta, causando memória insuficiente.
- **Solução**: verifique os tópicos do bag e a taxa de quadros, confira os parâmetros de `aprilgrid.yaml`, reduza a resolução da imagem ou use a opção `--dont-show-extract`.

### Avançado: a calibração de quatro câmeras olho de peixe falha ou os artefatos não correspondem à seção 2.4

- **Desvio nas bordas dos parâmetros intrínsecos / emendas instáveis nos parâmetros extrínsecos**: não se trata de adicionar mais ordens a `plumb_bob`. Confirme que você usou `equidistant` em `/intrinsics`, com cobertura de X/Y/tamanho/inclinação, em vez de acumular a mesma pose.
- **Parâmetros extrínsecos antigos ficam desatualizados após novos parâmetros intrínsecos**: `H` está vinculado a este `K/D/balance`. Refaz apenas `/extrinsics`; não volte para alterar o YAML ROS do fluxo principal.
- **Uma direção é invertida para o lado oposto do veículo**: primeiro verifique a ordenação dos cantos em 180° (a borda próxima deve parecer maior); não recalibre os parâmetros intrínsecos primeiro.
- **A seção 2.4 não consegue ler os arquivos**: confirme que o disco contém 4 arquivos JSON, `extrinsics.json` e 4 arquivos YAML `equidistant`; o `plumb_bob` do fluxo principal não pode ser usado como entrada para `avm_ros2`.

> **Próxima etapa:** após concluir a calibração desta lição, você pode prosseguir para M3 (SLAM visual) ou M4 (detecção de objetos), configurando o YAML $camera\_info$ nos algoritmos correspondentes. Para visão de braço robótico, continue para M9, calibração mão-olho e servocontrole visual.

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
