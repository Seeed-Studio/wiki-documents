---
description: Este wiki aborda calibração, teleoperação, coleta de dados e treinamento ACT para dois braços reBot RS / DM com LeRobot.
title: Colaboração bimanual reBot-RS
keywords:
  - LeRobot
  - Huggingface
  - braço robótico
  - braço rebot
  - robótica
slug: /rebot_arm_b601_rs_bimanual
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_Bimanual/rs_bimanual.webp
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-11-19
  author: zhuyuan
translation:
  skip: [[zh-CN]]
createdAt: '2026-11-19'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_rs_bimanual/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Colaboração bimanual reBot-RS

<div style={{ textAlign: 'center' }}>
    <img width={800} style={{ maxWidth: '100%', height: 'auto' }} alt="reBot-RS bimanual collaboration"
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_Bimanual/rs_bimanual.webp" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/catalog/product/view/id/7046" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>


## 1. Configuração do ambiente

Antes de usar dois braços, configure o ambiente seguindo os tutoriais de introdução para um único braço:

- [Início rápido do reBot-RS](/pt-br/rebot_b601_rs_getting_started/)
- [reBot-RS com LeRobot](/pt-br/rebot_arm_b601_rs_lerobot/)

### 1.1 Ative o ambiente existente

Após concluir com sucesso todo o fluxo de trabalho com um único braço, prossiga com a instalação do ambiente bimanual.

```bash
conda activate lerobot

cd ~
git clone https://github.com/xiehuangbao888/lerobot-robot-seeed-b601.git
cd lerobot-robot-seeed-b601
pip install -e .
```

### 1.2 Atribuições de portas usadas neste guia

| Dispositivo | Esquerdo | Direito |
| --- | --- | --- |
| Braço líder 102 | `/dev/ttyUSB0` | `/dev/ttyUSB1` |
| Seguidor RS | `can0` | `can1` |
| Seguidor DM, serial Damiao | `/dev/ttyACM0` | `/dev/ttyACM1` |

## 2. Calibração bimanual

Mantenha os mesmos `robot.id` e `teleop.id` durante a calibração e as operações subsequentes. Os exemplos de RS e DM usam `bi_follower`, e os dois líderes usam `bi_leader`. O `id` identifica os arquivos de calibração, não o modelo do motor. Se você calibrou anteriormente seus braços DM com `bi_follower_dm`, continue usando esse ID nos comandos subsequentes para esses braços.

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 2.1 Calibre dois seguidores RS

**RS**

**esquerdo**

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

**direito**

```bash
sudo ip link set can1 down 2>/dev/null
sudo ip link set can1 type can bitrate 1000000
sudo ip link set can1 up
```

```bash
lerobot-calibrate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1
```

</TabItem>
<TabItem value="dm" label="DM">

### 2.2 Calibre dois seguidores DM: serial Damiao

```bash
sudo chmod 666 /dev/ttyACM*
```

```bash
lerobot-calibrate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1
```

</TabItem>
</Tabs>

### 2.3 Calibre dois líderes

```bash
lerobot-calibrate \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

### 2.4 Procedimento de calibração

:::warning

1. Siga as instruções para calibrar os braços esquerdo e direito em sequência.
2. Se já houver uma calibração, pressione Enter para reutilizá-la ou digite `c` e pressione Enter para recalibrar.
3. Quando solicitado a posicionar o braço manualmente no zero, mova todo o braço em calibração para a posição zero especificada, feche completamente a garra vazia e confirme.
4. A calibração do seguidor redefine as posições zero de todos os motores de todo o braço seguidor, não apenas da garra. Não confirme a definição do zero em uma posição arbitrária.

Sair da calibração não redefine automaticamente os braços. Por padrão, os arquivos de calibração são armazenados em `~/.cache/huggingface/lerobot/calibration/`, com subdiretórios para os tipos de dispositivo correspondentes e `_left` ou `_right` acrescentado ao ID de cada lado. Verifique novamente a calibração após substituir um braço físico ou alterar as posições zero dos motores.

:::

## 3. Teleoperação bimanual

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 3.1 Teleopere dois braços RS

```bash
lerobot-teleoperate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1 \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

</TabItem>
<TabItem value="dm" label="DM">

### 3.2 Teleopere dois braços DM: serial Damiao

```bash
lerobot-teleoperate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1 \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

</TabItem>
</Tabs>

## 4. Coleta de dados

Verifique se a teleoperação funciona antes de executar os comandos de gravação. Os exemplos gravam dois episódios de 20 segundos para verificar o fluxo de dados. Substitua `dataset.single_task` pela tarefa que você realmente demonstrar.

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 4.1 Dois braços RS: gravação com três câmeras

```bash
lerobot-record \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1 \
    --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1 \
    --dataset.repo_id=seeed_rebot/test \
    --dataset.single_task="pick the cube" \
    --dataset.fps=30 \
    --dataset.num_episodes=2 \
    --dataset.episode_time_s=20 \
    --dataset.reset_time_s=10 \
    --dataset.push_to_hub=false \
    --display_data=false
