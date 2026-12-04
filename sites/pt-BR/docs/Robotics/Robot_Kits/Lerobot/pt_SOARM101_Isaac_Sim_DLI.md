---
title: Simulação e coleta de dados do SO-ARM101 com Isaac Sim DLI
description: Use o Isaac Sim 6.1 para executar a cena de classificação de frascos do SO-ARM101, teleoperar o robô, vincular um braço seguidor físico e coletar dados no formato LeRobot.
keywords:
  - SO-ARM101
  - Isaac Sim
  - NVIDIA DLI
  - LeRobot
slug: /soarm101_isaac_sim_dli
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/isaac%20sim/isaac_sim_dli.gif
last_update:
  date: 11/16/2026
  author: ZhuYuan
url: https://wiki.seeedstudio.com/pt-br/soarm101_isaac_sim_dli/
createdAt: '2026-11-16'
updatedAt: '2026-11-24'
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Coleta de dados do SO-ARM101 com Isaac Sim 6.1

<div className="rebot-page soarm-guide">

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/isaac%20sim/isaac_sim_dli.gif" width={800} height={500} style={{height: 'auto'}} alt="SO-ARM101 data collection demo in Isaac Sim" />
</div>

Use o Isaac Sim 6.1 para classificar frascos com o SO-ARM101, registrar dados no formato LeRobot e validar o treinamento ACT. Você pode usar o teclado, conectar um braço líder físico ou vincular um braço seguidor físico à simulação.

## Percurso de aprendizado recomendado

<div className="rebot-step-flow soarm-learning-path">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4><a href="#2-install-isaac-sim-61">Configure o ambiente</a></h4>
    <p>Instale o Isaac Sim, baixe os recursos da cena e configure o LeRobot.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4><a href="#5-connect-and-calibrate-the-so-arm101">Calibre os braços</a></h4>
    <p>Verifique as portas seriais e calibre os braços físicos que você usar.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4><a href="#6-start-teleoperation-and-collect-data">Teleopere e registre</a></h4>
    <p>Escolha um modo de controle e registre a tarefa de classificação de frascos.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4><a href="#7-inspect-visualize-and-replay-the-dataset">Inspecione e reproduza</a></h4>
    <p>Confira os fluxos das duas câmeras em relação às ações e reproduza um episódio.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">
    <h4><a href="#9-train-an-act-policy">Treine o ACT</a></h4>
    <p>Verifique o fluxo de treinamento com suas gravações.</p>
  </div>
</section>

</div>

## 1. Requisitos

:::warning
**Requisito de GPU.** Use uma GPU NVIDIA RTX com pelo menos 12 GB de VRAM, como a RTX 3080 de 12 GB ou a RTX 4070 Ti SUPER de 16 GB, e um driver recente.

O robô, as três visualizações de câmera e a simulação física são executados simultaneamente. Com 8 GB de VRAM, o renderizador padrão pode sobrecarregar o compositor da área de trabalho em poucos minutos. A tela pode congelar e deixar de responder ao mouse e ao teclado, exigindo uma reinicialização forçada. O Isaac Sim pode continuar em execução e gravando logs. Durante o desenvolvimento, um notebook com 8 GB travou duas vezes, mesmo com as medidas de mitigação integradas e `--single-viewport` ativadas. Use uma GPU com pelo menos 12 GB de VRAM para uma operação confiável.

Se sua GPU tiver 8 GB de VRAM, consulte a seção 10 para conhecer maneiras de reduzir a carga de renderização. O sistema ainda pode travar.
:::

