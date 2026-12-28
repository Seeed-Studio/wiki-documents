---
title: Pingue-pongue com reBot-DM
sidebar_label: Pingue-pongue com reBot-DM
description: Experimente rebater uma bola com o reBot Arm B601-DM no navegador ou no MuJoCo. Aprenda a montar a raquete, calibrar a câmera e testar o braço real em etapas.
slug: /rebot_arm_b601_dm_ping_pong
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
sku: 100065783, 100095532
keywords:
  - reBot Arm B601-DM
  - Scratch 120
  - pingue-pongue
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
translation:
  skip: [zh-CN]
last_update:
  date: 2026-12-23
  author: liujunjie
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_dm_ping_pong/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<style>{`
  article .anchor > .hash-link { display: none; }
`}</style>

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" width={800} alt="reBot Arm B601-DM" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Veja quantas vezes o **reBot Arm B601-DM** consegue rebater uma bola no seu navegador. A altura desejada é de **17 cm** acima da raquete. Não é necessário instalar nada nem usar hardware.

O projeto inclui o modelo **Scratch 120** treinado. Antes de [usar o braço real](#braço-real), [execute o modelo localmente no MuJoCo](#simulação-local) para verificar sua configuração.

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## Experimente o pingue-pongue no navegador {#experience}

Selecione **DM Bounce** e clique em **Drop**. A bola cai de aproximadamente 25 cm acima do centro da raquete.

Clique dentro do círculo para escolher um ponto de queda. Arraste para girar a visualização, pressione a barra de espaço para soltar a bola no centro ou pressione `R` para reiniciar.

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-DM Scratch 120 ping-pong experience"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">Experimente em uma nova aba <span aria-hidden="true">↗</span></a>
</div>

## 1. Rebata uma bola na simulação {#simulation}

### Verifique a altura do rebote e a distância do centro da raquete

Alterne entre as abas para ver a altura do rebote e a distância do centro da raquete nos exemplos do MuJoCo.

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Rebates com Scratch 120">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="One MuJoCo trial with 36 consecutive hits in 12 s and an average bounce height of 16.8 cm." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">Altura máxima (cm)</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">Meta: 17 cm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 140.0H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">21</text><text x="45" y="147.0" fill="#007064">17</text><text x="45" y="225">13</text></g>
    <polyline points="75.4,109.5 92.8,117.6 110.2,125.9 127.6,120.7 144.9,135.2 162.3,163.8 179.7,146.8 197.1,134.0 214.5,100.7 231.9,137.8 249.3,165.3 266.7,175.3 284.1,185.2 301.4,184.8 318.8,131.6 336.2,160.6 353.6,171.6 371.0,121.2 388.4,122.0 405.8,112.9 423.2,118.5 440.6,138.4 457.9,143.4 475.3,144.4 492.7,154.6 510.1,112.3 527.5,118.4 544.9,136.5 562.3,163.2 579.7,169.6 597.1,156.3 614.4,154.5 631.8,154.2 649.2,164.2 666.6,154.9 684.0,174.0" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="75.4" y="248">1</text><text x="197.1" y="248">8</text><text x="318.8" y="248">15</text><text x="440.6" y="248">22</text><text x="562.3" y="248">29</text><text x="684.0" y="248">36</text><text x="364" y="277">Número do rebate</text></g>
  </svg>
  <figcaption>Um teste no MuJoCo com 36 rebatidas consecutivas em 12 s e altura média de rebote de 16,8 cm.</figcaption>
</figure>

</TabItem>

<TabItem value="balance" label="Equilíbrio (somente simulação)">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="DM balancing in MuJoCo, sampled every 0.1 s. The dashed line marks 1 cm from the paddle center." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">Distância do centro (mm)</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">Tolerância em relação ao centro: 10 mm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 173.4H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">35</text><text x="45" y="180.4" fill="#007064">10</text><text x="45" y="225">0</text></g>
    <polyline points="58.0,83.5 65.8,93.8 73.7,95.0 81.5,94.1 89.3,99.3 97.1,118.1 104.9,139.9 112.8,160.5 120.6,184.5 128.4,203.8 136.2,213.8 144.1,207.5 151.9,207.9 159.7,208.2 167.6,209.3 175.4,198.2 183.2,198.5 191.0,201.3 198.8,199.6 206.7,197.6 214.5,187.3 222.3,188.4 230.2,194.5 238.0,191.1 245.8,191.8 253.6,190.3 261.5,189.4 269.3,191.8 277.1,194.6 284.9,196.7 292.8,198.2 300.6,196.8 308.4,200.4 316.2,200.6 324.1,198.8 331.9,200.0 339.7,198.4 347.5,197.6 355.3,202.9 363.2,208.0 371.0,205.7 378.8,210.5 386.7,202.5 394.5,203.4 402.3,201.6 410.1,203.4 417.9,207.3 425.8,213.1 433.6,211.0 441.4,213.0 449.2,209.9 457.1,214.9 464.9,211.4 472.7,212.9 480.6,208.4 488.4,207.5 496.2,213.5 504.0,211.3 511.8,207.3 519.7,212.2 527.5,212.2 535.3,213.8 543.2,214.3 551.0,216.5 558.8,212.2 566.6,212.9 574.4,212.1 582.3,214.8 590.1,210.0 597.9,217.4 605.8,212.0 613.6,213.4 621.4,216.8 629.2,213.3 637.1,211.7 644.9,212.8 652.7,214.7 660.5,215.7 668.4,211.2 676.2,209.5 684.0,212.9" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="58.0" y="248">0</text><text x="214.5" y="248">2</text><text x="371.0" y="248">4</text><text x="527.5" y="248">6</text><text x="684.0" y="248">8</text><text x="364" y="277">Tempo (s)</text></g>
  </svg>
  <figcaption>Equilíbrio com DM no MuJoCo, com amostras a cada 0,1 s. A linha tracejada marca 1 cm de distância do centro da raquete.</figcaption>
</figure>

</TabItem>

</Tabs>

### Execute o MuJoCo localmente {#local-simulation}

Use um computador Linux com Python 3.11, Git e um compilador G++ com suporte a OpenMP. Deixe o braço desconectado. Você pode dispensar a impressão e não precisa de uma GPU dedicada. Execute os comandos em ordem.

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Configure o ambiente Python</h4>

Abra um novo terminal Linux. Use `.venv` como nome do ambiente do projeto. O Conda é opcional.

Se você já tiver o projeto, comece na pasta que o contém e pule a primeira linha.

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
python3.11 -m venv .venv
```

Em cada novo terminal, execute as duas linhas a partir da pasta do projeto, inclusive para a simulação.

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

Instale as dependências e execute as verificações. Procure `OK` ao lado de cada arquivo e no final do teste.

```bash
.venv/bin/python -m pip install numpy pyyaml "mujoco>=3.6,<4" opencv-python
(cd deploy/policies/scratch120_20261220 && sha256sum -c SHA256SUMS)
python -B tests/test_dm_scratch120.py -v
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Simule rebatidas ou equilíbrio</h4>

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Rebates com Scratch 120">

Verifique o ambiente de simulação. A primeira execução pode demorar um pouco.

```bash
export OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
python -B tools/dm_scratch/test_holdout.py
```

Quando aparecerem `Ran 3 tests` e `OK`, simule um teste.

```bash
OUT="logs/dm/review_$(date +%Y%m%d_%H%M%S)"
ACTOR=deploy/policies/scratch120_20261220/scratch.npz
python -B tools/dm_scratch/holdout.py --seed 809173 --balls 1 --jobs 1 \
  --target-cm 17 --policies "scratch=$ACTOR" --output "$OUT/one"
```

Este teste não tem janela de animação. Exiba a duração (`seconds`), as rebatidas consecutivas (`streak`) e a altura média do rebote (`apex_cm`).

```bash
python - "$OUT/one/summary.csv" <<'PY'
import csv, sys
with open(sys.argv[1]) as f:
    row = next(csv.DictReader(f))
print("seconds:", row["seconds"], "streak:", row["streak"], "apex_cm:", round(float(row["apex_cm"]), 1))
PY
```

O exemplo foi executado por **12 segundos, com 36 rebatidas consecutivas e altura média de rebote de 16,8 cm**. Os resultados podem variar ligeiramente conforme a versão. Para obter detalhes, consulte `episodes.csv` e `hits.csv` em `$OUT/one/`.

</TabItem>

<TabItem value="balance" label="Equilíbrio (somente simulação)">

Execute três testes e verifique se a bola se estabiliza a até 1 cm do centro da raquete. Adicione `--viewer` para assistir à simulação.

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
```

</TabItem>

</Tabs>

  </div>
</section>

</div>

Se aparecer um erro informando que `mujoco/mujoco.h` está ausente, execute `source .venv/bin/activate` e reinstale o MuJoCo com o comando acima. Outros ambientes Python podem colocar os arquivos em locais diferentes.

### Treine e teste um modelo de rebatidas na simulação (opcional)

Treinar um novo modelo requer uma GPU NVIDIA com suporte a CUDA. Se você usar o modelo Scratch 120 fornecido, avance para [o braço real](#braço-real).

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Prepare os ambientes de treinamento</h4>

Prepare os três ambientes abaixo. Na raiz do projeto, defina `M`, `P` e `C` com seus respectivos caminhos do Python.

| Ambiente | Dependências |
| --- | --- |
| M · Simulação e gráficos | [Ambiente de simulação local](#simulação-local) mais Matplotlib |
| P · Treinamento e avaliação | Python 3.12, Isaac Lab 3.0.0, ovphysx 0.6.4.72118723, PyTorch 2.11.0, NumPy 2.2.6, Numba 0.68.1 |
| C · Conversão inicial | Python 3.12, isaacsim-asset-isolated e isaacsim-robot-schema 6.2.0.0, urdf-usd-converter 0.3.2 |

```bash
export REBOT_ARM=dm OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
S=tools/dm_scratch
M="$PWD/.venv/bin/python"
export PYTHONPATH="$PWD:$PWD/tools/dm_identify:$PWD/source:$PWD/tools:$PWD/$S:$PWD/real"
P="$PWD/.venv-isaac/bin/python"
C="$PWD/.venv-import/bin/python"
export NUMBA_CACHE_DIR="$PWD/logs/dm/numba_ppo"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Converta o modelo DM</h4>

Execute isto somente se `logs/dm/isaac_dm` não existir. Se a validação falhar, verifique os arquivos do modelo e das malhas.

```bash
"$C" -B tools/dm_identify/dm_usd.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Treine e exporte a política</h4>

Teste a câmera simulada e o software de treinamento. Inicie o treinamento quando ambos os testes forem aprovados.

```bash
NUMBA_CACHE_DIR="$PWD/logs/dm/numba_test" "$P" -B "$S/test_camera.py"
"$P" -B "$S/test_learner.py"
```

```bash
RUN="logs/dm/train_$(date +%Y%m%d_%H%M%S)"
"$P" -Bu "$S/train.py" --envs 1024 --updates 144 --rollout 24 --save-every 12 \
  --seed 636127 --target-cm 17 --output "$RUN"
```

Após o treinamento, procure `scratch.pt` e `scratch.npz` da atualização 120 em `$RUN/u0120/`. Mantenha os arquivos originais do modelo intactos.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Teste nos dois simuladores</h4>

Teste 64 bolas em cada simulador, MuJoCo e Isaac Lab.

```bash
"$M" -B "$S/screen.py" "$RUN"
"$M" -B "$S/final_check.py" "$RUN" --isaac-python "$P" --balls 64 --jobs 5
"$M" -B "$S/report.py" "$RUN"
```

Abra `$RUN/comparison.csv`. Um teste bem-sucedido dura 12 segundos ativos com pelo menos 20 rebatidas válidas consecutivas. O Scratch 120 original obteve 62/64 no MuJoCo e 30/64 no Isaac Lab. Após a simulação, inicie a verificação de qualquer nova política no hardware em modo de observação.

  </div>
</section>

</div>

## 2. Rebata uma bola com o braço real {#real-arm}

### Verifique os requisitos de hardware e segurança

Após [simular uma rebatida no MuJoCo](#simulação-local), use o mesmo computador e ambiente Python. Prepare um B601-DM, um adaptador USB–CAN, uma câmera RealSense D435i com suporte fixo, uma raquete branca, uma bola de pingue-pongue branca e o marcador impresso abaixo.

:::caution Verifique estes requisitos antes de usar um braço real

- Você precisa de uma **parada de emergência física e um suporte independente** capaz de segurar o braço caso ele perca energia.
- A calibração exige um **programa de orientação manual** que transmita continuamente os ângulos das seis articulações. O projeto não inclui um. Se você ainda não tiver um, use as [simulações](#simulação) por enquanto.

:::

:::warning Antes de cada movimento

- Fixe a base e verifique se o suporte independente consegue segurar o braço. O braço pode cair mesmo após o encerramento do programa.
- Desobstrua todo o trajeto do braço e da raquete, incluindo o trajeto de retorno. Mantenha uma mão na parada de emergência física.
- Mantenha o terminal do braço visível. O operador deve verificar a área e digitar cada `yes` pessoalmente. Use apenas as seis primeiras articulações (J1 a J6). Mantenha todas as proteções de velocidade, ângulo e comunicação ativadas.
- Se o braço se mover inesperadamente, uma articulação apresentar atraso ou o computador perder contato com o braço, interrompa o teste imediatamente e siga o procedimento de emergência do local. Em caso de perigo, use a parada de emergência física.
:::

### Imprima o marcador e monte a raquete

**Imprima o marcador.** [Baixe o marcador ArUco da raquete (PDF A4)](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf). Imprima em 100%, com o ajuste à página desativado. Verifique se a escala mede 10 cm.

**Imprima a raquete em 3D.** Imprima primeiro a amostra de encaixe e verifique se ela cabe entre os suportes da garra. Ignore a tabela se você já tiver a raquete branca compatível.

:::warning Apoie o braço e desconecte a alimentação antes de instalar a raquete

A raquete une os dois suportes da garra. Mantenha a garra fechada após a instalação. Nunca envie comandos à articulação 7 (J7), que opera a garra. Isso inclui abrir, fechar, retornar à posição inicial e definir o ponto zero.

:::

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/3e8fae0a099bfdd11ecf1d7748b6795ad97cfb68/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle fitted between two gray mounts with four sets of fasteners in red" />
  <figcaption>Encaixe a raquete entre os dois suportes cinza. As peças vermelhas mostram onde vão os quatro parafusos, porcas e arruelas.</figcaption>
</figure>

| Prévia | Arquivo de impressão | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} style={{minWidth: 86}} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL da raquete](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp.stl) · [3MF pré-fatiado para A1](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp_A1_PLA.3mf) | Imprima uma raquete de 150 mm com a face voltada para baixo em PLA branco. Mantenha a face branca para o Scratch 120.<br /><mark><strong>Use quatro parafusos M2.5 × 12 mm de cabeça cilíndrica com sextavado interno, com porcas e arruelas lisas compatíveis.</strong></mark> |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Gripper mount with triangular reinforcement" /> | [STL do suporte da garra](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/soft_gripper_base_DM.stl) | Use dois suportes da garra. Imprima peças de reposição em PETG, se necessário. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Sample of the paddle mounting block" /> | [STL da amostra de encaixe](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/fit_sample.stl) | Verifique o encaixe entre os dois suportes antes de imprimir a raquete completa. |

### Posicione a câmera e o braço

Prenda a base do braço a uma mesa plana. Monte a D435i na lateral, com a lente quase nivelada. Ambas as imagens infravermelhas devem incluir a raquete e toda a trajetória da bola. Mantenha a iluminação constante e o suporte e os cabos fora do alcance do braço.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-bounce-scene.webp" width={770} loading="lazy" alt="The D435i on the left faces the white ball above the level paddle on the B601-DM" />
  <figcaption>Exemplo de disposição no simulador. Pela lateral, a câmera deve enxergar a bola durante todo o percurso, do ponto mais alto até a raquete.</figcaption>
</figure>

### Instale o MotorBridge e verifique o retorno das articulações

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Configure o computador para ler os dados dos motores</h4>

Deixe o hardware desconectado. Instale Rust (versão de referência 1.89.0), Cargo, GNU patch, tar e binutils.

Instale o MotorBridge no ambiente Python (`.venv`) que você criou para a simulação local.

<div className="margin-bottom--md">
  <a className="rebot-simulation-launch" href="#local-simulation">Veja a configuração da simulação local <span aria-hidden="true">↑</span></a>
</div>

Se as pastas já existirem em `external`, verifique primeiro suas versões.

```bash
mkdir -p external
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py &&
  git -C external/reBotArm_control_py checkout --detach 131dcf2c252802be54903e3f14c3222e16ce4125
git clone --branch v0.5.0 --depth 1 https://github.com/motorbridge/motorbridge.git external/motorbridge
.venv/bin/python -m pip install pyrealsense2 zstandard "motorbridge==0.5.0"
bash tools/build_dm_pair.sh --check
```

Quando todas as verificações forem aprovadas, compile o MotorBridge.

```bash
bash tools/build_dm_pair.sh
```

Verifique a instalação. Copie integralmente cada comando que começa com `MOTORBRIDGE_LIB=`. Não o adicione a `~/.bashrc`.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B - <<'PY'
import os
from motorbridge import __version__, abi_version
from motorbridge.abi import get_abi
lib = get_abi().lib
assert __version__ == abi_version() == '0.5.0'
assert os.path.samefile(lib._name, os.environ['MOTORBRIDGE_LIB'])
for name in ('rebot_dm_state_age', 'rebot_dm_serial_counts',
             'rebot_dm_frame_pair', 'rebot_dm_frame_pair_v2'):
    assert hasattr(lib, name), name
print('ABI OK', lib._name)
PY
```

Quando vir `ABI OK` e o caminho para `.local/dm_pair/libmotor_abi.so`, execute os testes de comunicação simulada.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B tests/test_dm_link_pty.py -v
```

Conecte o hardware somente após a aprovação de ambos os testes. Se aparecer `skipped`, verifique o caminho da etapa anterior.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Conecte os cabos e verifique as leituras das articulações</h4>

Com a alimentação desligada, conecte os cabos de sinal e de alimentação conforme mostrado abaixo. Verifique a base e a fiação antes de ligar a alimentação. Feche qualquer outro programa que esteja usando a porta serial do adaptador USB–CAN e verifique se o Linux detecta a porta.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.webp" width={800} loading="lazy" alt="B601-DM base with a power and signal splitter and a USB–CAN adapter connected to the computer." />
  <figcaption>Acompanhe os dois caminhos da base, passando pelo divisor, até o USB–CAN e a alimentação. Use um computador Linux para esta demonstração.</figcaption>
</figure>

```bash
ls -l /dev/ttyACM0
```

Verifique se `/dev/ttyACM0` corresponde a `channel` em `real/config/rebotarm_dm_arm_only.yaml` e se sua conta tem permissão de leitura e gravação nessa porta. Se ela não aparecer, consulte a seção de solução de problemas abaixo.

Apoie o braço em sua posição inicial dobrada, chamada de posição zero. Este comando apenas exibe os ângulos das articulações. Ele mantém os motores desligados.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/read_joints.py
```

1. As seis leituras estão em graus. Levante suavemente a parte superior do braço com a mão. A segunda leitura (J2) deve ficar positiva. Levante o antebraço e verifique se a terceira leitura (J3) também fica positiva.
2. **Pare se uma leitura mudar na direção errada ou mostrar `nan`. Não inicie a próxima etapa.**
3. Dobre o braço de volta à posição zero. Verifique se os seis ângulos estão a aproximadamente 8,6° ou menos de zero. Quando aparecer `ZERO POSE OK`, pressione **Ctrl+C** para sair.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Mova a raquete lentamente até a posição</h4>

**O braço se moverá após sua confirmação.** Desobstrua a área e mantenha uma mão no botão de parada de emergência. Ao digitar `yes` no prompt, o braço se estende lentamente e mantém a face da raquete voltada para cima e quase nivelada. O centro deve estar a cerca de 40 cm à frente da base e a 35 cm de altura. Esta é a *posição de rebatida*, exibida como `工作位` no terminal.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce
```

Pare imediatamente se o movimento for diferente da simulação. Caso contrário, verifique o trajeto de retorno e pressione **Enter** para dobrar o braço novamente. Confirme que o braço parou e que os motores estão desligados antes de continuar.

  </div>
</section>

</div>

### Calibre a câmera e nivele a raquete

:::caution A etapa 2 exige um programa de orientação manual

Somente o programa de orientação manual pode usar a porta serial do braço durante a captura. **Se você não tiver um, pare após a pré-visualização na etapa 1.**
:::

<details className="rebot-demo-details">
<summary>Para desenvolvedores que auxiliam na configuração — envio das leituras das articulações</summary>

Use um socket de datagrama Unix abstrato do Linux com o mesmo usuário e na mesma máquina. Envie `b"ready"` uma vez para `f"\0dm_probe_{os.getuid()}"` e, em seguida, envie cada amostra de retorno no formato a seguir.

```python
payload = struct.pack("<d6d?", time.perf_counter(), *q_rad, status == "LOCKED")
```

Use `time.perf_counter()` no instante da amostragem. Para `q_rad`, envie os ângulos brutos em radianos do kit de desenvolvimento de software (SDK) do motor, na ordem de J1 a J6. Levantar a parte superior do braço ou o antebraço produz uma leitura negativa do SDK para J2 ou J3. A exibição anterior de `read_joints.py` inverte o sinal, por isso você vê valores positivos nela. Preserve os sinais brutos e omita as compensações de nivelamento ao enviar os dados.

O receptor rejeita uma amostra se o intervalo entre retornos for superior a 50 ms, se o estado deixar de ser `LOCKED` ou se qualquer ângulo de articulação variar mais de 0,003 rad durante a captura.

</details>

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Fixe o marcador e verifique se a câmera o detecta</h4>

[Baixe o marcador da raquete (PDF A4)](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf) e imprima em escala de 100%. Use o diagrama abaixo apenas como guia de medição.

1. Verifique se a escala impressa tem 10 cm de comprimento. Corte nas marcas dos cantos, mantendo a margem branca.
2. Meça da parte externa da borda preta esquerda até a parte externa da borda preta direita. Anote a largura em milímetros, normalmente **37,5 mm**.
3. Com o braço apoiado e a alimentação desconectada, prenda o papel com fita adesiva, mantendo-o plano sobre a raquete branca. Fixe a câmera e a base e mantenha ambas no lugar.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="ArUco DICT_4X4_50 ID 1. Measure between the outer edges of the black border, excluding the white margin." width="100%" viewBox="0 0 720 310" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="310" rx="14" fill="#f0f6fa" />
    <rect x="24" y="18" width="224" height="224" fill="white"/>
    <path fill="black" d="M52 46h168v168H52z"/>
    <path fill="white" d="M80 102h112v28H80zM80 130h28v56H80zM164 130h28v28H164zM136 158h28v28H136z"/>
    <path d="M52 224v45m168-45v45M52 260H220" stroke="#007e70" strokeWidth="3"/>
    <text x="136" y="291" textAnchor="middle" fill="#007e70" fontWeight="bold">37,5 mm</text>
    <text x="282" y="55" fontWeight="bold">DICT_4X4_50 · ID 1</text>
    <text x="282" y="94">Meça apenas o quadrado preto</text>
    <path d="M282 125H682" stroke="#b3c9d4"/>
    <text x="282" y="175" fontWeight="bold" fill="#007e70">Espaço</text>
    <text x="390" y="175">Registre 12 ou mais posições</text>
    <text x="282" y="222" fontWeight="bold" fill="#007e70">V</text>
    <text x="390" y="222">Verifique com 5 ou mais novas poses</text>
    <text x="282" y="269" fontWeight="bold" fill="#007e70">q</text>
    <text x="390" y="269">Apenas interromper a captura</text>
  </svg>
  <figcaption>Meça a largura indicada pela linha verde. Mantenha a margem branca no papel e não a inclua na medição.</figcaption>
</figure>

Abra um terminal para a câmera na pasta do projeto e configure o ambiente conforme descrito em [Executar o MuJoCo localmente](#simulação-local). Insira o número de série da D435i quando solicitado. Verifique se há um único marcador identificado como `ID 1`. Pressione `q` para fechar a pré-visualização e mantenha o terminal aberto.

```bash
read -r -p 'D435i serial: ' SERIAL
bash tools/dm_aruco.sh preview --serial "$SERIAL"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Registre poses separadas para calibração e verificação</h4>

Substitua `37.5` após `--side-mm` pela largura medida do quadrado preto em milímetros.

```bash
bash tools/dm_aruco.sh collect --serial "$SERIAL" --id 1 --side-mm 37.5
```

1. Anote o caminho completo da pasta após `采集就绪`. Verifique o apoio, a parada de emergência e a área ao redor e, em seguida, inicie o programa de orientação manual em outro terminal, seguindo o procedimento do seu local.
2. Guie a raquete conforme as instruções do programa de orientação manual. Aguarde `LOCKED` e uma caixa verde estável ao redor do marcador na janela da câmera. Pressione **Espaço** uma vez e mantenha a raquete imóvel até aparecer `SAVED`.
3. Varie a posição e a inclinação da raquete. Repita até que `fit` atinja pelo menos **12**.
4. Repita para pelo menos **5** novas poses, usando `V` em vez de Espaço. Verifique se `check` atinge pelo menos **5**. Ambos os conjuntos devem incluir poses em que o marcador seja legível nas duas imagens infravermelhas.
5. Pressionar **q** na janela da câmera apenas encerra a gravação. Saia do programa de orientação manual no terminal dele. Verifique se o braço está apoiado e se a alimentação está desligada antes de remover o marcador.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Verifique os erros de calibração, o rastreamento e as coordenadas da bola</h4>

No terminal da câmera, cole o caminho da pasta de captura da etapa anterior quando solicitado.

```bash
read -r -p 'Session directory: ' SESSION
bash tools/dm_aruco.sh joint "$SESSION"
```

Abra `stereo_report.json` e examine os erros de calibração em `joint` → `check`.

<details>
<summary>Como interpretar os valores de erro?</summary>

Os dois valores em `ir_raw_rms_px` indicam o erro quadrático médio em pixels dos cantos do marcador nas imagens infravermelhas esquerda e direita. `center_median_mm` e `center_max_mm` indicam os erros mediano e máximo da posição central do marcador em milímetros.

</details>

**Verifique o rastreamento da bola.** Mantenha o braço apoiado e desligado durante as duas verificações.

```bash
python -B tools/dm_drop_check.py "$SESSION"
```

1. Retire a bola e as mãos do campo de visão. Pressione Espaço na pré-visualização.
2. Aguarde `READY` e alinhe a bola branca com o anel. Afaste a bola da câmera para `AWAY` ou aproxime-a para `CLOSER`. Solte-a quando o anel ficar verde e mostrar `OK - DROP`.
3. Verifique se o marcador acompanha a bola durante toda a queda. Pressione `q` para encerrar antes ou aguarde 30 segundos.

**Verifique as coordenadas da bola.** Coloque um suporte na área de rebatida onde seja possível medir o centro da bola de forma independente.

```bash
python -B tools/dm_static_ball.py "$SESSION"
```

1. Deixe o suporte vazio no campo de visão. Retire a bola e as mãos e pressione `B` na janela da imagem para registrar o fundo. Repita esta etapa sempre que mover o suporte.
2. Coloque a bola no suporte, afaste as mãos e pressione Espaço. Anote os valores X, Y e Z após `球心中位数 XYZ mm`.
3. Compare cada valor com suas medições em milímetros em relação à base do braço. Pressione `q` para sair e retire o suporte e a bola.

**Pare aqui se as coordenadas estiverem ausentes, se o rastreamento falhar com frequência ou se você não tiver certeza de que os erros são aceitáveis.** Analise o relatório e suas medições com alguém familiarizado com o equipamento.

**Salve a calibração.** Verifique a pasta da sessão, o número de série da câmera, a posição de montagem e as medições e, em seguida, calcule a soma de verificação SHA-256.

```bash
sha256sum "$SESSION/joint_candidate.json"
```

Registre separadamente os primeiros 64 caracteres da saída.

Faça backup e mova para fora de `config` quaisquer arquivos existentes com esses nomes antes de salvar manualmente os arquivos a seguir.

- Copie o arquivo `joint_candidate.json` desta sessão, sem alterações, para a pasta `config` do projeto com o nome `dm_aruco_joint.json`.
- Na mesma pasta, crie um arquivo de texto simples chamado `dm_aruco_joint.sha256`. Insira apenas os 64 caracteres que você verificou de forma independente. Não inclua o nome do arquivo.

Mantenha o arquivo de calibração inalterado e nunca atualize a soma de verificação automaticamente. Repita a calibração se mover a câmera ou a base do braço.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Nivele a raquete usando uma bola branca</h4>

**O braço se estenderá novamente.** Comece com o braço recolhido na posição zero. Verifique o suporte, desobstrua a área e mantenha uma mão no botão de parada de emergência. Após confirmar, espere a raquete parar de se mover e siga as instruções na tela.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce --level-check
```

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width={800} loading="lazy" alt="Looking toward the paddle from behind the base, use w, s, a and d for forward, back, left and right." />
  <figcaption>A bola laranja ilustra a direção do movimento. Use uma bola branca e pressione a tecla correspondente à direção em que ela rola.</figcaption>
</figure>

1. Olhe de trás da base e observe em que direção a bola branca rola a partir do centro.
2. Mantendo as mãos afastadas, clique no terminal do braço. Pressione `w` se a bola rolar para a frente, `s` para trás, `a` para a esquerda ou `d` para a direita. Cada pressionamento eleva esse lado em 0,2°.
3. Quando a bola permanecer parada, remova-a e desobstrua o trajeto de retorno. Pressione `q` no terminal do braço para salvar. O braço tentará retornar à posição zero recolhida. Espere até que ele pare e os motores estejam desligados antes de continuar.

```bash
python tools/apply_level_check.py
```

Verifique a data e a hora e os deslocamentos de J4 e J6. Se estiverem corretos, digite `yes`. Procure `written:` e o caminho para `logs/bounce/camera_to_base.json`.

  </div>
</section>

</div>

### Execute testes de observação, com uma bola e contínuos

Abra os terminais A e B. Execute as duas linhas em cada terminal a partir da pasta do projeto.

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

Inicie a câmera antes do braço em cada etapa.

1. **Terminal A (câmera)** — Mantenha as mãos e as bolas fora do campo de visão durante os primeiros 3 segundos. Verifique se a pré-visualização mostra `no ball`, se a contagem de quadros aumenta e se não há quadros perdidos (`相机丢帧`). Deixe a câmera em funcionamento.
2. **Terminal B (braço)** — Mantenha `scratch120` no final de cada comando do braço para evitar selecionar um modelo mais antigo.

:::warning O braço se estende mesmo no modo de observação

1. Comece cada etapa com o braço recolhido na posição zero. Verifique o suporte, desobstrua ambos os trajetos e mantenha uma mão no botão de parada de emergência. Após a primeira confirmação, o braço se move lentamente para a posição de rebatida (velocidade configurada em 0,3 rad/s, cerca de 17° por segundo).
2. Depois que a raquete se estender, mantenha-a vazia e as mãos fora do campo de visão por mais 3 segundos. Verifique o modo e os deslocamentos de nivelamento antes de confirmar novamente.
3. Aguarde enquanto o terminal B mostrar `[WAIT]`. Espere por **`[READY]`** antes de soltar uma bola. Mantenha o corpo e as mãos fora do alcance do braço durante todo o processo.

**Para uma parada normal, pare primeiro o braço e depois a câmera.** Pressione `q` no terminal B para solicitar o retorno à posição zero recolhida. Quando o braço tiver parado e os motores estiverem desligados, pressione `q` na pré-visualização da câmera. Analise os registros após cada etapa.

Em um retorno registrado à posição de rebatida, o computador perdeu as leituras de todas as seis articulações. A causa ainda é desconhecida. O braço pode cair mesmo depois que o programa for encerrado. Em caso de perigo, use o botão físico de parada de emergência. A tecla `q` sozinha não pode proteger você.
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Verifique o rastreamento da bola (observação)</h4>

**Terminal A · Câmera**

```bash
bash tools/dm_ball.sh shadow camera
```

**Terminal B · Braço**

Após a confirmação, o braço estende a raquete e a mantém parada na posição de rebatida.

```bash
bash tools/dm_ball.sh shadow arm scratch120
```

Quando o terminal B mostrar `[READY]`, solte uma bola verticalmente sobre o centro da raquete. Compare o que você vê com `估计反弹` (contagem de rebatidas) e `平均顶点` (altura média das rebatidas) no terminal B.

Pare os dois programas na ordem indicada acima. Investigue discrepâncias grandes ou perdas frequentes de rastreamento. Prossiga para o teste com uma bola somente depois que o operador confirmar que as leituras correspondem ao que observou.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Teste a rebatida ativa com uma bola (ensaio)</h4>

**Terminal A · Câmera**

```bash
bash tools/dm_ball.sh trial camera
```

**Terminal B · Braço**

O braço pode rebater rapidamente após a segunda confirmação. Espere por `[READY]` no terminal B e solte apenas uma bola.

```bash
bash tools/dm_ball.sh trial arm scratch120
```

Após um ensaio normal, a raquete retorna à posição de rebatida estendida. **Os motores ainda estão ativos. Mantenha distância e não solte outra bola.** Pressione `q` no terminal B para solicitar o retorno à posição zero recolhida. Quando o braço tiver parado e os motores estiverem desligados, pressione `q` na pré-visualização da câmera. Verifique o rastreamento, a rebatida e o movimento de retorno antes de continuar.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Execute ensaios repetidos com uma bola por vez (contínuo)</h4>

**Terminal A · Câmera**

```bash
bash tools/dm_ball.sh continuous camera
```

**Terminal B · Braço**

O braço pode rebater rapidamente após a segunda confirmação. **O modo contínuo não tem limite de bolas nem de tempo. O operador encerra a sessão pressionando `q` no terminal B.** Mantenha uma mão no botão de parada de emergência durante todo o processo. Mantenha as sessões curtas e observe se há aquecimento na articulação 3 (J3).

```bash
bash tools/dm_ball.sh continuous arm scratch120
```

Espere por `[READY]` no terminal B antes de soltar a primeira bola. Após uma falha comum na rebatida, o braço retorna à posição de rebatida com os motores ainda ativos. Espere pelo `[READY]` do próximo ensaio antes de soltar outra bola. Pare o braço primeiro. Quando ele tiver parado e os motores estiverem desligados, pare a câmera.

  </div>
</section>

</div>

### Solução de problemas

| Sintoma | O que verificar primeiro |
| --- | --- |
| Não é possível encontrar ou abrir `/dev/ttyACM0` | Verifique o adaptador e o cabo. Execute `echo "$REBOT_ARM"` e procure `dm`. Compare o nome do dispositivo com `channel`, verifique o acesso de leitura e gravação e feche outros programas que estejam usando a porta. |
| Nenhum `ID 1` na pré-visualização | Use o PDF acima. Verifique se há uma borda preta intacta, uma margem branca, ausência de reflexos e apenas um marcador no campo de visão. |
| A barra de espaço não salva uma leitura | Espere por uma caixa verde estável e por `LOCKED`. Se isso nunca aparecer, verifique se o programa de orientação manual está enviando os ângulos das articulações. |
| O programa da câmera não inicia | Verifique o número de série da câmera, o arquivo de calibração e a soma de verificação SHA-256. Se as configurações da câmera forem diferentes, pare e verifique o dispositivo e seus registros de calibração. Mantenha todas as verificações ativadas. |
| O terminal B permanece em `[WAIT]` | Não solte uma bola. Se você vir `启动区仍有目标`, verifique se há uma detecção falsa na raquete vazia. Para `未稳定`, interrompa o teste e verifique os erros e as velocidades das articulações informados. |
| A câmera perde a bola com frequência | Interrompa os testes. Verifique a iluminação e possíveis obstruções e, em seguida, analise as gravações estéreo em `logs/camera/white_*/`. |
| As leituras das articulações param repentinamente | Pare de soltar bolas e siga o procedimento de emergência do local. O braço pode cair ou não retornar. Para o retorno, é necessário restabelecer a comunicação, concluir as verificações com sucesso e obter a confirmação `HOME` do operador. Mantenha `*_live.bin` e `*_servo.npz` em `logs/bounce/` para solucionar o problema. |

### Encontre os arquivos do projeto

Se você usar um assistente de programação, peça que ele leia [AGENTS.md](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) primeiro.

| Caminho | Conteúdo |
| --- | --- |
| `assets/b601_dm/` | Modelos do braço DM e da raquete |
| `deploy/policies/scratch120_20261220/` | Modelo de rebatida treinado e verificações de arquivos |
| `tools/dm_scratch/` | Ferramentas para treinar e comparar programas de rebatida |
| `tools/dm_ball.sh` | Comandos da câmera, do braço e de relatórios offline |
| `real/deploy_bounce.py` | Move a raquete com base na posição e na velocidade da bola |

Este projeto comunitário é mantido por Yakamoz-27. O código usa a licença Apache-2.0 e os arquivos de impressão usam a licença CERN-OHL-W-2.0.