```

</TabItem>
<TabItem value="dm" label="DM">

### 4.2 Dois braços DM: serial Damiao e gravação com três câmeras

```bash
lerobot-record \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1 \
    --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1 \
    --dataset.repo_id=seeed_rebot/test \
    --dataset.single_task="pick the cube" \
    --dataset.fps=30 \
    --dataset.num_episodes=2 \
    --dataset.episode_time_s=20 \
    --dataset.reset_time_s=10 \
    --dataset.push_to_hub=false \
    --display_data=false
```

</TabItem>
</Tabs>

## 5. Treinamento e avaliação

:::note

Esta seção mantém os métodos de treinamento do reBot-RS com LeRobot e adapta a avaliação, a teleoperação opcional e o cliente de inferência assíncrona à configuração bimanual RS acima. Use um modelo treinado com seu conjunto de dados bimanual e mantenha os IDs de calibração, os nomes das câmeras, a resolução e a taxa de quadros consistentes com a gravação. Substitua os nomes dos conjuntos de dados, as descrições das tarefas e os caminhos dos modelos pelos seus valores reais. Este ambiente bimanual usa `trackio.enable`; adapte a configuração `wandb.enable` do tutorial original à versão instalada.

:::

<Tabs>
<TabItem value="act" label="ACT">

Consulte o tutorial oficial [ACT](https://huggingface.co/docs/lerobot/act)

**Treinamento**

Para treinar uma política que controle seu robô, use o script `python -m lerobot.scripts.train`. Alguns parâmetros são obrigatórios. Veja um exemplo de comando:

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --steps=300000
```

**Se quiser treinar com um conjunto de dados local, certifique-se de que o `repo_id` corresponda ao nome usado durante a coleta de dados e adicione `--policy.push_to_hub=false`.**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

Se você estiver usando uma GPU da série RTX 50, precisará adicionar `--dataset.video_backend=pyav` para contornar a ausência de APIs na versão de prévia do torchvision. O comando de treinamento fica assim:

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

Explicação do comando

- **Especificação do conjunto de dados**: Fornecemos o conjunto de dados por meio do parâmetro `--dataset.repo_id=${HF_USER}/rebot_test`.
- **Etapas de treinamento**: Modificamos o número de etapas de treinamento usando `--steps=300000`. O algoritmo usa 800000 etapas por padrão; ajuste conforme a dificuldade da sua tarefa. Em caso de dúvida, você pode definir um valor maior, pois pontos de verificação são gerados durante o treinamento e a avaliação pode ser retomada a partir de qualquer um deles.
- **Tipo de política**: Fornecemos a política com `policy.type=act`. Da mesma forma, você pode alternar entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`]. Isso carregará a configuração de `configuration_act.py`. É importante destacar que essa política se adaptará automaticamente aos estados dos motores, às ações dos motores e ao número de câmeras do seu robô, pois essas informações já estão armazenadas no seu conjunto de dados.
- **Seleção do dispositivo**: Fornecemos `policy.device=cuda` porque estamos treinando em uma GPU Nvidia, mas você pode usar `policy.device=mps` para treinar em um Apple Silicon.
- **Ferramenta de visualização**: Fornecemos `wandb.enable=true` para visualizar gráficos de treinamento usando [Weights and Biases](https://docs.wandb.ai/quickstart). Isso é opcional, mas, se você usar a ferramenta, certifique-se de ter feito login executando `wandb login`.

**Avaliação**

Você pode usar a função `record` de [`lerobot/record.py`](https://github.com/huggingface/lerobot/blob/main/lerobot/record.py), mas com um ponto de verificação da política como entrada. Por exemplo, execute este comando para gravar 10 episódios de avaliação:

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=seeed/eval_test123 \
  --dataset.single_task="Put lego brick into the transparent box" \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model
```

