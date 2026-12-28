---
description: "Uma análise aprofundada do Praxis-1, da remoção conjunta de ruído de vídeo e ações, do treinamento em diferentes robôs, da execução em malha fechada e da integração com o LeRobot."
title: "Praxis-1: como um modelo de vídeo gera ações para robôs"
hide_title: true
keywords: ["Análise aprofundada do relatório técnico", "Praxis-1", "Modelo de ação do mundo", "Pré-treinamento de vídeo", "Correspondência de fluxo", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_praxis_1
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/pt-br/robotics/paper_reading_praxis_1/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: 'Pré-requisitos: como a previsão de vídeo entra no ciclo de controle', id: 'video-and-actions', level: 2 },
  { value: 'Resumo do relatório e guia de leitura', id: 'reading-guide', level: 2 },
  { value: 'Método principal: remoção conjunta de ruído de vídeo e ações', id: 'architecture', level: 2 },
  { value: 'Como o modelo base de vídeo usa o histórico', id: 'video-history', level: 3 },
  { value: 'Como o especialista em ações lê os recursos de vídeo previstos', id: 'action-expert', level: 3 },
  { value: 'Quatro etapas de treinamento, do vídeo geral a um robô específico', id: 'training', level: 2 },
  { value: 'Execução em malha fechada e temporização dos blocos', id: 'inference', level: 2 },
  { value: 'Experimentos: sucesso, transferência e fontes de erro', id: 'experiments', level: 2 },
  { value: 'Três cenários de avaliação', id: 'evaluation-settings', level: 3 },
  { value: 'Quanto erro de ação resta quando o futuro real é conhecido?', id: 'oracle-video', level: 3 },
  { value: 'Integração com o LeRobot e escopo de reprodução', id: 'lerobot-integration', level: 2 },
  { value: 'Conclusões e limitações', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-praxis-1-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · ANÁLISE APROFUNDADA DO RELATÓRIO TÉCNICO</span>
  <h1 id="paper-reading-praxis-1-title">Praxis-1: como um modelo de vídeo gera ações para robôs</h1>
  <p className="paper-reading-lead">Praxis-1: do pré-treinamento de vídeo ao controle de robôs</p>
  <ul className="paper-reading-badges" aria-label="Topics">
    <li><a href="#architecture">Previsão conjunta de vídeo e ações</a></li>
    <li><a href="#training">Treinamento entre diferentes configurações físicas</a></li>
    <li><a href="#inference">Execução em malha fechada</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://runway.com/research/praxis-1-video-pretraining-to-robot-control" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">Runway</span><span>Leia o relatório técnico</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="Integration and key settings">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/praxis" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · Documentação do LeRobot Praxis-1 ↗</a>

**Principais configurações do LeRobot**

- `--policy.path=runwayml/praxis-1-droid-lerobot` seleciona o checkpoint DROID convertido para um único braço. Seu amostrador padrão usa duas etapas de Euler, deslocamento de fluxo de 12,5, CFG de vídeo de 4 e um bloco de contexto.
- A política DROID lê uma câmera externa, uma câmera no punho e sete valores para a pose do flange e a garra. Um bloco completo contém 24 comandos a 15 Hz.
- O YAM tem um checkpoint separado para dois braços. Os pesos base exigem estatísticas específicas do robô, cabeças recém-inicializadas e ajuste fino.

</aside>

Duas canecas brancas semelhantes estão sobre uma mesa. Um braço robótico precisa pegar a menor e colocá-la de cabeça para baixo em uma bandeja. Se o vídeo previsto já mostrar a garra se aproximando da caneca maior, o especialista em ações poderá executar com precisão o movimento errado. **A previsão de vídeo ajuda no controle quando a cena prevista corresponde à instrução, à observação atual e às capacidades do robô.**

Este artigo acompanha o relatório técnico da Runway de novembro de 2026. Os resultados experimentais usam os protocolos do relatório; os detalhes de integração seguem a versão principal do LeRobot, verificada em 1º de dezembro de 2026.

## Pré-requisitos: como a previsão de vídeo entra no ciclo de controle {#video-and-actions}

Um modelo de ação do mundo (WAM) aprende a prever como uma cena mudará enquanto aprende a controlar um robô. No Praxis-1, as imagens, a instrução e a pose atual condicionam ambas as saídas. O ramo de vídeo prevê uma representação compactada dos próximos quadros, e o ramo de ações prevê comandos para a pose do robô e a garra durante o mesmo intervalo.

A 15 Hz, um comando cobre cerca de 67 ms, e 24 comandos cobrem 1,6 segundo. A previsão de um bloco fornece ao robô uma trajetória curta para executar. Os quadros capturados pelas câmeras enquanto ele se move tornam-se entradas para a próxima chamada. A seção 5 do relatório descreve como essas previsões formam uma malha fechada.

## Resumo do relatório e guia de leitura {#reading-guide}

**Resumo do relatório.** A Runway parte de um modelo geral de vídeo, adapta-o para prever imagens de agentes físicos a partir do histórico observado e, em seguida, adiciona um especialista em ações e interfaces específicas para cada robô. O relatório avalia o aprendizado de vídeo e ações em simulação, em hardware e em diferentes configurações físicas. Um experimento offline substitui o vídeo futuro do modelo por quadros futuros reais para examinar quanto isso altera o erro de ação.

**Nota de leitura.** A seção 2 explica quais recursos o especialista em ações pode ler. As seções 3 a 5 mostram de onde vem seu histórico durante o treinamento e a execução. As seções 6, 8 e 10 abordam diferentes questões sobre o sucesso nas tarefas, a transferência e as fontes de erro.

## Método principal: remoção conjunta de ruído de vídeo e ações {#architecture}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-01-architecture.png" alt="The video backbone supplies features to its video decoder and to eight cross-attention layers in the action expert" width="1500" height="909" loading="lazy" />
  <figcaption><strong>Modelo base de vídeo e especialista em ações.</strong> Captura de tela da Figura 1 do relatório técnico da Runway. As conexões pontilhadas alimentam oito camadas de atenção cruzada. Elas mostram o fluxo direto de informações, enquanto os gradientes de treinamento da perda de ação ainda podem atualizar o modelo base por meio dessas conexões.</figcaption>
</figure>

### Como o modelo base de vídeo usa o histórico {#video-history}

Um VAE Wan2.2 congelado codifica as imagens das câmeras em representações latentes de vídeo. Um codificador Qwen3.5-2B congelado representa a instrução. O codificador de condicionamento do transformer de difusão processa essas entradas, e seu decodificador de velocidade prevê como atualizar o bloco de vídeo atual com ruído. O modelo base tem cerca de 26,9 bilhões de parâmetros, e o roteamento da mistura de especialistas ativa cerca de 2,8 bilhões por token. A quantidade ativa descreve o processamento. O carregamento do checkpoint ainda exige o modelo base completo.

No pré-treinamento geral de vídeo, os quadros podem acessar uns aos outros ao longo do clipe. Para o controle de robôs, a atenção torna-se **causal por bloco**. O bloco atual com ruído pode aplicar atenção a si mesmo e aos blocos anteriores limpos. Aqui, limpo significa que não há ruído de difusão adicionado ao histórico. O treinamento usa vídeos anteriores reais por meio de condicionamento com dados reais. A implantação padrão usa quadros reais do bloco de execução anterior.

### Como o especialista em ações lê os recursos de vídeo previstos {#action-expert}

O especialista em ações tem cerca de 314 milhões de parâmetros e 16 camadas que alternam entre autoatenção e atenção cruzada. Oito camadas de atenção cruzada leem diferentes profundidades do codificador de vídeo, incluindo o histórico e o bloco atual em processo de remoção de ruído. Por exemplo, o modelo pode refinar onde a xícara e a garra aparecerão enquanto refina o movimento numérico que leva a garra até lá. O especialista lê recursos intermediários de vídeo durante a amostragem conjunta.

O treinamento combina as duas perdas de velocidade por correspondência de fluxo com pesos iguais. Os níveis de ruído de vídeo e de ação são amostrados independentemente. Durante a implantação, duas atualizações de Euler avançam ambas as previsões a partir do ruído. As configurações DROID disponibilizadas usam CFG de texto de 4 para vídeo e 1 para ações. A orientação fortalece diretamente a resposta do vídeo à instrução e pode influenciar as ações por meio dos recursos que elas leem.

## Quatro etapas de treinamento, do vídeo geral a um robô específico {#training}

| Etapa | Foco do treinamento | O que é aproveitado na etapa seguinte |
| --- | --- | --- |
| Pré-treinamento geral de vídeo | Aprender conhecimentos prévios visuais e de movimento a partir de vídeos e outras tarefas de geração | Modelo base de vídeo inicializado |
| Treinamento intermediário de vídeo de agentes físicos | Prever blocos a partir do histórico em imagens de humanos e robôs em primeira pessoa | Atenção causal por bloco e objetivo de previsão de vídeo |
| Treinamento intermediário conjunto de vídeo e ações | Adicionar o especialista em ações e projeções de entrada e saída para cada robô | Modelo base e especialista em ações compartilhados, com cerca de 30% de tarefas de treinamento apenas com vídeo |
| Ajuste fino para o robô específico | Usar demonstrações do robô específico para adequar-se à convenção de controle | Objetivos conjuntos de vídeo e ações na configuração DROID relatada |

O ajuste fino DROID relatado pela Runway usa cerca de 277 horas de demonstrações bem-sucedidas e 50.000 atualizações do otimizador. O RT-1 é excluído do treinamento intermediário, e os autores então realizam o ajuste fino com demonstrações do RT-1. A Figura 6 compara checkpoints da mesma execução de treinamento intermediário. Mais treinamento tende a ajudar os ajustes finos do RT-1, mas o terceiro e o quarto pontos mostram que a melhoria não é monotônica.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-06-rt1-training-scale.png" alt="RT-1 success varies across five middle-training checkpoints and rises overall from 56.3 percent to 80 percent" width="735" height="605" loading="lazy" />
  <figcaption><strong>Processamento de treinamento e transferência para o RT-1.</strong> Captura de tela da Figura 6 do relatório da Runway. Cada ponto usa um ajuste fino do RT-1 de 30.000 etapas e 864 avaliações em quatro tarefas. As barras representam intervalos de confiança de 95%.</figcaption>
</figure>

## Execução em malha fechada e temporização dos blocos {#inference}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-07-inference-chunk.png" alt="Each call starts from real observations, predicts video and actions, and uses new camera feedback for the following call" width="1500" height="450" loading="lazy" />
  <figcaption><strong>Execução padrão, um bloco por vez.</strong> Captura de tela da Figura 7 do relatório da Runway. O azul indica quadros reais disponíveis como contexto. O magenta indica o vídeo e as ações a serem previstos. O bloco azul na chamada seguinte vem de quadros capturados durante a execução.</figcaption>
</figure>

1. Use a pose atual, a tarefa e o contexto real da câmera para prever um novo trecho de vídeo e de ações.
2. No modo padrão, execute o trecho completo enquanto continua coletando quadros da câmera.
3. Atualize o contexto com os quadros capturados durante a execução. O primeiro trecho em uma janela de contexto tem 21 comandos reais, e os trechos seguintes têm 24.

A Seção 5 informa um tempo mediano de servidor DROID por chamada em uma H100 de **522 ms** no modo padrão e **124 ms** com RTC nativo e otimizações de streaming. Esses são tempos de servidor. O robô consome comandos a 15 Hz. O RTC sobrepõe a nova previsão às ações restantes do trecho atual, reduzindo o tempo ocioso entre blocos. Em uma tarefa de ensacamento com YAM, o tempo mediano até o sucesso cai de **15,2 s** para **9,1 s**, enquanto o número de sucessos muda de **28/30** para **24/30**. Ambos os resultados são importantes ao escolher um modo de execução.

## Experimentos: sucesso, transferência e fontes de erro {#experiments}

### Três cenários de avaliação {#evaluation-settings}

| Avaliação | Resultado informado pela Runway | Como interpretar |
| --- | --- | --- |
| Simulação RoboLab-120 | Ajuste fino DROID 555/1.200, informado como 46,2% | 120 tarefas de bancada com 10 tentativas cada, usando o estado da avaliação apresentado no relatório |
| Hardware Franka FR3 | Praxis-1 88/100, FLUX 3 Action 80/100 | Mesma configuração e 10 tentativas em cada uma das 10 tarefas com um único objeto |
| RT-1 no SimplerEnv | Praxis-1 80,0%, RT-1 publicado 52,4% | Praxis-1 é ajustado com RT-1 e avaliado na grade de correspondência visual |

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-10-real-robot-results.png" alt="Per-task hardware success for Praxis-1 and FLUX 3 Action on ten Franka tasks" width="735" height="552" loading="lazy" />
  <figcaption><strong>Comparação no hardware Franka.</strong> Captura da Figura 10 do relatório da Runway. Cada tarefa tem 10 tentativas, portanto a diferença entre 60% e 70% em uma tarefa é um episódio bem-sucedido.</figcaption>
</figure>

O relatório também apresenta o hardware SO-101 após ajuste fino com cerca de 1.070 horas de dados de treinamento da comunidade. Ele produz cinco deslocamentos de juntas e um comando de garra. O repositório nativo da Runway fornece um checkpoint SO-101. Essa convenção de espaço de juntas difere da interface cartesiana LeRobot Praxis DROID, portanto o checkpoint e o cliente de execução devem corresponder ao robô.

### Quanto erro de ação resta quando o futuro real é conhecido? {#oracle-video}

Os autores medem o erro de posição previsto do efetuador final em 32 janelas DROID reservadas para teste. Na condição de implantação, o modelo amostra seu próprio vídeo e suas próprias ações. Na condição de oráculo, ele lê o vídeo futuro real no nível de ruído do amostrador e amostra ações. A Figura 15 mostra o erro médio de posição caindo de **5,71 cm** para **1,14 cm**. A qualidade do vídeo futuro afeta significativamente a previsão de ações nessa configuração offline.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-15-oracle-action-error.png" alt="Mean position error is 1.14 centimeters using the true future, compared with 5.71 centimeters from the model's predicted future" width="930" height="637" loading="lazy" />
  <figcaption><strong>Futuro real versus futuro previsto.</strong> Captura da Figura 15 do relatório da Runway. As barras de erro mostram um erro padrão. O futuro real é fornecido apenas para a comparação offline. A execução em malha fechada usa câmeras para observar eventos que já ocorreram.</figcaption>
</figure>

O erro de posição ainda precisa ser interpretado em conjunto com o sucesso da tarefa. A demonstração gravada é uma solução possível. Por outro lado, uma trajetória suave ainda pode falhar quando o vídeo previsto seleciona o objeto errado.

## Integração com LeRobot e escopo de reprodução {#lerobot-integration}

Instale as dependências da política em uma cópia local do código-fonte do LeRobot. A avaliação oficial do DROID usa uma GPU de 80 GB, e os pesos do modelo ocupam cerca de 54 GB. Verifique as versões do PyTorch e do CUDA e o backend de atenção em relação ao guia oficial.

```bash
pip install -e ".[praxis,dataset]"
```

| Checkpoint | Uso compatível | O que verificar |
| --- | --- | --- |
| `runwayml/praxis-1-droid-lerobot` | Inferência com Franka de um braço e ponto de partida para ajuste fino de um braço | Câmeras externa e de pulso, convenção de pose DROID, temporização de 15 Hz |
| `runwayml/praxis-1-yam-lerobot` | Inferência bimanual com YAM | Câmera da cena e duas câmeras de pulso, ordem dos braços, poses bimanuais |
| `runwayml/praxis-1-base-lerobot` | Ponto de partida para uma nova configuração de um braço | Execute `compute_norm_stats.py` para obter as estatísticas e `init_heads.py` para inicializar as cabeças específicas da configuração |

**Representações do modelo e dos comandos.** Os dados LeRobot DROID contêm sete valores por alvo absoluto do flange: posição, ângulos de Euler e garra. O modelo usa dez valores internos de ação: posição relativa, uma representação de rotação 6D e garra. Os processadores e a política cuidam das conversões. Um ajuste fino em um conjunto de dados com colunas de juntas e cartesianas deve mapear as características cartesianas para as chaves de estado e ação e renomear as chaves das câmeras conforme necessário. A receita DROID documentada filtra instruções válidas e amostra 93 quadros consecutivos de episódios suficientemente longos.

**Forneça observações a cada ciclo de controle.** A configuração DROID padrão usa `n_obs_steps=1`, enquanto a política mantém internamente as últimas 25 observações. Chame `select_action` com a observação atual a cada ciclo de 15 Hz, incluindo ciclos com ações na fila. Definir `n_action_steps` abaixo de 24 altera o comportamento do contexto, iniciando uma nova janela para cada trecho.

**Simulação e implantação.** A política DROID disponibilizada alcança 54/56 em uma H100 na comparação `droid_guard` da documentação do LeRobot. Essa suíte usa o ambiente externo `praxis-sim` e difere do RoboLab-120. Para executar a avaliação nativa, use uma cópia local do repositório da Runway com as dependências do simulador e os pesos DROID originais disponíveis:

```bash
MUJOCO_GL=egl python scripts/run_sim_eval.py \
  --suite droid_guard \
  --checkpoint checkpoints/praxis-1-droid \
  --out outputs/eval/droid_guard
```

O adaptador principal do LeRobot oferece suporte à inferência no mesmo processo e atualmente disponibiliza treinamento para um braço. O executor genérico de políticas remotas não oferece suporte ao histórico de observações exigido pelo Praxis. As otimizações de RTC e streaming no relatório referem-se ao servidor nativo da Runway.

## Conclusões e limitações {#takeaways}

O Praxis-1 permite que um especialista em ações leia o futuro que está tomando forma dentro de um modelo de vídeo e, em seguida, atualiza seu contexto com feedback real após cada trecho de ações. O relatório mostra a transferência do aprendizado geral de vídeo para hardware específico e o que acontece quando o modelo de vídeo escolhe o alvo errado. Avalie separadamente o erro de posição offline, o sucesso em malha fechada e o atraso do servidor, com atenção especial a objetos semelhantes, instruções vagas e tarefas longas que exigem acompanhamento do progresso.

</div>
