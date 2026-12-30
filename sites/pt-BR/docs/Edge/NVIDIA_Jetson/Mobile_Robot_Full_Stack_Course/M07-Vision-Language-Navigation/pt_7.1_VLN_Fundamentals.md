---
title: "Fundamentos de navegação visão-linguagem no Jetson"
description: "Curso full-stack de robótica móvel: 7.1 Introdução à Navegação por Visão e Linguagem"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_vln_fundamentals
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 7.1 Introdução à Navegação por Visão e Linguagem

[Inglês](/pt-br/jetson_mobile_robot_vln_fundamentals)

“Localize a geladeira no cômodo e pare ao lado dela.” Essa instrução não fornece ao robô coordenadas no mapa nem uma rota passo a passo. O robô precisa procurar o alvo nas imagens da câmera, escolher como se aproximar e decidir quando parar. Este capítulo usa essa tarefa para apresentar a navegação por visão e linguagem.

## Objetivos de Aprendizagem e Pré-requisitos

- Explicar os papéis da instrução, das imagens da câmera, das decisões de navegação e do feedback de movimento.
- Distinguir a imagem atual do histórico visual.
- Descrever como mapas, modelos treinados e controladores podem trabalhar juntos.
- Definir um objetivo, condições de operação e critérios mensuráveis de conclusão para uma aplicação.

Não é necessário instalar ROS 2, SLAM ou Nav2 para esta introdução. O capítulo 7.2 usa arrays, probabilidade e trigonometria básica; o capítulo 7.3 pressupõe conhecimentos básicos de Linux e Python.

## 7.1.1 O Que uma Instrução Exige?

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.1_VLN_Fundamentals/assets/images/01-find-refrigerator.jpg" alt="Finding a refrigerator and choosing an approach" /></div>

*Figura 7.1-1. Opções de rota e áreas de parada na busca por uma geladeira em um ambiente interno.*

Ao entrar em um cômodo desconhecido, uma pessoa pode procurar uma passagem em direção à cozinha, reconhecer uma geladeira entre outros eletrodomésticos, aproximar-se pelo espaço livre no chão e escolher um lugar para ficar. Isso combina conhecimento sobre a aparência dos objetos, observações do cômodo e uma avaliação de onde há espaço suficiente para se mover.

Usaremos a mesma instrução ao longo do capítulo:

```text
Locate the refrigerator in the room and stop beside it.
```

Ela contém quatro requisitos:

| Expressão | O que o sistema precisa entender | Efeito na navegação |
| --- | --- | --- |
| Localize | Determinar onde está o alvo; procurá-lo se não estiver visível | Girar ou mover-se para um novo ponto de vista |
| a geladeira | Reconhecer uma geladeira e identificar a instância desejada | Distingui-la de armários ou portas semelhantes |
| no cômodo | Interpretar a área de busca | Relacionar observações obtidas ao longo do caminho |
| pare ao lado dela | Escolher um local de parada acessível perto da geladeira e encerrar o movimento | Considerar tanto a proximidade quanto o espaço para o robô |

“Ao lado” não especifica uma distância exata nem um lado específico. Uma aplicação precisa de uma região de parada que reflita o espaço disponível e a intenção do usuário, seguida de uma avaliação para verificar se o robô a alcançou. “Pare no espaço livre em frente à geladeira sem bloquear sua porta” é mais específico. O vídeo mantém a formulação original, portanto sua interpretação também mantém essa ambiguidade.

**Pense a respeito:** Como você esclareceria a instrução se houvesse duas geladeiras no cômodo? Quais lugares ainda seriam adequados se um lado estivesse encostado em uma parede e o outro estivesse obstruído?

## 7.1.2 O Que É Navegação por Visão e Linguagem?

A **Navegação por Visão e Linguagem (VLN)** estuda como um agente combina uma instrução em linguagem natural com observações visuais obtidas ao longo de uma rota para escolher ações e concluir uma tarefa de deslocamento. O agente pode ser um robô físico ou um veículo simulado no MuJoCo. Ambos precisam observar, decidir como se mover e observar novamente após o movimento.