1. O parâmetro `--policy.path` indica o caminho para o arquivo de pesos resultante do treinamento da sua política (por exemplo, `outputs/train/act_rebot_test/checkpoints/last/pretrained_model`). Se você enviar o arquivo de pesos resultante do treinamento do modelo para o Hub, também poderá usar o repositório do modelo (por exemplo, `${HF_USER}/act_rebot_test`).
2. O nome do conjunto de dados `dataset.repo_id` começa com `eval_`. Essa operação gravará separadamente vídeos e dados durante a avaliação, que serão salvos na pasta cujo nome começa com `eval_`, como `seeed/eval_test123`.
3. Se você encontrar `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` durante a fase de avaliação, exclua primeiro a pasta cujo nome começa com `eval_` e execute o programa novamente.
4. Ao encontrar `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, observe que palavras-chave como `top`, `left_wrist` e `right_wrist` no parâmetro `--robot.cameras` devem corresponder exatamente às usadas na coleta do conjunto de dados.

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

Consulte o tutorial oficial [SmolVLA](https://huggingface.co/docs/lerobot/smolvla).

SmolVLA é um **modelo fundamental leve para robôs** fornecido pela Hugging Face. Ele foi projetado para permitir que você use seu próprio conjunto de dados LeRobot gravado e **faça um ajuste fino rapidamente** para obter resultados em robôs reais.

Em resumo, suas entradas e saídas são:

- Entrada: imagens de várias câmeras + estado atual do robô (sensores, articulações etc.) + uma instrução de tarefa em linguagem natural
- Saída: um bloco contínuo de ações para acionar o braço robótico e executar a tarefa

```bash
pip install -e ".[smolvla]"
```

**Coleta de conjuntos de dados (recomendado)**

SmolVLA é um "modelo fundamental". Para obter um bom desempenho na sua bancada, com suas câmeras, garra e objetos, normalmente é necessário fazer o ajuste fino com seus próprios dados.

- Comece com aproximadamente 50 episódios (uma quantidade muito pequena pode prejudicar o aprendizado e a generalização).
- Se sua tarefa tiver "variáveis" (por exemplo, diferentes posições de cubos na mesa), garanta que cada variação tenha demonstrações suficientes:
  - Exemplo: 5 posições × 10 episódios cada = 50 episódios
- Experiência: Gravar apenas 25 episódios geralmente é insuficiente. Tanto a qualidade quanto a quantidade dos dados são importantes.

**Treinamento**

Use `smolvla_base` (o modelo pré-treinado de 450 milhões de parâmetros) como ponto de partida e faça o ajuste fino com seu conjunto de dados. O exemplo oficial treina por 20 mil etapas; em uma única A100, isso leva cerca de 4 horas (apenas como referência; o tempo real varia conforme o hardware).

Se você não tiver uma GPU disponível, considere treinar usando um notebook do Colab (consulte o tutorial oficial).

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --dataset.repo_id=${HF_USER}/mydataset \
  --batch_size=64 \
  --steps=20000 \
  --output_dir=outputs/train/my_smolvla \
  --job_name=my_smolvla_training \
  --policy.device=cuda \
  --wandb.enable=true
```

Dicas:

- Se a memória se esgotar, reduza primeiro `--batch_size`. Quando o treinamento funcionar, aumente-o gradualmente.
- Para consultar os parâmetros disponíveis: `lerobot-train --help`

**Avaliação**

A fase de avaliação carrega seu modelo ajustado, permite que o robô execute a tarefa e registra o processo de avaliação como um novo conjunto de dados (para revisar vídeos e analisar resultados).

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.id=bi_follower \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --dataset.single_task="Grasp a lego block and put it in the bin." \
  --dataset.repo_id=${HF_USER}/eval_DATASET_NAME_test \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME
```

Como preencher os parâmetros:

- `--robot.left_arm_config.port` e `--robot.right_arm_config.port`: use as interfaces CAN dos seguidores RS esquerdo e direito, `can0` e `can1` neste guia.
- `--robot.id`: O ID do seu robô (deve corresponder ao usado durante a calibração e a gravação).
- `--robot.cameras`: Altere para o `index_or_path` real da sua câmera e garanta que as chaves das câmeras (por exemplo, `top`, `left_wrist`, `right_wrist`) correspondam exatamente às usadas na gravação do conjunto de dados.
- `--dataset.single_task`: Deve corresponder à descrição da tarefa usada na gravação do conjunto de dados.
- `--dataset.repo_id`: O nome do conjunto de dados de saída da avaliação; se você estiver conectado à Hugging Face, ele será criado e enviado na sua conta.
- `--policy.path`:
  - Se o modelo for local: preencha o caminho dos pesos no diretório de saída do treinamento (por exemplo, `outputs/train/my_smolvla/checkpoints/last/pretrained_model`)
  - Se o modelo estiver no Hub: preencha `${HF_USER}/FINETUNE_MODEL_NAME`

Opcional: Se você quiser "teleoperar manualmente para ajustar" entre os episódios de avaliação, poderá adicionar a teleoperação (preencha de acordo com seu dispositivo e sua configuração):

```bash
--teleop.type=bi_seeed_102_leader \
--teleop.left_arm_config.port=/dev/ttyUSB0 \
--teleop.right_arm_config.port=/dev/ttyUSB1 \
--teleop.id=bi_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

