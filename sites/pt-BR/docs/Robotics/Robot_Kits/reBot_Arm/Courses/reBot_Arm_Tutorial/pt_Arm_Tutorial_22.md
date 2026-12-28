---
description: 'Capítulo 22 do Curso para Iniciantes em IA Física da Seeed — inferência GR00T e implantação em robô real: o loop ponta a ponta, desacoplamento entre inferência e controle, máquina única vs distribuída, entradas de câmera/estado/linguagem, saída em blocos de ações, latência, buffer de ações e RTC, limites de segurança, avaliação e o projeto de estágio.'
title: Capítulo 22 - Inferência GR00T e Implantação em Robô Real
hide_title: true
keywords:
  - reBot
  - GR00T
  - Inference
  - Deployment
  - VLA
  - RTC
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_22
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-24
  author: ZhuYaoHui
createdAt: '2026-09-24'
updatedAt: '2026-09-28'
url: https://wiki.seeedstudio.com/pt-br/robotics/rebot_physical_ai_course_chapter_22/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Estágio 4 · Capítulo 22</span>
    <h1>Inferência GR00T e implantação no robô real</h1>
    <p>Conecte a inferência GR00T ao controle do braço e verifique entradas, saídas de ação, latência e limites de segurança antes de avaliar a tarefa.</p>
    <div className="hero-actions">
      <a href="#overview">Visão geral do capítulo</a>
      <a href="#safety">Segurança</a>
    </div>
  </div>
</section>

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ No-code · Sem configuração de ambiente</span>
    <p className="sensecraft-banner__title">Pule a configuração — execute o reBot Arm e o LeRobot a partir de um único aplicativo</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics é a plataforma no-code da Seeed para o SO-ARM101, reBot Arm 102 + B601-RS e B601-DM. Conecte os braços, calibre, colete demonstrações, treine e execute inferência a partir de uma interface guiada — sem ambiente Python, sem terminal.</p>
    <ul className="sensecraft-banner__points">
      <li>✅ Fluxo de trabalho guiado em 6 etapas</li>
      <li>✅ Treinamento em nuvem — sem GPU local</li>
      <li>✅ Cliente para Windows / macOS</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">Ir para SenseCraft Robotics ↗</a>
    <a className="sensecraft-banner__link" href="/pt-br/sensecraft_robotics/">Guia de software</a>
  </div>
</div>

<p>O Capítulo 21 abordou o fine-tuning e os comandos básicos de robô real; este capítulo aprofunda em <strong>implantação de inferência</strong>: como o lado de inferência e o lado de controle são desacoplados, como escolher entre máquina única e distribuída, como alinhar entradas/saídas, além de latência, buffer assíncrono, limites de segurança e avaliação de tarefas. Por fim, o projeto de estágio “colocar o tubo de ensaio no suporte esquerdo” percorre todo o pipeline.</p>

  <div className="image-frame">
    <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-01.png" alt="Inferência GR00T e implantação em robô real" />
  </div>

<a id="overview"></a>
<a id="loop"></a>

## 22.1 Como é o Loop Ponta a Ponta?

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-02.png" alt="Loop ponta a ponta" />
</div>

Um episódio bem-sucedido de robô real VLA pode ser abstraído como um loop de controle de frequência fixa:

```text
User language instruction L (e.g. place the test tube into the left rack)
        |
        v
+---------------------------------------+
|  Control Client (Robot Control)        |
|  1. Capture cameras: front + side      |
|  2. Read joint state (7-dim)          |
|  3. Pack observation -> send to infer |
+-------------------+-------------------+
                    |  images + state + task
                    v
+---------------------------------------+
|  Inference side (GR00T Policy/Server)|
|  VLM + DiT -> action_chunk (H x 7)    |
+-------------------+-------------------+
                    |  action chunk
                    v
+---------------------------------------+
|  Control side executes                |
|  Write motors step by n_action_steps  |
|  (optional RTC: async prefetch next)  |
+---------------------------------------+
```

| Etapa | Restrição principal |
| :--- | :--- |
| Câmera | Nomes de chave, resolução e quantidade compatíveis com o treinamento (`front` suporte visão ampla / `side` punho) |
| Estado | Ordem 7-dim compatível com `modality.json`; unidade de ângulo consistente entre treinamento e inferência |
| Linguagem | Padrão de frase de `--task` próximo às anotações de treinamento |
| Ação | `n_action_steps` ≤ `chunk_size` de treinamento (N1.7 comumente 40) |

<a id="decoupling"></a>

## 22.2 Desacoplando o Lado de Inferência e o Lado de Controle

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-03.png" alt="Desacoplando o lado de inferência e o lado de controle" />
</div>

Dividir o sistema em dois lados impede que **controle em tempo real** e **cálculo pesado** se prejudiquem mutuamente:

### Responsabilidades do lado de controle

- Capturar imagens e estado das juntas em frequência fixa (por exemplo, 30 Hz)
- Montar o pacote de observação `{images, state, task}`
- Receber `action_chunk` e despachar passo a passo para o driver do reBot
- Executar e-stop, limites suaves e proteção por timeout

Ferramentas correspondentes: `lerobot-rollout` / `lerobot-record` (com `--policy.path`).

### Responsabilidades do lado de inferência

- Carregar `policy.path` (checkpoint com fine-tuning) e `base_model_path=nvidia/GR00T-N1.7-3B`
- Decodificar o espaço de ação do reBot com `embodiment_tag=new_embodiment`
- Retornar um bloco de ações com forma aproximada `(H, 7)` (H determinado por `chunk_size` de treinamento)

Forma correspondente: por padrão a policy `groot` em processo; uso avançado pode ser um serviço HTTP/gRPC independente (consulte os exemplos de implantação no repositório Isaac GR00T).

**Princípio de desacoplamento:** o lado de controle não conhece a estrutura interna do modelo; o lado de inferência não opera motores diretamente. O contrato de interface é apenas “observação entra, bloco de ações sai”.

<a id="deployment"></a>

## 22.3 Implantação em Máquina Única vs. Distribuída

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-04.png" alt="Implantação em máquina única vs distribuída" />
</div>

### Implantação em máquina única (recomendada para iniciantes)

A estação de trabalho com GPU conecta câmeras, CAN/serial e o braço ao mesmo tempo:

```bash
lerobot-rollout \
  --policy.path=${MODEL_PATH} \
  --policy.base_model_path=nvidia/GR00T-N1.7-3B \
  --policy.embodiment_tag=new_embodiment \
  --device=cuda \
  --robot.type=seeed_b601_rs_follower \
  ...
```

Prós: sem ida e volta de rede, depuração conjunta simples. Contras: um host com GPU precisa estar no local.

### Implantação distribuída (avançada)

| Nó | Localização |
| :--- | :--- |
| Máquina GPU | Servidor de Inferência (carrega GR00T) |
| On-site / IPC | Cliente de Controle (câmeras + driver do reBot) |

Cenários adequados: GPU de laboratório separada do braço em produção, múltiplos braços compartilhando um pool de inferência.

| Comparação | Máquina única | Distribuída |
| :--- | :--- | :--- |
| Latência | Principalmente tempo de inferência | Inferência + RTT de rede |
| Complexidade | Baixa | Necessita convenções de serialização, timeout, reconexão |
| Escalabilidade | Uma máquina, um braço | Um serviço, múltiplos clientes |

**Conselho de escolha:** primeiro faça o projeto de estágio rodar em uma única máquina; após confirmar a taxa de sucesso, divida para distribuída.

<a id="inputs"></a>

## 22.4 Entradas de Câmera, Estado e Linguagem

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-05.png" alt="Entradas de câmera, estado e linguagem" />
</div>

Cada chamada de inferência requer três entradas condicionais, todas essenciais (ou consistentes com o que foi declarado durante o treinamento):

### 1. Câmera (Visão)

| Nome da chave | Montagem | Finalidade |
| :--- | :--- | :--- |
| `observation.images.front` -> `front` | Suporte visão ampla | Localização da cena e do alvo |
| `observation.images.side` -> `side` | Punho | Mira em close, agarrar/colocar |

Resolução recomendada `640x480`; treinamento e inferência devem coincidir.

### 2. Estado

reBot Arm: `single_arm` 6-dim + `gripper` 1-dim = **7 dimensões**, ordem consistente com os Capítulos 19/20. O lado de controle lê os ângulos de junta mais recentes a cada ciclo de controle antes de enviar para a inferência.

### 3. Linguagem

Injetada via `--task` / `dataset.single_task`. Exemplo:

```text
Place the test tube into the left rack.
```

Requisitos:

- **Mesma língua e estilo de frase** de `tasks.jsonl` / `human.task_description` de treinamento.
- Referência de objeto clara (“suporte esquerdo” deve ser visualmente distinguível).
- Não mude de repente para uma instrução composta complexa nunca vista no treinamento.

<a id="action-chunk"></a>

## 22.5 Saída em Bloco de Ações

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-06.png" alt="Saída em bloco de ações" />
</div>

Uma única inferência GR00T não gera um comando instantâneo de junta, mas sim um **bloco de ações**:

```text
action_chunk.shape ~= (H, 7)
H = chunk_size / action_horizon   # N1.7 fine-tuning commonly 40
each row 7-dim = 6 joints + gripper
```

Estratégia de execução do lado de controle:

| Parâmetro | Sugestão | Descrição |
| :--- | :--- | :--- |
| `chunk_size` | 40 no treinamento | Determina quão à frente o modelo pode prever; não aumente arbitrariamente na inferência |
| `n_action_steps` | Comece com 20 | Passos realmente executados nesta rodada, deve ser ≤ `chunk_size` |
| Frequência de execução | Próxima ao fps de gravação (por exemplo, 30 Hz) | Rápido ou lento demais desvia da distribuição de treinamento |

Se ações relativas estiverem habilitadas (`use_relative_actions`), o lado de controle deve restaurá-las para comandos absolutos de junta usando as mesmas regras do treinamento; o gripper geralmente é excluído de relativo.

<a id="latency"></a>

## 22.6 Latência de Rede e de Inferência

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-07.png" alt="Latência de rede e de inferência" />
</div>

A latência ponta a ponta é aproximadamente:

```text
T_e2e ~= T_capture + T_pack + T_net + T_infer + T_unpack + T_actuate
```

| Componente | Fonte típica | Mitigação |
| :--- | :--- | :--- |
| `T_capture` | Exposição da câmera/USB | MJPG, resolução fixa, evitar pré-processamento extra |
| `T_infer` | VLM + DiT | bf16, batch=1, Flash Attention |
| `T_net` | RTT distribuído | Gigabit, mesmo datacenter, comprimir observações |
| `T_actuate` | Ciclo de escrita CAN/serial | Manter a frequência de controle próxima ao treinamento |

Regras práticas:

- **Máquina única:** o gargalo geralmente é `T_infer`; use `n_action_steps` menor + RTC para mascarar travamentos.
- **Distribuído:** se o RTT for instável, primeiro desative o RTC para depuração síncrona, depois ative o assíncrono gradualmente.
- Não resolva latência "aumentando `chunk_size`" — a janela é fixa pelo treinamento.

<a id="buffering"></a>

## 22.7 Bufferização de Ações e Inferência Assíncrona

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-08.png" alt="Bufferização de ações e inferência assíncrona" />
</div>

### Fila de ações

O lado de controle escreve o `action_chunk` recebido em uma fila e o remove a cada ciclo de controle. Se o próximo chunk não tiver chegado antes de a fila esvaziar, o braço irá pausar ou reutilizar a última ação — o que é exatamente o que a inferência assíncrona evita.

### RTC (Real-Time Chunking)

Enquanto executa o chunk atual, o backend solicita o próximo chunk com a observação mais recente:

```bash
lerobot-rollout \
  ... \
  --policy.n_action_steps=20 \
  --inference.type=rtc \
  --inference.rtc.enabled=true \
  --inference.rtc.execution_horizon=20 \
  --inference.queue_threshold=0
```

| Parâmetro | Sugestão |
| :--- | :--- |
| `n_action_steps` / `execution_horizon` | Comece em 20, depois ajuste para jitter |
| `queue_threshold` | Recomendado ≤ 5; muito grande acumula ações obsoletas |

Se aparecer jitter/soluços, primeiro defina `--inference.rtc.enabled=false`, confirme que o caminho síncrono está saudável e então ative o RTC.

<a id="safety"></a>

## 22.8 Limites de Segurança em Robôs Reais

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-09.png" alt="Limites de segurança em robôs reais" />
</div>

A saída do VLA não traz garantias físicas, portanto **a segurança deve ser aplicada pela camada de controle**:

| Camada | Medida |
| :--- | :--- |
| Hardware | Botão de parada de emergência (E-stop), corte de energia, gerenciamento de cabos para evitar emaranhamento |
| Driver / firmware | Limites suaves/duros de junta, proteção de corrente/torque |
| Controle por software | Limitação de velocidade/aceleração, caixa de workspace, manter ou mover para pose segura em caso de timeout |
| Fluxo experimental | Reduzir ganho/velocidade na primeira inferência; humano no loop; remover obstáculos não relacionados da mesa |

Checklist de depuração:

1. Antes de carregar a política, use modo manual/teleop para confirmar que os limites são efetivos.
2. No rollout da política, primeiro use um `--duration` curto para confirmar que não há fuga descontrolada.
3. Em movimento anormal, acione o E-stop imediatamente, registre o `task` atual, quadros da câmera e estado, depois revise os dados e a modalidade.

<a id="evaluation"></a>

## 22.9 Avaliação de Tarefas VLA

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-10.png" alt="Avaliação de tarefas VLA" />
</div>

### Métodos de avaliação

| Método | Ferramenta | Objetivo |
| :--- | :--- | :--- |
| Gravação de avaliação online | `lerobot-record` + `--policy.path` | Salvar episódios de falha/sucesso para replay |
| Implantação em tempo real | `lerobot-rollout` | Testar latência, RTC, estabilidade em horizontes longos |