Uma descrição compacta de uma decisão é:

$$
a_t=\pi_\theta(I,O_{\leq t}).
$$

$I$ é a instrução; $O_{\leq t}$ é o conjunto de observações da câmera disponíveis até a decisão $t$; $\pi_\theta$ é o modelo de decisão treinado com parâmetros $\theta$; e $a_t$ é sua representação de ação. Dependendo do método, essa representação pode ser uma categoria como “vire à esquerda” ou um caminho local curto.

O LightNav expressa suas saídas como **tokens**, símbolos no vocabulário do modelo. Um token pode representar um fragmento de texto ou um código de apontamento ou ação definido especificamente. O modelo gera símbolos de apontamento e códigos de ação, e um decodificador transforma os códigos de ação em dez pontos de passagem locais. Um controlador usa o caminho e a pose atual do robô para calcular as velocidades linear e angular. O simulador então atualiza a posição e a orientação. O capítulo 7.2 explica a predição e a decodificação; o capítulo 7.3 mostra como executar o sistema integrado.

### VLN, VLM e VLA Descrevem Coisas Diferentes

| Termo | Significado | Papel aqui |
| --- | --- | --- |
| VLM: Modelo de Visão e Linguagem | Um modelo que processa imagens e texto em conjunto | Fornece uma base para reconhecer objetos e interpretar relações espaciais e instruções |
| VLA: Modelo de Visão, Linguagem e Ação | Um modelo que produz uma representação de ação condicionada pela visão e pela linguagem | O LightNav codifica ações de navegação como tokens que pode gerar |
| VLN: Navegação por Visão e Linguagem | Uma tarefa que usa linguagem e visão para orientar o movimento | O problema que o sistema completo aborda |

Na tarefa da geladeira, um VLM pode ajudar a concluir que “a geladeira está à direita”. Um VLA também produz uma representação de ação. Um sistema VLN precisa executar ações, obter novas imagens e decidir quando terminar. Cada um oferece oportunidades distintas para avaliar a compreensão, a geração de ações e a navegação.

### Três Tipos Comuns de Instrução de Navegação

| Tipo | Exemplo | O que o robô precisa fazer |
| --- | --- | --- |
| Seguir uma rota | “Passe pela porta, vire à esquerda e pare na segunda janela.” | Reconhecer pontos de referência, seguir a sequência e acompanhar o progresso na rota |
| Encontrar um objeto | “Encontre a geladeira e pare ao lado dela.” | Procurar, escolher uma aproximação e selecionar um local de parada |
| Seguir um alvo em movimento | “Siga a pessoa vestida de azul.” | Manter a identificação do alvo e ajustar-se conforme a pessoa se move |

Este capítulo se concentra em encontrar um objeto. Seguir uma rota enfatiza mais a correspondência entre etapas ordenadas e pontos de referência. Seguir uma pessoa também exige rastrear um alvo em movimento. Cada tarefa impõe exigências diferentes ao histórico de observações e às condições de conclusão.

## 7.1.3 Vinculando a Linguagem ao Ambiente

A navegação baseada em coordenadas pode aceitar uma pose de destino como $(5.5\,\mathrm{m},15.6\,\mathrm{m},0\,\mathrm{rad})$. Em um determinado mapa, esses números especificam uma posição e uma orientação. Localização, planejamento e controle trabalham juntos para alcançá-la.

“Encontre a geladeira”, por outro lado, descreve um objeto. O sistema precisa identificar qual objeto visível corresponde à descrição ou buscar outro ponto de vista se não conseguir vê-lo. **Vinculação** significa associar a linguagem a objetos, regiões ou locais no ambiente. Associar “geladeira” a um eletrodoméstico cinza em uma imagem é uma vinculação no nível da imagem. Identificar uma área acessível no chão ao lado dela aproxima o sistema de um objetivo de movimento utilizável.

### Como Mapas e Modelos Treinados Podem Trabalhar Juntos