Consulte o tutorial oficial [Pi0](https://huggingface.co/docs/lerobot/pi0).

π₀ (Pi0) é um modelo de **visão, linguagem e ação** proposto pela Physical Intelligence para um controle mais "geral" de robôs. Você pode entendê-lo assim: ele consegue tanto ver imagens de câmeras quanto compreender uma instrução em linguagem natural e, em seguida, gerar ações para controlar o braço robótico.

Usá-lo no LeRobot é simples: basta definir o tipo de política como `--policy.type=pi0` durante o treinamento (não é necessário repetir os conceitos gerais de treinamento e avaliação abordados na seção ACT).

```bash
pip install -e ".[pi]"
```

:::tip
Se você estiver usando uma versão mais antiga do LeRobot (por exemplo, 0.4.0), talvez seja necessário instalar a dependência `pi` a partir do código-fonte no GitHub (a documentação oficial corrigirá isso em uma atualização posterior):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Treinamento**

```bash
lerobot-train \
  --policy.type=pi0 \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --job_name=pi0_training \
  --output_dir=outputs/pi0_training \
  --policy.pretrained_path=lerobot/pi0_base \
  --policy.repo_id=${HF_USER}/my_pi0_policy \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --wandb.enable=false
```

Parâmetros comuns (apenas os específicos do Pi0 ou os ajustados com mais frequência):

- `--policy.pretrained_path=lerobot/pi0_base`: Modelo base. A documentação oficial também disponibiliza `lerobot/pi0_libero` (versão voltada ao conjunto de dados Libero); você pode experimentar a troca conforme sua tarefa.
- `--policy.compile_model=true`: Ativa a otimização por compilação; o treinamento pode ser mais rápido (a primeira compilação é mais lenta).
- `--policy.gradient_checkpointing=true`: Economiza bastante VRAM, sendo adequado quando ela é limitada.
- `--policy.dtype=bfloat16`: Precisão mista, mais favorável à velocidade e ao uso de VRAM (recomendado quando o hardware oferece suporte).
- `--policy.train_expert_only=true` (técnica para economizar VRAM): Congela a parte do modelo grande (VLM) e treina apenas o "especialista em ações" e as camadas de projeção; economiza mais VRAM, mas a capacidade de treinamento é mais limitada, sendo adequado para começar ou fazer experimentos rápidos com poucos dados.

**Avaliação**

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi0_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

Consulte o tutorial oficial [Pi0.5](https://huggingface.co/docs/lerobot/pi05).

π₀.₅ (Pi0.5) também é um modelo de **visão, linguagem e ação** proposto pela Physical Intelligence, que pode ser entendido como uma "versão aprimorada" do π₀, com foco em uma maior capacidade de **generalização em ambientes abertos**: além de apresentar bom desempenho em cenários fixos vistos durante o treinamento, ele também conclui tarefas com mais confiabilidade em novos cômodos, com novos objetos e em novas disposições.

A "generalização" abordada pode ser dividida aproximadamente em três níveis (exemplos para facilitar a compreensão):

- **Camada física**: Pegar uma colher ou um prato desconhecido sabendo como segurá-lo (pelo cabo ou pela borda) e operar em ambientes desorganizados.
- **Camada semântica**: Entender "onde colocar as coisas / qual ferramenta usar", por exemplo, sapatos devem ficar na sapateira e roupas no cesto de roupa suja.
- **Camada ambiental**: Adaptar-se a cenários "desorganizados" mais realistas, como residências, escritórios, hospitais etc.

Para usá-lo no LeRobot, basta definir o tipo de política como `--policy.type=pi05`.

```bash
pip install -e ".[pi]"
```

:::tip
Se você estiver usando uma versão mais antiga do LeRobot (por exemplo, 0.4.0), talvez seja necessário instalar a dependência `pi` a partir do código-fonte no GitHub (a documentação oficial corrigirá isso em uma atualização posterior):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Treinamento**

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=pi05 \
  --output_dir=outputs/pi05_training \
  --job_name=pi05_training \
  --policy.repo_id=${HF_USER}/my_pi05_policy \
  --policy.pretrained_path=lerobot/pi05_base \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --wandb.enable=false
```

Parâmetros comuns (relacionados ao Pi0.5):

- `--policy.pretrained_path=lerobot/pi05_base`: Modelo base. A versão oficial também disponibiliza `lerobot/pi05_libero`.
- `--policy.train_expert_only=true` (técnica para economizar VRAM): Congela a parte do modelo grande (VLM) e treina apenas o "especialista em ações" e as camadas de projeção.
- `--policy.normalization_mapping=...`: Se as estatísticas de normalização do seu conjunto de dados não corresponderem ou estiverem ausentes, você poderá usar esse mapeamento para impor um método de normalização.

Se o seu conjunto de dados não tiver estatísticas de quantis (exigidas por algumas versões ou formatos), a versão oficial também disponibiliza um script de conversão: complete ou converta as estatísticas do conjunto de dados antes do treinamento (consulte a documentação oficial para obter detalhes).

**Avaliação**

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi05_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

Consulte o tutorial oficial [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 é um modelo de base aberto fornecido pela NVIDIA para raciocínio e aprendizado de habilidades mais gerais em robôs. É um modelo **compatível com diferentes configurações físicas de robôs**: ele pode receber entradas multimodais, como **linguagem** e **imagens**, e executar tarefas de manipulação em diferentes ambientes.

Para usá-lo no LeRobot, é essencial definir o tipo de política como `--policy.type=groot`. Observação: atualmente, o GR00T N1.5 tem requisitos de ambiente mais exigentes (depende do FlashAttention e requer uma GPU com CUDA). Recomenda-se fazer o ACT ou o Pi0 funcionar primeiro antes de experimentar o GR00T.

**Instalação (importante)**

De acordo com a documentação oficial, o GR00T N1.5 requer **flash-attn** para funcionar e só pode ser usado em **dispositivos compatíveis com CUDA**.

Etapas recomendadas (execute na ordem):

1. Primeiro, configure o ambiente básico (Python, CUDA, drivers etc.) seguindo o guia de instalação. **Não instale `lerobot` nesta etapa**.
2. Instale o PyTorch (faixa de versões conforme os requisitos oficiais):

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
Se você estiver usando a série RTX 50, precisará de: Python=3.10, CUDA=12.8, Torch=2.7.1

```bash
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128
```

:::

3. Instale a dependência do flash-attn e o próprio flash-attn:

```bash
pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"
```

:::tip
Se você estiver usando a série RTX 50, precisará de: flash_attn=2.8.0

```bash
pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation
```

:::

4. Instale a dependência groot do LeRobot:

```bash
pip install "lerobot[groot]"
```

:::tip
Se a instalação do flash-attn falhar, geralmente isso está relacionado a (1) incompatibilidade entre as versões do PyTorch e do CUDA, (2) dependências de compilação ausentes ou (3) um ambiente muito recente ou muito antigo. Nesse caso, consulte primeiro a documentação oficial do GR00T e o guia de instalação do PyTorch.
:::

**Treinamento (ajuste fino)**

A versão oficial fornece um exemplo de treinamento com várias GPUs (`accelerate launch --multi_gpu ...`). Se você tiver apenas uma GPU, também poderá tentar executá-lo primeiro no modo de processo único (consulte a documentação oficial para obter detalhes sobre suporte e parâmetros).

Várias GPUs (as variáveis precisam ser substituídas):

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=$NUM_GPUS \
  $(which lerobot-train) \
  --output_dir=$OUTPUT_DIR \
  --save_checkpoint=true \
  --batch_size=$BATCH_SIZE \
  --steps=$NUM_STEPS \
  --save_freq=$SAVE_FREQ \
  --log_freq=$LOG_FREQ \
  --policy.push_to_hub=true \
  --policy.type=groot \
  --policy.repo_id=$REPO_ID \
  --policy.tune_diffusion_model=false \
  --dataset.repo_id=$DATASET_ID \
  --wandb.enable=true \
  --wandb.disable_artifact=true \
  --job_name=$JOB_NAME
```

Explicação dos parâmetros (os mais modificados):

- `--dataset.repo_id`: Seu conjunto de dados de treinamento (`username/dataset_name` no Hub ou o `repo_id` correspondente no cache local).
- `--output_dir`: Diretório de saída do treinamento (os pesos e pontos de verificação serão armazenados aqui).
- `--steps`, `--batch_size`: Etapas de treinamento e tamanho do lote. Modelos grandes são sensíveis à quantidade de VRAM; se não funcionar, reduza primeiro `batch_size`.
- `--policy.repo_id`: Se quiser enviar o modelo para o Hub, informe o nome do repositório de modelo que deseja criar.

**Avaliação (execução no robô)**

Após o treinamento, você pode usar `lerobot-record` para avaliação e gravação, assim como em outras políticas. Para usuários do reBot B601-RS bimanual, consulte o seguinte comando:

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=true \
  --dataset.repo_id=${HF_USER}/eval_groot_rebot \
  --dataset.num_episodes=10 \
  --dataset.single_task="Grab the black cube and put it in the box" \
  --policy.path=${HF_USER}/groot-rebot \
  --dataset.episode_time_s=30 \
  --dataset.reset_time_s=10
```

Licença: Este modelo segue a licença Apache 2.0 (em conformidade com o repositório original do GR00T).

</TabItem>

<TabItem value="peft" label="PEFT (opcional)">

PEFT (ajuste fino eficiente em parâmetros) é um conjunto de métodos e ferramentas de "adaptação eficiente em parâmetros" para adaptar grandes modelos pré-treinados a novas tarefas **sem atualizar todos os parâmetros do modelo**. Para as políticas pré-treinadas do LeRobot (por exemplo, SmolVLA, π₀ etc.), normalmente é possível treinar apenas um pequeno número de parâmetros de "adaptadores" (por exemplo, LoRA) para obter resultados próximos aos do ajuste fino completo, reduzindo o uso de VRAM e o custo de treinamento.

**Instalação**

Instale a dependência opcional `peft` do LeRobot para usar parâmetros relacionados ao PEFT:

```bash
# Method 1: Source installation (in the lerobot root directory)
pip install -e ".[peft]"
```

```bash
# Method 2: pip installation
pip install "lerobot[peft]"
```

Para conhecer mais métodos de adaptação e explicações dos conceitos, consulte a documentação oficial:
[🤗 Documentação do PEFT](https://huggingface.co/docs/peft/index)

**Exemplo: ajuste fino do SmolVLA com LoRA (subtarefa libero_spatial do Libero)**

O exemplo a seguir mostra como realizar o ajuste fino com LoRA de `lerobot/smolvla_base` no conjunto de dados `HuggingFaceVLA/libero`. Os nomes dos parâmetros são baseados na versão atual do LeRobot; consulte também `lerobot-train --help`.

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --policy.repo_id=${HF_USER}/my_libero_smolvla_peft \
  --dataset.repo_id=HuggingFaceVLA/libero \
  --env.type=libero \
  --env.task=libero_spatial \
  --output_dir=outputs/train/my_libero_smolvla_peft \
  --job_name=my_libero_smolvla_peft \
  --policy.device=cuda \
  --steps=10000 \
  --batch_size=32 \
  --optimizer.lr=1e-3 \
  --peft.method_type=LORA \
  --peft.r=64
```

**Principais parâmetros do PEFT**

- `--peft.method_type`: Seleciona o método PEFT. LoRA (adaptador de baixo posto) é um dos métodos mais usados.
- `--peft.r`: Posto do LoRA. Em geral, um posto maior significa maior capacidade expressiva, mas também mais parâmetros e uso de VRAM.

**Especificação das camadas para injetar LoRA (opcional)**

Por padrão, o PEFT normalmente injeta LoRA nas camadas de projeção mais importantes do modelo (por exemplo, `q_proj`, `v_proj` etc. da atenção) e também pode abranger camadas de projeção relacionadas a estados e ações. Se precisar direcionar outras camadas, use `--peft.target_modules` para especificá-las.

Padrões comuns incluem:

1) Por lista de sufixos de nomes de módulos (exemplo):

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) Usando uma expressão regular (exemplo, ajuste de acordo com os nomes reais dos módulos):

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**Especificação de determinadas camadas para treinamento completo (opcional)**