### Métricas sugeridas

| Métrica | Descrição |
| :--- | :--- |
| Taxa de sucesso | Sob condições iniciais e instruções fixas, sucessos / total (recomendado ≥ 20 execuções) |
| Tempo de conclusão | Segundos do início até o término da colocação |
| Taxa de colisão / E-stop | Proporção de colisões fora da tarefa ou intervenções manuais |
| Robustez da instrução | Uma instrução levemente reformulada para a mesma tarefa ainda tem sucesso (apenas dentro da distribuição de treinamento) |

### Ordem de atribuição de falhas

1. Os nomes de chave / resolução da câmera são consistentes com o treinamento?
2. O padrão de frase em linguagem se desvia das anotações?
3. Ordem das juntas e unidades.
4. `embodiment_tag`, chave de ação relativa.
5. Cobertura de dados insuficiente -> volte ao Capítulo 20 para coletar mais.

<a id="project"></a>

## 22.10 Projeto de Etapa: Colocar o Tubo de Ensaio no Suporte Esquerdo

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-22/ch22-11.png" alt="Projeto de etapa" />
</div>

### Objetivo do projeto

| Item | Conteúdo |
| :--- | :--- |
| Entrada do usuário | `Place the test tube into the left rack.` |
| Entrada do sistema | Visão ampla `front` + punho `side` + estado atual de 7 dimensões |
| Saída esperada | O braço completa pegar o tubo -> mover para o suporte esquerdo -> colocar -> soltar o gripper |

### Etapas de implementação

1. **Dados** (se ainda não cobrirem esta tarefa)
   - Coletar ≥ 50 demonstrações bem-sucedidas; anotar de forma uniforme usando o padrão de frase acima.
   - Escrever `meta/modality.json` (`front` / `side`, `single_arm` + `gripper`, `human.task_description`).

2. **Fine-tuning** (Capítulo 21)
   - `embodiment_tag=new_embodiment`, `chunk_size=40`.
   - Obter `checkpoints/last/pretrained_model`.

3. **Inferência em implantação em máquina única** (exemplo B601-RS; para DM altere `type` / `port` / `can_adapter`)

```bash
export MODEL_PATH="outputs/train/${REPO_ID}/checkpoints/last/pretrained_model"

# RS CAN
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up

lerobot-rollout \
  --strategy.type=base \
  --policy.path=${MODEL_PATH} \
  --policy.base_model_path=nvidia/GR00T-N1.7-3B \
  --policy.embodiment_tag=new_embodiment \
  --policy.n_action_steps=20 \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.id=follower1 \
  --robot.can_adapter=socketcan \
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
  --task="Place the test tube into the left rack." \
  --duration=90 \
  --device=cuda \
  --display_data=true \
  --inference.type=rtc \
  --inference.rtc.enabled=true \
  --inference.rtc.execution_horizon=20 \
  --inference.queue_threshold=0
```

4. **Avaliação**
   - Fixar o layout da mesa, repetir ≥ 20 vezes, registrar a taxa de sucesso.
   - Arquivar episódios de falha com `lerobot-record`; analisar se o erro está na localização, na pega ou na colocação.

### Critérios de aceitação

- [ ] Dada a instrução "Place the test tube into the left rack.", a tarefa pode ser executada ponta a ponta.
- [ ] `front` / `side` correspondem ao treinamento, sem erros de chave do tipo `mean is infinity`.
- [ ] E-stop e limites suaves funcionam; o movimento pode ser interrompido manualmente em comportamento anormal.
- [ ] Registrar a taxa de sucesso e decidir se o próximo passo é mais dados ou ajuste de `n_action_steps` / RTC.

<a id="summary"></a>

## 22.11 Resumo do Capítulo

- **Desacoplamento:** o lado de controle lida com captura e execução, o lado de inferência lida com o forward pass do VLA; a interface é observação -> Action Chunk.
- **Implantação:** comece em máquina única, depois vá para distribuído conforme necessário; distribuído exige atenção extra à latência de rede.
- **Entradas:** câmeras + estado + linguagem devem se alinhar estritamente com o treinamento.
- **Saída:** consumir o action chunk por `n_action_steps`; o RTC usa uma fila para mascarar o tempo de inferência.
- **Segurança:** limites, E-stop e limitação de velocidade são aplicados pela camada de controle.
- **Avaliação:** taxa de sucesso + atribuição de falhas; o projeto de etapa valida o loop fechado "linguagem -> ação em robô real".

Você agora completou todo o caminho desde teoria de VLA, dados, fine-tuning, até **implantação em robô real GR00T**. Para iterações futuras, priorize coletar dados para cenários de falha em vez de aumentar cegamente os passos de treinamento.

</div>