Uma abordagem associa objetos a um mapa e traduz a linguagem em uma região de destino. O sistema pode localizar uma geladeira em um mapa semântico e acionar um planejador para se aproximar de uma área livre próxima. Modelos treinados podem ajudar a reconhecer objetos ou interpretar a instrução.

Outra abordagem prevê ações ou caminhos locais principalmente a partir de imagens e linguagem. O LightNav segue essa abordagem: usa pistas visuais atuais e anteriores para propor um caminho de referência e, em seguida, toma outra decisão com base em novas observações. Sua interface de entrada não exige um mapa anotado com as coordenadas da geladeira.

Essas abordagens podem ser combinadas. Um mapa representa informações do ambiente; um modelo treinado processa informações. Um sistema pode usar ambos. Aqui nos concentramos no LightNav orientado por imagens e na camada de execução que lida com coordenadas e colisões.

Nos experimentos, o MuJoCo fornece a pose real do robô para a transformação do caminho, a renderização da câmera e os registros. A geometria da cena permite a verificação de colisões. As coordenadas da geladeira usadas na avaliação não são passadas ao modelo como uma dica oculta. **O modelo propõe um caminho a partir de imagens e linguagem; a camada de integração conecta essa proposta ao movimento simulado.**

## 7.1.4 Usando Imagens Anteriores e Movendo-se para Ver Mais

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.1_VLN_Fundamentals/assets/images/03-observe-remember-act.jpg" alt="Changing viewpoints and visual history" /></div>

*Figura 7.1-2. Mudanças de posição e orientação revelam novas vistas, enquanto imagens anteriores fornecem pistas para decisões posteriores.*

### Algo Ausente da Vista Atual Pode Ter Aparecido Antes

Uma câmera captura apenas parte do espaço à sua frente. Ao entrar em um cômodo, o robô pode ver um sofá. Na entrada, pode descobrir uma geladeira atrás da porta. Após outra curva, a geladeira pode sair da imagem novamente. Portanto, a imagem atual não consegue descrever o cômodo inteiro nem tudo o que o robô já viu. Isso é **observabilidade parcial**: a saída atual dos sensores revela apenas parte do estado do ambiente.

**Histórico visual** são as imagens da câmera coletadas, em ordem, durante essa tarefa de navegação. “Um sofá no início”, “uma geladeira na entrada” e “uma parede após a curva” formam um histórico visual. Essas observações vêm da execução atual; as imagens usadas para treinar o modelo são uma fonte diferente de informação.

O sistema salva observações e seleciona algumas delas para acompanhar a imagem atual e a instrução. Se a geladeira sair temporariamente do campo de visão, uma imagem anterior que a contenha ainda pode ajudar na próxima decisão. Imagens consecutivas também fornecem pistas sobre como o ponto de vista mudou.

É preciso verificar nas saídas do modelo se ele usa essas pistas corretamente. Salvar imagens não produz automaticamente um inventário preciso de todas as regiões vasculhadas. O capítulo 7.2 explica como o LightNav seleciona o histórico e processa de maneira diferente as vistas recentes e as mais antigas.

A ordem importa. Uma imagem anterior pode ser útil; apresentá-la como uma observação recém-capturada ou embaralhar a sequência fornece indicações temporais incorretas. Imagens semelhantes capturadas enquanto o robô está parado são normais. Elas devem ser diferenciadas do envio do mesmo registro de captura duas vezes.

### Uma ação pode revelar o ambiente

Se um sofá bloquear a área atrás de uma porta, a imagem atual pode não revelar se há uma geladeira ali. Mover-se para um ponto de vista que exponha a abertura altera tanto a posição do robô quanto as informações em sua próxima imagem.

Uma curva pode, portanto, ser avaliada de duas maneiras:

1. Ela ajudou o robô a se aproximar do alvo?
2. Ela expôs uma área anteriormente encoberta?

A segunda pergunta exige a comparação de imagens reais antes e depois do movimento. Uma curva prevista, por si só, não é evidência de uma exploração útil.

### Ver um alvo e caber em uma abertura são questões distintas