Se quiser que determinados módulos sejam "treinados integralmente" (em vez de apenas injetar LoRA), use `--peft.full_training_modules` para especificá-los. Por exemplo, treine integralmente apenas `state_proj`:

```bash
--peft.full_training_modules="['state_proj']"
```

**Recomendações de taxa de aprendizado (valores empíricos)**

A taxa de aprendizado do LoRA normalmente pode ser uma ordem de grandeza maior que a do ajuste fino completo (experiência comum: ~10x). Por exemplo, o ajuste fino completo geralmente usa `1e-4`, enquanto o LoRA pode começar em `1e-3`; se a redução da taxa de aprendizado (agendador) estiver ativada, a taxa final também costuma ser definida em torno de `1e-4` como referência.

</TabItem>

<TabItem value="multi-gpu" label="Multi-GPU (opcional)">

**1. Etapas de treinamento**

**Método um: treinamento com múltiplas GPUs por argumentos de linha de comando**

Primeiro, instale o sistema de aceleração de treinamento no seu ambiente lerobot:

```bash
pip install accelerate
```

Em seguida, execute o comando a seguir para iniciar o treinamento com múltiplas GPUs:

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=2 \
  $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

Explicação dos principais parâmetros do Accelerate:

- `--multi_gpu`: Ativa o treinamento com múltiplas GPUs
- `--num_processes=2`: Número de GPUs a usar (geralmente igual ao número de GPUs)
- `--mixed_precision=fp16`: Usa precisão mista fp16 (ou bf16, se o hardware for compatível)

