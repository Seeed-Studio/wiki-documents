---
description: "Uma análise aprofundada de NAT VLA, tokenização causal de ações, decodificação em fluxo, segmentação em tempo real e integração com LeRobot."
title: "NAT VLA: Movendo-se antes que o bloco completo de ações esteja pronto"
hide_title: true
keywords: ["Análise aprofundada de artigo", "NAT VLA", "Tokenização de ações", "Inferência em fluxo", "Segmentação em tempo real", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_nat_vla
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/pt-br/robotics/paper_reading_nat_vla/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: 'Pré-requisitos: etapas e tokens de ação', id: 'action-steps-and-tokens', level: 2 },
  { value: 'Resumo e guia de leitura', id: 'abstract-and-reading-guide', level: 2 },
  { value: 'Método principal: um tokenizador causal de ações', id: 'causal-action-tokenizer', level: 2 },
  { value: 'Como 32 etapas se tornam 14 tokens', id: 'token-timeline', level: 3 },
  { value: 'O que o tokenizador e o VLA aprendem', id: 'training', level: 2 },
  { value: 'Segmentação em tempo real: conectando blocos consecutivos', id: 'real-time-chunking', level: 2 },
  { value: 'Experimentos: sucesso, latência e transições entre blocos', id: 'experiments', level: 2 },
  { value: 'Transferência para configurações robóticas não vistas', id: 'held-out-embodiments', level: 3 },
  { value: 'NAT VLA e FAST+ VLA sob uma mesma configuração', id: 'nat-vla-and-fast-vla', level: 3 },
  { value: 'O que os 19 ms medem e o que o pareamento de fluxo acrescenta', id: 'latency-and-flow-matching', level: 3 },
  { value: 'Integração com LeRobot: LIBERO e configuração do robô', id: 'lerobot-integration', level: 2 },
  { value: 'Conclusões e limitações', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-nat_vla-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · ANÁLISE APROFUNDADA DE ARTIGO</span>
  <h1 id="paper-reading-nat_vla-title">NAT VLA: Movendo-se antes que o bloco completo de ações esteja pronto</h1>
  <p className="paper-reading-lead">NAT: Escalando tokenizadores neurais causais de ações para diferentes configurações robóticas</p>
  <ul className="paper-reading-badges" aria-label="Topics">
    <li><a href="#causal-action-tokenizer">Tokenização causal</a></li>
    <li><a href="#token-timeline">Decodificação em fluxo</a></li>
    <li><a href="#real-time-chunking">Segmentação em tempo real</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://arxiv.org/html/2611.28873v1" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">arXiv</span><span>Leia o artigo</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="Integration and key settings">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/nat_vla" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · Documentação do LeRobot NAT VLA ↗</a>

**Principais configurações do LeRobot**

- `--policy.type=nat_vla` inicializa a partir de `ahad-j/nat-vla-450m` por padrão.
- `--policy.setup` e `--policy.control_mode` descrevem a configuração do robô e a convenção de controle nos dados.
- O tokenizador padrão tem `chunk_size=32`. Defina `n_action_steps` como o número de etapas a consumir por previsão.
- O RTC com prefixo de tokens e o tokenizador padrão oferece suporte a até 7 dimensões de ação e prefixos de 8, 16 ou 24 etapas. Consulte a seção de integração para conhecer as regras de configuração síncrona.

</aside>

Um braço robótico precisa colocar um marcador em um recipiente. Seu plano abrange 32 etapas. As primeiras levam a garra até o marcador, e as etapas posteriores fecham a garra e o levantam. **Se o modelo já tem informações suficientes para se aproximar do marcador, o braço pode começar a se mover enquanto o restante do plano ainda está sendo gerado?**

Este artigo acompanha a versão 1 no arXiv de Ahad Jawaid, Alexander Swerdlow e Yu Xiang. Os experimentos seguem os protocolos do artigo, e as configurações de integração seguem a versão principal do LeRobot.

## Pré-requisitos: etapas e tokens de ação {#action-steps-and-tokens}

Uma atualização de controle corresponde a uma etapa de ação. Ela pode conter vários valores, como seis posições-alvo de juntas e uma posição-alvo da garra. Uma sequência de $H$ etapas forma um bloco de ações $H\times D$, em que $D$ é a dimensão da ação. A 30 Hz, 32 etapas abrangem cerca de 1,07 segundo.

Um tokenizador de ações comprime essa trajetória numérica em tokens discretos. Um modelo de visão-linguagem-ação (VLA) prevê os tokens a partir de imagens, uma instrução e o estado do robô. Um decodificador recupera os comandos numéricos. Um token pode contribuir para várias etapas, e uma etapa pode depender de vários tokens.

Na [análise aprofundada de FAST / π0-FAST](/pt-br/robotics/paper_reading_pi0_fast/), o FAST comprime a trajetória no domínio da frequência e normalmente espera a sequência completa de tokens antes de decodificá-la. O NAT ordena os tokens de acordo com o momento em que suas ações podem ser decodificadas, para que a política possa disponibilizar parte do bloco antecipadamente.

## Resumo e guia de leitura {#abstract-and-reading-guide}

**Resumo em poucas palavras.** Os autores estudam uma representação de ações compartilhada entre robôs usando cerca de 49.000 horas de dados de movimento de várias fontes. Seu tokenizador neural de ações (NAT) pode recuperar ações iniciais a partir de um prefixo de tokens. Eles avaliam a transferência para configurações robóticas não vistas, o sucesso nas tarefas de um VLA treinado com NAT e a latência para produzir suas primeiras ações executáveis.

**Nota de leitura.** Observe qual componente é treinado em cada experimento. O tokenizador aprende a representar trajetórias numéricas. Um VLA aprende qual trajetória produzir a partir de uma observação e de uma tarefa. Na comparação com configurações robóticas não vistas, o tokenizador não teve contato com os robôs de avaliação, enquanto as políticas posteriores ainda são treinadas com demonstrações dos conjuntos de avaliação de destino.

## Método principal: um tokenizador causal de ações {#causal-action-tokenizer}

O NAT se baseia no codec neural de ações (NAC). Um codificador comprime blocos de ações em representações latentes contínuas. A quantização escalar finita multiescala (MS-FSQ) transforma essas representações latentes em códigos discretos. O decodificador reconstrói a trajetória a partir das representações latentes quantizadas com uma camada de saída linear.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-01-nat-architecture.png" alt="NAT action encoding, four-stage quantization, and decoding, alongside the causal encoder and decoder stacks" width="2151" height="714" loading="lazy" />
  <figcaption><strong>Arquitetura do NAT e ordem dos tokens.</strong> Recorte da Figura 1 na página 3 do artigo sobre NAT (arXiv:2611.28873v1). O detalhe numera os tokens na ordem de emissão. As pilhas à direita mostram o codificador e o decodificador causais.</figcaption>
</figure>

A FSQ limita cada canal projetado e o arredonda para um conjunto fixo de níveis. Por exemplo, canais com três e quatro níveis têm 12 códigos conjuntos. O quantizador multiescala começa com uma janela temporal mais ampla e distribui sua contribuição quantizada para as posições correspondentes. Estágios mais finos codificam o que resta, recuperando mais detalhes locais.

O artigo usa convoluções com preenchimento à esquerda e uma LSTM unidirecional no codificador. As convoluções, a atenção e a normalização do decodificador são limitadas no tempo, de modo que a saída para a representação latente $t$ depende apenas das representações latentes quantizadas até $t$. Um código de escala mais ampla pode ser compartilhado por duas representações latentes vizinhas. As primeiras ações ficam disponíveis assim que todos os estágios necessários para a primeira representação latente chegam. Veja a Figura 1 na Seção IV.

### Como 32 etapas se tornam 14 tokens {#token-timeline}

O **Universal NAT**, tokenizador usado pelo VLA do artigo, representa 32 etapas por grupo com quatro representações latentes de oito etapas cada. O estágio de escala mais ampla usa um token para cada duas representações latentes. Cada um dos outros três estágios usa um token por representação latente. A segunda e a quarta representações latentes podem, portanto, reutilizar um token de escala mais ampla que já chegou.

<figure className="paper-reading-figure">

| Tokens recém-gerados | Etapas adicionais disponíveis | Tokens até o momento |
| --- | --- | --- |
| 1–4 | Etapas 1–8 | 4 |
| 5–7 | Etapas 9–16 | 7 |
| 8–11 | Etapas 17–24 | 11 |
| 12–14 | Etapas 25–32 | 14 |

  <figcaption>Linha do tempo didática baseada na Seção IV-B e no Apêndice B do artigo. As contagens se aplicam a um grupo de ações de até sete dimensões.</figcaption>
</figure>

Quando quatro tokens estão disponíveis, o decodificador pode retornar as etapas 1–8. A adição de tokens posteriores disponibiliza etapas adicionais e mantém as oito primeiras inalteradas. Após a chegada do primeiro token, o decodificador ainda aguarda os outros estágios que compõem a primeira representação latente.

Nas diferentes configurações robóticas, as dimensões de ação são divididas em grupos de até sete. O artigo permite agrupar por braço quando um conjunto de dados define braços e exclui as dimensões preenchidas com zeros da perda de reconstrução. Para um robô bimanual de 14 dimensões, cada grupo produz 14 tokens, e os dois grupos decodificados são combinados em 32 etapas bimanuais. Com o tokenizador padrão do LeRobot, ações de vários grupos chegam como um bloco completo. A transmissão em fluxo está disponível para um único grupo. A ordem das juntas, as unidades e o modo de controle ainda precisam ser consistentes.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-02-action-dimensions.png" alt="A 17-dimensional action splits into three groups of up to seven dimensions, with zero padding in the last group" width="928" height="486" loading="lazy" />
  <figcaption><strong>Usando um tokenizador para diferentes dimensões de ação.</strong> Recorte da Figura 2 na página 4 do artigo sobre NAT. Os 17 canais são divididos em grupos de sete, sete e três. O preenchimento completa o último grupo até sete.</figcaption>
</figure>

## O que o tokenizador e o VLA aprendem {#training}

| Estágio | Sinal de treinamento | O que aprende |
| --- | --- | --- |
| Treinamento do tokenizador NAT | Erro quadrático médio de reconstrução em blocos de ações normalizados | Recuperar trajetórias numéricas a partir de códigos discretos |
| Pré-treinamento do NAT VLA para robôs | Prever tokens de ação sobre o LFM2-VL-450M com o NAT congelado | Gerar representações de ações a partir de imagens, linguagem e estado do robô |
| Ajuste fino para o destino | Continuar o treinamento do VLA com demonstrações do robô e das tarefas de destino | Adaptar a geração à interface de controle de destino |

O corpus do tokenizador abrange 156 conjuntos de dados de robôs físicos, simulação, garras manuais e mãos humanas. O Universal NAT é treinado com cerca de 49.000 horas desses dados de movimento. O VLA usa uma combinação separada de pré-treinamento com sete robôs, de cerca de 1.843 horas, incluindo SO-100/101, YAM bimanual e DROID. Veja os Apêndices A, B e F.

No LeRobot, o processador transforma imagens da câmera, a tarefa, a configuração nomeada do robô, o estado discretizado e o modo de controle em entrada para o modelo. Durante a inferência, o VLA gera tokens de ação um por vez, o decodificador NAT congelado recupera as ações normalizadas e o pós-processador restaura as unidades de controle. Durante o treinamento, as ações de demonstração tokenizadas fornecem a sequência-alvo.

## Segmentação em tempo real: conectando segmentos consecutivos {#real-time-chunking}

O streaming reduz a espera pelas primeiras ações **dentro de um segmento**. A segmentação em tempo real (RTC) também ajuda **na transição entre segmentos**. Suponha que o plano atual execute 16 etapas. Pouco antes da etapa 9, a inferência pode começar a partir de uma nova observação da câmera, enquanto as etapas 9–16 do segmento anterior estão prestes a ser executadas.

1. Coloque essas oito ações no início do novo segmento, preencha o restante repetindo a última ação e codifique seus quatro primeiros tokens.
2. Mantenha esses tokens fixos e gere os tokens restantes a partir da nova observação. O segmento anterior ainda é responsável por executar essas oito ações.
3. Passe para as ações após o prefixo. O prefixo atua como condição para a geração porque o robô já executou essas etapas. No modo síncrono do LeRobot, essa previsão abrange 24 etapas, incluindo oito etapas sobrepostas e 16 novas etapas.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-03-token-prefix-rtc.png" alt="Gray marks steps already executed, magenta marks the frozen token prefix, and teal marks tokens generated from the new observation" width="1055" height="291" loading="lazy" />
  <figcaption><strong>Conexão de dois segmentos com um prefixo fixo.</strong> Recorte da Figura 3 na página 4 do artigo sobre NAT. O magenta marca as ações do segmento anterior que ainda serão executadas. O verde-azulado marca a continuação gerada a partir da nova observação.</figcaption>
</figure>

O prefixo reconstrói aproximadamente as ações sobrepostas porque a quantização envolve perda de informação. O artigo mede a continuidade usando a variação absoluta média das ações normalizadas. Na Tabela XVII do apêndice, o RTC reduz a variação entre segmentos da política ajustada de **0.126** para **0.065**, com **0.031** entre etapas adjacentes dentro do mesmo segmento. O sucesso ainda precisa ser medido na tarefa. Consulte a Figura 3 e o Apêndice F.

## Experimentos: sucesso, latência e transições entre segmentos {#experiments}

### Transferência para configurações robóticas reservadas para avaliação {#held-out-embodiments}

A Tabela I exclui os robôs de avaliação do treinamento do tokenizador e treina a política subsequente com as demonstrações dos benchmarks. Em quatro benchmarks, o NAT alcança uma média de **47.0%** e o FAST, **43.4%**. O NAT lidera no LIBERO-Long e no RoboCasa, enquanto o FAST lidera no Meta-World e o OAT no RoboMimic. Essa comparação usa o NAT padrão com 28 tokens por grupo. Os experimentos com VLA usam o Universal NAT com 14.

Na Tabela II, usar apenas movimentos da mão humana para treinar o tokenizador NAT altera o sucesso no LIBERO-Long de **77.9%** para **74.4%**. A política subsequente ainda é treinada com demonstrações do LIBERO em ambos os casos. Isso mede quanta estrutura de ação transferível o tokenizador consegue aprender apenas com o movimento da mão.

### NAT VLA e FAST+ VLA sob uma mesma configuração {#nat-vla-and-fast-vla}

A Tabela V usa o LFM2-VL-450M como modelo-base comum. Ao executar por meio de tokens de ação, o sucesso médio em quatro benchmarks de simulação é de **61.4% para o NAT** e **37.4% para o FAST+**. O ajuste fino do NAT diretamente a partir do VLM base resulta em **54.9%**, portanto o pré-treinamento com dados de robôs acrescenta **6.5 pontos percentuais** nessa configuração.

Em um braço Trossen AI Solo, a Tabela VII compara as tarefas de dobrar uma toalha, ligar uma balança, colocar um marcador em um recipiente e colocar uvas em um prato. Em 10 tentativas por tarefa, o NAT alcança uma média de **55%** e o FAST+, **35%**. Na tarefa das uvas, o NAT obtém **20%** e o FAST+, **70%**. Mesmo um erro baixo nas ações avaliadas offline pode resultar em um desvio significativo quando a garra alcança um objeto.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-06-real-robot-tasks.png" alt="Start and goal views for towel folding, turning on a scale, placing a marker in a bin, and placing grapes on a plate" width="1071" height="499" loading="lazy" />
  <figcaption><strong>Avaliação no hardware Trossen AI Solo.</strong> Recorte da Figura 6 na página 6 do artigo sobre NAT. Cada par mostra a cena inicial da tarefa e o estado desejado.</figcaption>
</figure>

### O que os 19 ms medem e o que o ajuste de fluxo acrescenta {#latency-and-flow-matching}

| Caminho de inferência da Tabela VI | Primeiras ações disponíveis | Segmento completo disponível |
| --- | --- | --- |
| Tokens NAT | 19.0 ms | 39.5 ms |
| Tokens FAST+ | 97.5 ms | 97.5 ms |
| Modelo especialista experimental de ajuste de fluxo do NAT VLA | 42.0 ms | 42.0 ms |

As medições usam uma RTX 4090, tamanho de lote 1 e CUDA Graphs. As primeiras oito etapas do NAT vêm de quatro tokens, e o segmento completo usa 14. A resposta de ponta a ponta do robô também depende da captura da câmera, do transporte e do ciclo de controle.

O modelo especialista experimental de fluxo eleva a média do NAT VLA para **73.6%**, em comparação com **61.4%** para seu caminho baseado em tokens. Os dois intervalos de confiança do LIBERO se sobrepõem, enquanto a diferença é maior em outras tarefas. Os experimentos de fluxo acrescentam uma etapa intermediária de treinamento e alteram a configuração de treinamento, portanto essa comparação abrange dois caminhos de treinamento e inferência. A política `nat_vla` disponibilizada pelo LeRobot oferece o caminho baseado em tokens. Consulte a Seção V e a implementação do LeRobot.

## Integração com o LeRobot: LIBERO e configuração do robô {#lerobot-integration}

Estes comandos seguem a versão principal do LeRobot. Instale as dependências extras em uma cópia do código-fonte do LeRobot e use o exemplo oficial do LIBERO para verificar o carregamento de dados, o ajuste fino e a avaliação.

```bash
pip install -e ".[nat_vla,training,libero]"

lerobot-train \
  --policy.type=nat_vla \
  --policy.setup="single franka robotic arm in libero" \
  --policy.control_mode="delta end-effector pose" \
  --policy.repo_id="${HF_USER}/nat_vla_libero" \
  --policy.push_to_hub=false \
  --dataset.repo_id=lerobot/libero \
  --batch_size=64 \
  --steps=50000 \
  --output_dir=outputs/nat_vla_libero

lerobot-eval \
  --policy.path=outputs/nat_vla_libero/checkpoints/last/pretrained_model \
  --env.type=libero \
  --env.task=libero_spatial
```

Primeiro, defina `HF_USER` como seu nome de usuário no Hub. Para uma GPU de 24 GB, o guia oficial usa `--batch_size=16 --accelerator.gradient_accumulation.steps=4 --steps=200000`. Acumular quatro microlotes mantém o tamanho efetivo do lote em 64. A contagem de etapas aumenta porque `--steps` conta microlotes. Este exemplo avalia uma suíte. O experimento conjunto do artigo usa quatro benchmarks distintos.

| Ponto de integração | O que verificar |
| --- | --- |
| Normalização | As ações exigem `min` e `max`. O estado usa `q01` e `q99` por padrão. Faça as estatísticas corresponderem ao conjunto de dados e ao checkpoint. |
| Inicialização e carregamento | `--policy.type=nat_vla` começa a partir do modelo base. `--policy.path` carrega uma política salva e seus processadores. |
| Configuração do robô | Alinhe as chaves das câmeras, os campos de estado, a ordem das ações e as unidades. Defina `setup` e `control_mode` para descrever seus dados e hardware. |
| RTC síncrono | Com o tokenizador padrão, `n_action_steps=16` e `rtc_steps=8` satisfazem `rtc_steps <= n_action_steps <= chunk_size - rtc_steps`. As ações podem ter no máximo sete dimensões. |
| RTC assíncrono ou remoto | O ambiente de execução usa um prefixo válido das ações restantes para cobrir o atraso da inferência. O horizonte de execução deve acomodar esse prefixo. Consulte o guia de implantação do RTC. |

Use um checkpoint ajustado para o robô de destino na implantação em hardware. O exemplo oficial usa o SO-100. Para reBot ou SO101, verifique se as chaves das câmeras, a semântica das ações do conjunto de dados e o driver são compatíveis. O cartão do modelo base informa a LFM Open License v1.0 para os pesos. A integração com o LeRobot usa Apache 2.0.

## Conclusões e limitações {#takeaways}

O NAT organiza os tokens de ação de modo que um prefixo possa ser decodificado ao longo do eixo temporal. O tempo até a primeira ação mede o benefício do streaming. A magnitude da mudança entre segmentos mede o efeito do RTC na continuidade. O sucesso na tarefa mede se a política realmente realiza o comportamento pretendido.

O checkpoint padrão representa cada grupo com um horizonte e uma quantidade de tokens fixos. O streaming e o RTC com prefixo de tokens dependem de como as dimensões das ações são agrupadas. Tarefas de contato delicado continuam sensíveis à precisão e à frequência de feedback. Avalie-as no robô de destino, informando separadamente a latência, as transições entre segmentos e o sucesso na tarefa.

</div>