| Item | Requisito |
| --- | --- |
| Sistema operacional | Ubuntu 22.04. O Isaac Sim 6.1 também é compatível com Ubuntu 24.04. |
| GPU e driver | NVIDIA RTX com pelo menos 12 GB de VRAM e um driver NVIDIA recente. |
| Software de simulação | Pacote independente do Isaac Sim 6.1. |
| Ambiente Python | Instale o [uv](https://docs.astral.sh/uv/getting-started/installation/) para criar o ambiente virtual Python 3.12. |
| Braços físicos | Conecte um braço líder SO-ARM101 via USB para teleoperação física. Conecte também um braço seguidor para o modo de seguidor físico. |

Use a seguinte estrutura de diretórios.

```text
~
├── isaacsim/                 # Isaac Sim 6.1 installation directory
└── rebot_lerobot/
    └── .venv/bin/python      # LeRobot virtual environment
```

## 2. Instale o Isaac Sim 6.1

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Extraia e instale</h4>

Baixe `isaac-sim-standalone-6.1.0-linux-x86_64.zip` (cerca de 12,4 GB) na [página de download da NVIDIA](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/download.html). Extraia-o para `~/isaacsim` e execute o script de pós-instalação.

```bash
unzip isaac-sim-standalone-6.1.0-linux-x86_64.zip -d ~/isaacsim
cd ~/isaacsim
./post_install.sh
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Verifique a compatibilidade</h4>

Execute o verificador de compatibilidade para confirmar que seu sistema atende aos requisitos.

```bash
./isaac-sim.compatibility_check.sh     # Expected output: System checking result: PASSED
```

  </div>
</section>

</div>

- Na primeira inicialização com `./isaac-sim.sh`, a compilação de shaders pode levar vários minutos.
- Se você instalou o Isaac Sim em outro local, defina `ISAACSIM_ROOT` como o diretório de instalação antes de iniciar a simulação. Consulte a seção 6.
- Os avisos sobre IOMMU, DLSS-RR e largura do link PCIe no log de inicialização não impedem a execução do tutorial.

## 3. Obtenha o código (Git LFS necessário)

:::warning
O robô, o suporte da câmera, a bancada, os frascos e o suporte de frascos usam recursos USD armazenados no Git LFS. Instale `git-lfs` antes de clonar para que o Isaac Sim possa carregar os recursos completos.
:::

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Clone o repositório e baixe os recursos</h4>

```bash
sudo apt update
sudo apt install -y git-lfs

cd ~
git clone https://github.com/Seeed-Projects/rebot-arm-dli-isaacsim.git
cd rebot-arm-dli-isaacsim
git lfs install
git lfs pull
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Verifique os arquivos USD</h4>

Verifique se os recursos foram baixados corretamente.

```bash
du -sh assets/
# Expected size: about 157 MB

head -c 8 assets/so101/SO-ARM101-USD-NO-CAMERA.usd
# Expected output: PXR-USDC. If you see version, run git lfs pull again.
```

  </div>
</section>

</div>

## 4. Configure o ambiente LeRobot

```bash
mkdir ~/rebot_lerobot
cd ~/rebot_lerobot
sudo apt update
sudo apt install -y ffmpeg

# Clone the repository
git clone https://github.com/Seeed-Projects/lerobot.git

# Create a virtual environment with Python 3.12
uv venv --python 3.12 .venv
source .venv/bin/activate

# Install LeRobot with the dataset and visualization extras
uv pip install -e "./lerobot[core_scripts,feetech,training]"

# Install the SO-ARM101 servo dependency
uv pip install feetech-servo-sdk
```

> Os extras `[dataset,viz]` instalam dependências como `datasets`, `Pillow`, `av` e `rerun`. Se essas dependências estiverem ausentes, a conversão de episódios falhará e o terminal exibirá `[dataset-error]`.

## 5. Conecte e calibre o SO-ARM101

Conecte o braço líder físico à alimentação e conecte seu cabo de dados USB. Execute `lerobot-find-port` para identificar as portas do líder e do seguidor. Os exemplos usam `/dev/ttyACM1` para o líder e `/dev/ttyACM0` para o seguidor. Substitua-os pelos caminhos reais das suas portas. Salve a calibração em `so101_leader` e `so101_follower` para corresponder aos IDs de dispositivo padrão do projeto.

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Calibre o braço líder

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM1 \
  --teleop.id=so101_leader
```

Quando solicitado, mova cada articulação até o ponto médio de sua amplitude e pressione Enter. Em seguida, mova cada articulação por toda a sua amplitude de movimento e pressione Enter novamente para salvar. Consulte a [demonstração de calibração do LeRobot SO-101](https://huggingface.co/docs/lerobot/so101#calibrate).

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Calibre o braço seguidor

Calibre o seguidor antes de vinculá-lo à simulação. Use o mesmo procedimento de ponto médio e amplitude completa e aguarde o comando salvar a calibração e encerrar.

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=so101_follower
```

  </div>
</section>

</div>

## 6. Inicie a teleoperação e colete dados

Abra o diretório do projeto. Se o Isaac Sim estiver instalado em outro local, execute `export ISAACSIM_ROOT=/path/to/isaacsim` no terminal atual.

```bash
cd ~/rebot-arm-dli-isaacsim
```

### Escolha um modo de teleoperação

<Tabs>
<TabItem value="leader" label="Líder físico">

Use o líder físico para controlar o braço simulado. O status `src=LEADER` indica que a simulação está seguindo o líder.

```bash
./run_so101.sh --leader-port /dev/ttyACM1 --no-follower
```

</TabItem>
<TabItem value="follower" label="Seguidor físico">

Para vincular o seguidor físico, primeiro coloque os dois braços físicos em posições semelhantes e execute o comando a seguir. O status `src=FOLLOWER` indica que a simulação está seguindo as posições medidas das articulações do seguidor.

```bash
./run_so101.sh --leader-port /dev/ttyACM1 --follower-port /dev/ttyACM0
```

</TabItem>
<TabItem value="keyboard" label="Teclado">

Para controlar o braço simulado sem um líder físico, inicie a simulação, clique na área de visualização 3D e pressione `Y` para entrar no modo de teclado.

```bash
./run_so101.sh --no-start-bridge
```

| Tecla | Ação no modo de teclado |
| --- | --- |
| `W` / `S` / `A` / `D` | Move o efetuador final para frente, para trás, para a esquerda ou para a direita |
| `↑` / `↓` | Eleva ou abaixa o efetuador final |
| `Q` / `E` | Gira o punho |
| `Z` / `C` | Ajusta a inclinação do efetuador final |
| `G` | Abre ou fecha a garra |
| `B` | Alterna entre passos de 5 mm e 15 mm |

</TabItem>
</Tabs>

### Grave a tarefa de organização dos frascos

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Reinicie a cena</h4>

Clique na janela de visualização da simulação e pressione `R` para reiniciar os três frascos e randomizar a cena novamente.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Inicie a gravação</h4>

Pressione `S` no modo líder ou `T` no modo de teclado para iniciar a gravação.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Organize os frascos</h4>

Coloque os três frascos na posição vertical no suporte, um de cada vez. À medida que a garra se aproxima de um frasco, a linha guia ajuda a avaliar a distância para a preensão. O terminal exibe `[GRASP]` e `[RELEASE]`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4>Salve o episódio</h4>

Pressione a tecla de gravação novamente para salvar o episódio. No modo líder, você também pode pressionar `C` para descartá-lo.

  </div>
</section>

</div>

O conjunto de dados é gravado em `~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side` com o ID `local/so101_vials_front_side` e o texto da tarefa `Put the three vials into the vial rack`. Cada gravação contém dados das articulações e da garra do SO-ARM101, além de imagens a 30 FPS das câmeras do punho e superior.

### Vistas das câmeras

| ![frontal](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_front.png) | ![lateral](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_side.png) | ![externa](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_external.png) |
| --- | --- | --- |
| Câmera do punho `front` (gravada) | Câmera lateral `side` (para visualização) | Câmera superior `external` (gravada) |

## 7. Inspecione, visualize e reproduza o conjunto de dados

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Verifique a sincronização de vídeo e ações

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-dataset-viz \
  --repo-id local/so101_vials_front_side \
  --root ~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side \
  --mode local \
  --episode-index 0
```

Verifique se os dois vídeos permanecem sincronizados com as ações e os estados. Procure quadros pretos, quadros congelados e objetos que obstruam a visão.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Reproduza as ações no Isaac Sim

No primeiro terminal, inicie o receptor da simulação.

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --no-start-bridge --no-recording --no-dr
```

Em um segundo terminal, reproduza o episódio 0. Adicione `--loop` para reprodução contínua.

```bash
source ~/rebot_lerobot/.venv/bin/activate
cd ~/rebot-arm-dli-isaacsim
PYTHONPATH=scripts python scripts/replay_episode_so101.py --episode 0
```

  </div>
</section>

</div>

## 8. Valide sem hardware

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Verifique o acompanhamento das articulações e a gravação</h4>

Os comandos a seguir usam um líder simulado para verificar o acompanhamento das articulações. O segundo comando também verifica as duas câmeras, a codificação H.264 e a saída do conjunto de dados LeRobot.

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --headless --test
./run_so101.sh --headless --test --test-recording
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Gere um conjunto de dados de teste separado</h4>

Para gerar duas gravações simuladas, execute o comando a seguir. O exemplo grava os dados de validação em um diretório separado das suas gravações regulares.

```bash
./run_so101.sh --headless --auto-record 2 \
  --dataset-root datasets/so101_vials_smoke_test \
  --repo-id local/so101_vials_smoke_test
```

  </div>
</section>

</div>

## 9. Treine uma política ACT

Execute 60 etapas de treinamento ACT com dados do diretório de gravações regulares para verificar o fluxo de treinamento. O modelo treinado e os arquivos relacionados são salvos em `checkpoints/last/pretrained_model/` dentro do diretório de saída.

```bash
source ~/rebot_lerobot/.venv/bin/activate
lerobot-train \
  --policy.type=act \
  --policy.push_to_hub=false \
  --dataset.repo_id=local/so101_vials_front_side \
  --dataset.root=~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side \
  --output_dir=~/rebot_lerobot/outputs/train/act_so101 \
  --steps=60 --batch_size=4 --num_workers=2
```

## 10. Problemas conhecidos

A cena do SO-ARM101 usa rastreamento de caminhos por padrão. Se a carga de renderização for muito alta, use `--single-viewport` para exibir apenas a janela de visualização principal, mantendo a gravação das duas câmeras. Use `--realtime-renderer` para mudar para a renderização em tempo real. As imagens em tempo real podem apresentar mais ruído.

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --no-start-bridge --no-recording --single-viewport --realtime-renderer
```

## 11. Solução de problemas

<details className="rebot-demo-details">
<summary>Não é possível acessar a porta serial</summary>

Verifique a porta do dispositivo e o cabo de dados. Se sua conta não tiver permissões para a porta serial, execute `sudo usermod -aG dialout "$USER"`, saia da sessão e entre novamente, e tente outra vez.

</details>

<details className="rebot-demo-details">
<summary>Os braços simulado e físico estão em posições diferentes</summary>

Verifique as portas seriais e os IDs de calibração dos dois braços. Confira novamente o ponto médio de calibração e a amplitude de movimento de cada articulação.

</details>

<details className="rebot-demo-details">
<summary>Não é possível encontrar o Python do Isaac Sim</summary>

Verifique se o diretório de instalação contém `python.sh` e defina `ISAACSIM_ROOT` como esse diretório.

</details>

<details className="rebot-demo-details">
<summary>Os recursos da cena estão ausentes</summary>

Execute `git lfs pull` no diretório do projeto e verifique os recursos conforme descrito na seção 3.

</details>

<details className="rebot-demo-details">
<summary>A gravação informa <code>[dataset-error]</code></summary>

Verifique o ambiente virtual do LeRobot e os extras `[dataset,viz]` da seção 4.

</details>

<details className="rebot-demo-details">
<summary>O terminal informa <code>[watchdog] Tempo limite dos dados do líder esgotado</code></summary>

Verifique a conexão USB do líder e o processo de ponte serial. A simulação mantém seu último alvo enquanto a comunicação está interrompida.

</details>

<details className="rebot-demo-details">
<summary>Licença MIT do projeto original</summary>

Licença MIT

Direitos autorais (c) 2026 colaboradores do reBot Arm DLI Isaac Sim

Por meio deste, é concedida permissão, gratuitamente, a qualquer pessoa que obtenha uma cópia deste software e dos arquivos de documentação associados (o "Software"), para utilizar o Software sem restrições, incluindo, sem limitação, os direitos de usar, copiar, modificar, mesclar, publicar, distribuir, sublicenciar e/ou vender cópias do Software, e permitir que as pessoas às quais o Software seja fornecido façam o mesmo, sujeitas às seguintes condições:

O aviso de direitos autorais acima e este aviso de permissão deverão ser incluídos em todas as cópias ou partes substanciais do Software.

O SOFTWARE É FORNECIDO "NO ESTADO EM QUE SE ENCONTRA", SEM GARANTIA DE QUALQUER TIPO, EXPRESSA OU IMPLÍCITA, INCLUINDO, ENTRE OUTRAS, AS GARANTIAS DE COMERCIALIZAÇÃO, ADEQUAÇÃO A UMA FINALIDADE ESPECÍFICA E NÃO VIOLAÇÃO. EM NENHUMA HIPÓTESE OS AUTORES OU DETENTORES DOS DIREITOS AUTORAIS SERÃO RESPONSÁVEIS POR QUALQUER REIVINDICAÇÃO, DANO OU OUTRA RESPONSABILIDADE, SEJA EM UMA AÇÃO CONTRATUAL, EXTRACONTRATUAL OU DE OUTRA NATUREZA, DECORRENTE DO SOFTWARE, DE SEU USO OU DE OUTRAS OPERAÇÕES COM O SOFTWARE, OU A ELES RELACIONADA.

</details>

</div>