Observe que **bf16 requer suporte de hardware** e não está disponível em todas as GPUs.

| Tipo de precisão | Suporte de hardware |
| -- | -- |
| fp16 | Compatível com quase todas as GPUs NVIDIA |
| bf16 | Compatível apenas com GPUs mais recentes (arquitetura Ampere e posteriores) |

Se sua GPU não for compatível com bf16, escolha fp16 na configuração do Accelerate ou especifique fp16 explicitamente na linha de comando.

**Método dois: uso de um arquivo de configuração do Accelerate (opcional)**

Se você realiza treinamentos com múltiplas GPUs com frequência, pode salvar a configuração de treinamento acima para evitar a entrada repetitiva na linha de comando.

> **Dica**: Se você não entender esta seção ou quiser apenas começar rapidamente,
> **pode ignorá-la e usar o método um (argumentos de linha de comando).**

O objetivo de `accelerate config` é:

**Salvar seu ambiente de hardware (quantidade de GPUs, precisão mista etc.) como um arquivo de configuração,
para que você não precise preencher esses parâmetros repetidamente ao executar `accelerate launch` no futuro.**

Isso não altera nenhuma lógica de treinamento do LeRobot; apenas reduz a entrada repetitiva de parâmetros.

Se você **usa múltiplas GPUs apenas ocasionalmente** ou esta é sua primeira tentativa, **não há problema em não usá-lo**.

---

Execute:

```bash
accelerate config
```

No processo de configuração interativa, para o cenário comum de múltiplas GPUs em uma única máquina, você pode selecionar as seguintes opções:

- Ambiente de computação: Esta máquina
- Número de máquinas: 1
- Número de processos: Número de GPUs a usar (geralmente igual ao número de GPUs)
- IDs das GPUs a usar: Pressione Enter diretamente (significa usar todas as GPUs)
- Precisão mista:
  - Prefira fp16
  - Se confirmar que a GPU é compatível com bf16, você também pode escolher bf16

Após a configuração, você pode treinar com:

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

**Impacto do treinamento com múltiplas GPUs nos parâmetros de treinamento e estratégias de ajuste**

O LeRobot não ajusta automaticamente a taxa de aprendizado nem as etapas de treinamento com base no número de GPUs, para evitar alterações no comportamento do treinamento sem o conhecimento do usuário. Isso difere de outros frameworks de treinamento distribuído comumente usados.

Se quiser **ajustar os hiperparâmetros para treinamento com múltiplas GPUs**, você precisará fazê-lo manualmente seguindo estas etapas.

**Impacto nas etapas e estratégia de ajuste**

Como o uso de múltiplas GPUs aumenta o tamanho efetivo do lote (batch_size × num_gpus):

(Para entender intuitivamente: se o treinamento fosse uma caminhada, uma GPU daria um passo de um metro, enquanto duas GPUs dariam um passo de dois metros. Para percorrer a mesma distância (total de dados aprendidos pelo modelo), o treinamento com duas GPUs deve reduzir as etapas pela metade. Da mesma forma, n GPUs = 1/n.)