Elevar uma câmera pode revelar a geladeira acima de um sofá. Passar por uma porta depende da largura do veículo, de sua orientação e dos obstáculos. A câmera virtual aqui está a cerca de 1 m de altura, e o corpo do DM-H65 tem aproximadamente 0,49 m de largura. As verificações de colisão também abrangem os espaços ocupados pelas rodas e pelos rodízios.

Ao adaptar um chassi, verifique separadamente se a imagem fornece pistas úteis sobre o alvo, se o robô inteiro cabe ao longo do caminho e se o controlador consegue segui-lo.

### O que exatamente é realimentado no ciclo?

Há dois fluxos de realimentação. O **modelo** recebe novas imagens da câmera após o movimento e as utiliza para sua próxima previsão. O **controlador** recebe continuamente a posição e a orientação atuais do robô para corrigir o erro de acompanhamento. Eles operam em frequências diferentes, mas ambos devem corresponder ao estado atual da simulação.

Por exemplo, o modelo propõe uma aproximação à porta. O controlador move o robô, a câmera renderiza uma visão mais próxima e a próxima previsão usa essa visão para ajustar a aproximação. As decisões afetam o movimento, o movimento altera as observações e as observações afetam a próxima decisão: esse é o ciclo fechado.

A inferência do LightNav pode levar segundos, enquanto o controlador é atualizado a cada poucas dezenas de milissegundos. O sistema pode continuar seguindo um caminho existente durante a inferência, enquanto esse caminho permanecer válido. Ele para quando o caminho chega ao fim, expira ou se torna inseguro. O capítulo 7.3 apresenta a demonstração em execução que usa essa organização assíncrona.

## 7.1.5 Onde a VLN pode ser útil?

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.1_VLN_Fundamentals/assets/images/02-vln-applications.jpg" alt="Applications of vision-language navigation" /></div>

*Figura 7.1-3. Aplicações em assistência domiciliar, entregas, busca, inspeção e mobilidade assistida.*

| Cenário | Exemplo de solicitação | Questões de implantação |
| --- | --- | --- |
| Assistência domiciliar | “Espere ao lado da geladeira na cozinha.” | Objetos ambíguos, oclusão por móveis, crianças, animais de estimação e privacidade |
| Entrega em hotel | “Vá até o balcão de atendimento ao lado do elevador.” | Layouts semelhantes, controle de acesso, interação com elevadores e pessoas |
| Busca em armazém | “Encontre a estante azul perto da área de carga.” | Correspondência de atributos, largura dos corredores e mudanças nos locais de estoque |
| Inspeção de instalações | “Vá até o quadro elétrico à direita e tire uma foto.” | Pose de chegada, ângulo da câmera, autorização e recuperação de falhas |
| Mobilidade assistida | “Leve-me até o espaço livre à direita da entrada.” | Conforto, parada confiável e retomada do controle |

A linguagem natural permite que os usuários expressem suas intenções sem memorizar IDs de mapas, coordenadas ou uma interface complexa. Ela também introduz ambiguidades, e o reconhecimento visual pode falhar. O projeto da aplicação deve estabelecer se a câmera consegue observar o objetivo, se a instrução pode ser convertida em condições mensuráveis, como as falhas são tratadas e como o usuário interrompe a tarefa.

Parta da necessidade e trabalhe de trás para frente. Entregas em locais fixos podem ser atendidas por uma lista de destinos e um planejador. Novas descrições frequentes de objetos tornam a compreensão da linguagem e o reconhecimento de categorias abertas mais valiosos. A VLN é útil quando reduz uma dificuldade concreta do usuário e consegue lidar com a incerteza resultante.

**Exercício de aplicação:** Escolha um dos cenários acima. Escreva uma solicitação comum, uma solicitação ambígua e uma que a câmera atual não consiga atender. Explique quais condições precisam ser esclarecidas.

## 7.1.6 Avaliando “Encontrou e parou ao lado”

Diferencie quatro resultados antes de avaliar uma execução:

| Resultado | Evidências a verificar |
| --- | --- |
| Previsão válida do modelo | Associação correta entre solicitação e resposta, tokens decodificáveis e valores finitos para o caminho |
| Operação em ciclo fechado | As previsões afetam o movimento, que produz novas observações e previsões posteriores |
| Aproximação do alvo | O movimento real reduz a distância até o alvo, medida de forma independente |
| Sucesso da tarefa | A relação com o objetivo previamente registrada e as condições de encerramento, parada estável e colisão são todas atendidas |

Um comando de parada do modelo solicita o encerramento da tarefa; um comando de parada do usuário a cancela. Um avaliador também deve inspecionar a posição de parada e o registro de movimento. Se a tarefa da geladeira não tiver uma região de avaliação registrada, relate a aproximação e a parada observadas sem usar as coordenadas de outro alvo para atribuir uma pontuação.

### Taxa de sucesso: SR

Para $N$ testes independentes, considere $S_i=1$ para sucesso e $S_i=0$ para falha:

$$
\mathrm{SR}=\frac{1}{N}\sum_{i=1}^{N}S_i.
$$

Seis sucessos em dez testes resultam em uma SR de 0,6. Defina os estados iniciais, objetivos, limites de recursos e regras de pontuação antes dos testes e, em seguida, relate todos os resultados. Um vídeo selecionado de uma execução bem-sucedida não permite estimar a taxa geral de sucesso.

### Sucesso ponderado pelo comprimento do caminho: SPL

Um robô bem-sucedido ainda pode fazer um longo desvio. A SPL combina sucesso e eficiência da rota:

$$
\mathrm{SPL}=\frac{1}{N}\sum_{i=1}^{N}S_i\frac{L_i}{\max(P_i,L_i)}.
$$

$L_i$ é o caminho viável mais curto do ponto inicial até uma região de objetivo válida, e $P_i$ é a distância efetivamente percorrida, nas mesmas unidades. Uma rota bem-sucedida de 3 m, com um caminho viável mais curto de 2 m, contribui com cerca de 0,667. Uma falha contribui com zero. A rota mais curta deve levar em conta móveis e passagens, em vez de usar uma linha reta que atravesse obstáculos.

Os testes de referência definem diferentes distâncias de chegada, regiões de alvo e condições de parada. Verifique essas condições antes de comparar SR ou SPL.

## Revisão e autoavaliação

A tarefa da geladeira conecta objetivos expressos em linguagem, imagens atuais, histórico visual, decisões do modelo e realimentação do movimento. O modelo propõe ações, o controlador acompanha uma referência usando a realimentação de pose e novas imagens orientam decisões posteriores. Previsão, operação em ciclo fechado, aproximação e conclusão da tarefa são avaliadas separadamente.

1. O que o histórico visual contém e como ele difere dos dados de treinamento e de um mapa?
2. Por que detectar a geladeira ainda deixa em aberto o problema de escolher um local de parada acessível?
3. Qual realimentação chega ao modelo e qual chega ao controlador?
4. Como imagens anteriores e posteriores a uma curva poderiam mostrar se ela reduziu a oclusão?
5. Qual é a contribuição para a SPL de uma rota bem-sucedida de 4 m se a rota viável mais curta tem 2 m?
6. Por que registrar separadamente a parada do modelo, a parada do usuário e o sucesso da tarefa?

**Entregáveis:** Decomponha a instrução sobre a geladeira, descreva uma possível sequência de observações e defina condições de operação e regras de avaliação para uma aplicação.

## Leitura complementar

- [Artigo sobre R2R](https://arxiv.org/abs/1711.07280): instruções de rota em linguagem natural e navegação.
- [Recomendações de avaliação do Habitat](https://arxiv.org/abs/1807.06757): medidas de sucesso e eficiência do caminho.
- [Implementação oficial do VLN-CE](https://github.com/jacobkrantz/VLN-CE): navegação em ambientes contínuos.
- [Artigo sobre LightNav-0](https://arxiv.org/html/2608.30935v2): o algoritmo usado neste módulo.

[Voltar para M7](/pt-br/jetson_mobile_robot_vision_language_navigation_overview) · [7.2 Entendendo o LightNav-0](/pt-br/jetson_mobile_robot_semantic_grounding_learned_vln)

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