Portanto, ao treinar com múltiplas GPUs, você deve reduzir adequadamente o número de etapas de treinamento.

Treinamento com uma GPU:

- batch_size = 8
- steps = 100000

Treinamento com duas GPUs (o tamanho efetivo do lote passa a ser 16):

- batch_size, se ainda estiver definido como 8
- steps pode ser reduzido para 50000

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

**Impacto na taxa de aprendizado e estratégia de ajuste**

Ao usar múltiplas GPUs, cada atualização de etapa usa mais amostras.

Se quiser manter a "velocidade de aprendizado" do modelo semelhante à de uma única GPU,
normalmente será necessário aumentar a taxa de aprendizado proporcionalmente ao número de GPUs.

- Nova taxa de aprendizado = taxa de aprendizado com uma GPU × número de GPUs

Por exemplo:

Se a taxa de aprendizado com uma GPU (optimizer.lr) for 1e-4,
ao usar 2 GPUs, você poderá alterá-la para 2e-4:

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

Observação:

Estas não são regras obrigatórias, mas boas práticas comuns.

Se não souber como ajustar, você também pode:

- Manter a taxa de aprendizado inalterada
- Manter as etapas de treinamento inalteradas

Desde que o processo de treinamento seja estável, os resultados ainda poderão ser usados.

Para configurações mais avançadas e solução de problemas, consulte a documentação do [Accelerate](https://huggingface.co/docs/accelerate/index). Se quiser saber mais sobre treinamento com um grande número de GPUs, confira este excelente guia: [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook).
</TabItem>

<TabItem value="async-inference" label="Inferência assíncrona (opcional)">

Sem inferência assíncrona, o fluxo de controle do LeRobot pode ser entendido como uma inferência sequencial/síncrona convencional: a política prevê um bloco de ações, executa-o e aguarda a próxima previsão. Em modelos maiores, isso pode causar pausas perceptíveis enquanto o robô aguarda novos blocos de ações. O objetivo da inferência assíncrona é permitir que o robô execute o bloco de ações atual enquanto calcula antecipadamente o próximo, reduzindo o tempo ocioso e melhorando a capacidade de resposta. A inferência assíncrona se aplica às políticas compatíveis com o LeRobot que produzem blocos de ações, como ACT, OpenVLA, Pi0 e SmolVLA. Como a inferência e o controle real são desacoplados, a inferência assíncrona também permite usar máquinas mais potentes remotamente para a inferência do robô.

Você pode saber mais sobre inferência assíncrona nesta [publicação do blog](https://huggingface.co/blog/async-robot-inference) da Hugging Face.

Vamos apresentar alguns conceitos básicos:

- **Cliente**: Conecta-se ao braço robótico e às câmeras, coleta observações (imagens, pose do robô etc.) e as envia ao servidor; também recebe blocos de ações do servidor e os executa em ordem.
- **Servidor**: O dispositivo que fornece capacidade de processamento. Recebe dados das câmeras e do robô, infere (calcula) blocos de ações e os envia de volta ao cliente. Pode ser o mesmo dispositivo conectado ao robô e às câmeras, outro computador na mesma rede local ou um servidor na nuvem.
- **Bloco de ações**: Uma série de comandos de ação do braço robótico, produzida pela política por meio de inferência no servidor.
- **Inferência síncrona**: Prevê um bloco e executa um bloco; o robô terá intervalos ociosos enquanto aguarda a inferência do próximo bloco. Quando o modelo é maior e a capacidade de processamento é insuficiente, o intervalo de inferência é significativo — o braço se move, pausa (inferência) e depois se move novamente.
- **Inferência assíncrona**: Diferentemente da inferência síncrona, enquanto o robô executa o bloco atual, o servidor já está calculando o próximo; as partes sobrepostas são agregadas para um controle mais responsivo.

**Três cenários de implantação de inferência assíncrona**

**1. Implantação em uma única máquina**

O robô, as câmeras, o cliente e o servidor estão todos no mesmo dispositivo.
Este é o caso mais simples: o servidor escuta em 127.0.0.1, e o cliente também se conecta a 127.0.0.1:porta. Os exemplos de comandos na documentação oficial seguem esse cenário.

**2. Implantação em LAN**

O robô e as câmeras se conectam a um dispositivo leve, e o servidor de política é executado em outro dispositivo com maior capacidade de processamento na mesma LAN.
Nesse caso, o servidor deve escutar em um endereço acessível a outras máquinas, e o cliente deve se conectar ao IP do servidor na LAN, não a 127.0.0.1.

**3. Implantação entre redes / na nuvem**

O servidor de política é executado em um host na nuvem acessível publicamente, e o cliente se conecta por uma rede pública.
Essa abordagem permite aproveitar GPUs mais potentes em hosts na nuvem. Com boas condições de rede, o tempo de ida e volta (latência de rede) pode ser relativamente pequeno em comparação com o tempo de inferência, mas isso depende do seu ambiente de rede.

> Nota de segurança: O pipeline de inferência assíncrona do LeRobot apresenta riscos relacionados ao gRPC sem autenticação e à desserialização com pickle. Se o servidor hospedar informações ou serviços importantes, não é recomendável expor o serviço diretamente à internet pública ao implantá-lo em uma rede pública. Uma abordagem mais segura é usar VPN, tunelamento SSH ou, no mínimo, restringir os IPs de origem dos grupos de segurança ao IP público do cliente.

**Iniciando a implantação de inferência assíncrona**

**Etapa 1: Configuração do ambiente**

Primeiro, instale as dependências adicionais necessárias para a inferência assíncrona usando pip. Tanto o cliente quanto o servidor precisam ter o lerobot instalado com a dependência adicional:

```bash
pip install -e ".[async]"
```

**Etapa 2: Configuração e verificação da rede**

**1. Problemas de proxy**

Se o terminal tiver variáveis de ambiente de proxy configuradas e ocorrerem problemas de conexão, você poderá desativá-las temporariamente:

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

Nota: O comando acima afeta apenas a sessão atual do terminal. Se você abrir uma nova janela de terminal, precisará executá-lo novamente.

**2. Permitir portas no firewall / nos grupos de segurança**

- Implantação em uma única máquina: Geralmente, esta etapa pode ser ignorada.
- Implantação em LAN: É necessário permitir a porta de escuta no servidor.
  Exemplo de como permitir uma porta de escuta na LAN (execute no servidor):

```bash
sudo ufw allow 8080/tcp
```

- Implantação na nuvem: É necessário permitir a porta no grupo de segurança do servidor na nuvem e, idealmente, restringir os IPs de origem.

Se estiver executando em um servidor na nuvem:
Permita a porta 8080 no grupo de segurança na página de gerenciamento do servidor ou use outra porta já permitida. Os métodos variam conforme o provedor de nuvem.

**3. Confirmar o endereço IP**

Na implantação em uma única máquina, esta etapa pode ser ignorada (o IP é sempre 127.0.0.1).

**4. Teste de conexão**

- Implantação em uma única máquina: Ignore esta etapa.
- Implantação em LAN / na nuvem: É recomendável testar se o cliente consegue acessar a porta do servidor:

```bash
nc -vz <LAN_IP_address> 8080
```

```bash
nc -vz <server_public_IP> 8080
```

**Etapa 3: Iniciar o serviço**

**Cenário A: Implantação em uma única máquina**

Inicie o serviço local em um terminal:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=127.0.0.1:8080
```

Após a inicialização bem-sucedida, mantenha esse terminal aberto e abra um novo terminal para executar outros comandos.

**Cenário B: Implantação em LAN**

Execute no servidor:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

Quando o cliente se conectar, `--server_address` deve usar o endereço IP do servidor na LAN: `<LAN_IP_address>:8080`.

**Cenário C: Implantação em servidor na nuvem**

Execute no servidor:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

Quando o cliente se conectar, `--server_address` deve usar o endereço IP público do servidor: `<server_public_IP>:8080`.

**Etapa 4: Escolher os parâmetros de inferência**

Execute no cliente:

```bash
python -m lerobot.async_inference.robot_client \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --server_address=127.0.0.1:8080 \
  --actions_per_chunk=50 \
  --chunk_size_threshold=0.5 \
  --fixed_update_fps=30 \
  --visualize_action_queue=false
```

Explicação dos principais parâmetros:

- `--server_address`: Endereço do servidor. Use `127.0.0.1:port` para uma única máquina e o IP do servidor para LAN/nuvem.
- `--actions_per_chunk`: Tamanho de cada bloco de ações (número de ações). Valores maiores significam menor frequência de inferência, mas resultados mais estáveis por inferência; valores menores significam movimentos mais suaves, mas maior carga de inferência no servidor.
- `--chunk_size_threshold`: Limite de mesclagem entre blocos de ações antigos e novos. Quando o bloco antigo é executado até essa proporção, começa a mesclagem com o novo bloco.
- `--fixed_update_fps`: Frequência de envio de comandos de controle, correspondente à suavidade do movimento do braço robótico.
- `--visualize_action_queue`: Define se o tamanho da fila de ações será visualizado durante a execução. Quando ativado, permite ver de forma mais intuitiva se a fila se esvazia com frequência, ajudando a ajustar actions_per_chunk e chunk_size_threshold.

**Etapa 5: Ajustar os parâmetros com base no comportamento do robô**

Na inferência assíncrona, há dois parâmetros adicionais que não estão presentes na inferência síncrona e precisam ser ajustados:

- `--actions_per_chunk`: Tamanho de cada bloco de ações. Se o movimento do robô estiver irregular ou aos solavancos, aumente esse valor; se a resposta do robô apresentar atraso perceptível, diminua-o.
- `--chunk_size_threshold`: Limite de mesclagem entre blocos de ações antigos e novos. Geralmente, comece testando com `0.5`.

A inferência assíncrona precisa manter um equilíbrio: a velocidade de geração de blocos de ações pelo servidor deve ser maior ou igual à velocidade de consumo pelo cliente. Caso contrário, a fila de ações ficará vazia e o robô começará a se mover aos solavancos (isso pode ser observado quando a curva de visualização da fila chega ao fundo).

</TabItem>
</Tabs>
