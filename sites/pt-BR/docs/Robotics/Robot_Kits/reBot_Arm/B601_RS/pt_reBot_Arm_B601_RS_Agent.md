---
description: Configure o wrc_demo no reBot Arm B601-RS, verifique-o no modo Mock, configure os modelos de visão e de tarefa, calibre a câmera superior e execute um demo de pick-and-place.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png
title: B601-RS Agent Claw
keywords:
  - wrc_demo
  - reBot Arm B601-RS
  - preensão visual
  - modelo de linguagem de visão
  - Qwen3-VL
  - YOLOE
  - calibração mão-olho
  - conda
  - tutorial
slug: /wrc_demo_tutorial
last_update:
  date: 2026-11-11
  author: Seeed Studio
translation:
  skip: [zh-CN]
createdAt: '2026-06-15'
updatedAt: '2026-11-11'
url: https://wiki.seeedstudio.com/pt-br/wrc_demo_tutorial/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Estrutura de projeto de um agente de IA com corpo físico para o reBot Arm B601-RS

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png" alt="reBot Arm B601-RS" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Compre agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
  <a href="https://github.com/TheMoonAstronaut/wrc/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="Licença: MIT" />
  </a>
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Versão do Python" />
  <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Plataforma compatível" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="Câmera RGB-D" />
  <img src="https://img.shields.io/badge/Brain-VLM-purple.svg" alt="Modelo visão-linguagem" />
</p>

<p align="center">
  <strong>Comandos em linguagem natural · Preensão visual · Calibração mão-olho · Modelos locais e na nuvem · Extensões MCP</strong>
</p>

Este guia mostra como executar o [wrc_demo](https://github.com/TheMoonAstronaut/wrc) no reBot Arm B601-RS. O projeto traduz comandos em linguagem natural em habilidades do robô, localiza objetos com uma câmera de profundidade e usa o Pinocchio para resolver as poses do braço. Verifique o software no modo Mock antes de conectar o braço para a calibração e o pick-and-place.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent3.PNG" alt="Demonstração de preensão visual com o wrc_demo no reBot Arm B601-RS" />
</p>

## Recursos do projeto

- Comandos comuns usam modelos Reflex. Comandos que coincidem com experiência anterior usam Habit. O modelo configurado planeja as tarefas restantes.
- O YOLOE oferece detecção de vocabulário aberto e segmentação de instâncias. Os dados de profundidade e os extrínsecos mão-olho localizam os objetos no referencial da base do braço.
- O `SafetyHarness` verifica os waypoints transmitidos. O diretório de execução armazena chamadas de habilidades e quadros-chave para diagnosticar detecção, planejamento e execução.
- O runtime de habilidades, o gateway MCP e os backends Mock permitem testar a orquestração de tarefas antes de conectar o hardware.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent2.PNG" alt="Demonstração de um agente de IA com corpo físico no reBot Arm B601-RS" />
</p>

## Especificações

| Item | Configuração |
| --- | --- |
| Braço | reBot Arm B601-RS, 6 graus de liberdade mais garra, barramento RobStride |
| Comunicação | SocketCAN, interface padrão `can0`, 1 Mbps |
| Câmera superior | Orbbec Gemini 2, RealSense D435i ou RealSense D405, montagem fixa eye-to-hand |
| Detector | YOLOE-26s-seg por padrão, com o codificador de texto MobileCLIP2-B |
| Backends de modelo | Qwen3-VL local, Anthropic, APIs compatíveis com OpenAI, MiniMax e Mock |
| Ambiente recomendado | Ubuntu 22.04, Python 3.10 e o ambiente Conda `wrc-demo` |
| Recursos do host | Recomendam-se pelo menos 16 GB de RAM e 10 GB de disco livre. O exemplo local do Qwen3-VL usa 8 GB de VRAM como referência. Os requisitos reais dependem do modelo e da configuração de inferência. |

## Lista de materiais

| Peça | Quantidade | Finalidade |
| --- | --- | --- |
| reBot Arm B601-RS com garra | 1 | Pegar e colocar objetos |
| Adaptador CAN e cabo | 1 conjunto | Conectar o braço ao host |
| Adaptador de alimentação de 48 V | 1 | Alimentar o braço |
| Orbbec Gemini 2, RealSense D435i ou RealSense D405, com cabo USB 3.0 e suporte fixo | 1 conjunto | Capturar dados RGB-D superiores |
| Placa de calibração ArUco | 1 | Coletar amostras de calibração mão-olho |
| Host Ubuntu | 1 | Executar detecção, planejamento e controle |

A verificação Mock exige um host e o Conda. Antes de operar o braço real, siga o [guia de primeiros passos do B601-RS](https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/) para montar o braço, configurar os IDs dos motores e definir a posição zero. Conecte a alimentação ao braço e, em seguida, conecte o adaptador CAN e a câmera ao host.

## Escolher um caminho de inferência

O caminho de inferência determina onde o modelo de planejamento de tarefas é executado. Os dois caminhos executam o YOLOE, leem dados de profundidade e controlam o braço no host.

| Caminho | Requisitos do host | Detecção de objetos no dispositivo | Planejamento de tarefas |
| --- | --- | --- | --- |
| 1. Inferência local | GPU NVIDIA compatível e driver | Build CUDA do PyTorch com `detector.device: cuda:0` | Servidor vLLM local executando Qwen3-VL |
| 2. Inferência na nuvem | CPU Intel e acesso a uma API na nuvem | Build CPU do PyTorch com `detector.device: cpu` | Modelo selecionado por meio da API na nuvem |

Use a mesma aba ao instalar o PyTorch, configurar o modelo de tarefa e iniciar o demo. Os dois caminhos compartilham o SDK da câmera, os pesos do YOLOE e as etapas de calibração mão-olho.

## Configurar o ambiente

### Instalação e verificação

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Etapa 1. Clonar o repositório e criar o ambiente Conda

Instale o Git e o [Miniforge](https://conda-forge.org/miniforge/) ou outra distribuição Conda. Depois de clonar, execute os demais comandos a partir da raiz do repositório `wrc`. Ao abrir um terminal novo, volte a este diretório e ative o ambiente.

```bash
git clone https://github.com/TheMoonAstronaut/wrc.git
cd wrc
conda env create -f environment.yml
conda activate wrc-demo
python --version
command -v wrc-demo
```

Confirme que o Python informa a versão 3.10 e que `wrc-demo` é resolvido dentro do ambiente Conda ativo. O `environment.yml` do repositório instala o projeto e suas dependências. Em seguida, instale e verifique o build do PyTorch para o seu caminho de inferência.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Etapa 2. Instalar o PyTorch para o seu caminho de inferência

Com o ambiente `wrc-demo` ativo, selecione uma aba abaixo. Os comandos usam as versões do tutorial de preensão visual e podem substituir outro build da mesma versão.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Inferência local (GPU NVIDIA)">

Execute `nvidia-smi` para confirmar que o driver reconhece a GPU. O exemplo usa o build CUDA 12.8. Escolha uma versão compatível com a GPU e o driver. [Versões de lançamento do PyTorch](https://pytorch.org/get-started/previous-versions/)

```bash
nvidia-smi
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cu128' 'torchvision==0.24.1+cu128' 'torchaudio==2.9.1+cu128' \
  --index-url https://download.pytorch.org/whl/cu128
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3, device='cuda'))"
```

Confirme que a versão termina em `+cu128`, que a disponibilidade de CUDA é `True` e que o comando imprime um tensor CUDA. Em `configs/demo.yaml`, defina `device` sob a seção `detector` existente como `cuda:0`. Isso verifica a instalação do PyTorch usada pelo YOLOE. Configure o vLLM para o planejamento de tarefas na etapa posterior de configuração do modelo.

:::tip A biblioteca CUDA falha ao carregar
Se a importação do PyTorch informar que falta `libcudart.so`, confirme que o driver corresponde ao wheel. Em seguida, instale o hook de ativação do Conda do repositório, se necessário.

```bash
bash scripts/install_nvidia_libs_hook.sh
conda deactivate
conda activate wrc-demo
python -c "import torch; print(torch.cuda.is_available())"
```
:::

</TabItem>
<TabItem value="cloud" label="2. Inferência na nuvem (CPU + API)">

Em um host que só tem CPU Intel, instale o PyTorch a partir do índice de wheels de CPU. Nessa configuração, o YOLOE é executado na CPU.

```bash
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cpu' 'torchvision==0.24.1+cpu' 'torchaudio==2.9.1+cpu' \
  --index-url https://download.pytorch.org/whl/cpu
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3))"
```

Confirme que a versão termina em `+cpu`, que o build CUDA é `None`, que a disponibilidade de CUDA é `False` e que o comando imprime um tensor CPU. Em `configs/demo.yaml`, defina `device` sob `detector` como `cpu`.

</TabItem>
</Tabs>

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### Etapa 3. Verificar no modo Mock

```bash
wrc-demo --camera mock --arm mock --llm mock \
  --task "go home" --no-view --no-serve
```

Confirme que o relatório da tarefa mostra `success: True`. Este comando usa câmera, braço e modelo simulados para verificar o ponto de entrada e o fluxo da tarefa. Você também pode executar os testes de calibração e configuração do repositório.

```bash
cd ~/wrc
pytest tests/test_extrinsics_loader.py \
       tests/test_hand_eye_compensation_per_camera.py \
       tests/test_demo_yaml_llm_profile.py -q
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

#### Etapa 4. Instalar as dependências de sistema e de câmera para o braço real

Execute esta etapa a partir da raiz do repositório `wrc`. Selecione a aba da câmera que você conectou.

<div className="rebot-step-flow rebot-step-flow--substeps">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.1</span>
<div className="rebot-step-content">

##### 4.1 Instalar as dependências comuns do sistema

```bash
sudo apt update
sudo apt install -y libusb-1.0-0-dev ffmpeg git can-utils
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.2</span>
<div className="rebot-step-content">

##### 4.2 Instalar o SDK e configurar a câmera

Defina `camera.profile` em `configs/demo.yaml`. A calibração mão-olho e o demo com hardware real leem essa configuração.

```yaml
camera:
  profile: orbbec_overhead
```

| Câmera conectada | `camera.profile` | Arquivo de configuração da câmera |
| --- | --- | --- |
| Orbbec Gemini 2 | `orbbec_overhead` | `configs/cameras/orbbec_overhead.yaml` |
| RealSense D435i | `d435i` | `configs/cameras/d435i.yaml` |
| RealSense D405 | `d405` | `configs/cameras/d405.yaml` |

<Tabs groupId="rebot-agent-camera-sdk" defaultValue="orbbec">
<TabItem value="orbbec" label="Orbbec Gemini 2">

Instale o SDK da câmera separadamente no ambiente `wrc-demo`. Em seguida, siga as [instruções do SDK Orbbec para Linux](https://github.com/orbbec/pyorbbecsdk) para configurar as regras udev.

```bash
PYTHONNOUSERSITE=1 python -m pip install "pyorbbecsdk2>=2.1.1"
```

Desconecte e reconecte a câmera depois de configurar as regras.

:::tip A instalação do SDK Orbbec falha
Se o pip informar `resolution-too-deep`, confirme que você está instalando o SDK separadamente no ambiente Conda ativo. Consulte o [SDK Python da Orbbec](https://github.com/orbbec/pyorbbecsdk) para instalar a partir do código-fonte.
:::

</TabItem>
<TabItem value="realsense" label="RealSense D435i / D405">

Instale `pyrealsense2` no ambiente `wrc-demo` e conecte a câmera por USB 3. [SDK Python da RealSense](https://pypi.org/project/pyrealsense2/)

```bash
PYTHONNOUSERSITE=1 python -m pip install pyrealsense2
```

A faixa de profundidade ideal é de 7–50 cm para a D405 e de 0.3–3 m para a D435i. Ao mudar para uma D405, confirme que a placa de calibração e os alvos de preensão ficam dentro da faixa depois de montar a câmera. O perfil da D405 usa por padrão fluxos de cor e profundidade de 848 × 480 a 15 FPS. [Especificações das câmeras RealSense](https://www.realsenseai.com/compare-depth-cameras/)

</TabItem>
</Tabs>

Depois de salvar o perfil e instalar o SDK correspondente, execute `wrc-calib-top --list`. Confirme que a lista inclui o número de série da câmera antes de continuar para a calibração mão-olho.

</div>
</section>
</div>

</div>
</section>
</div>

## Preparar o modelo de visão

Os dois caminhos de inferência usam o YOLOE para detecção no dispositivo. O projeto usa por padrão `models/yoloe-26s-seg.pt` e o MobileCLIP2-B para codificar os nomes das classes. Com o ambiente `wrc-demo` ativo, execute o comando abaixo a partir da raiz do repositório. Na primeira vez que você definir classes de texto, o Ultralytics tenta instalar o tokenizador CLIP e baixar `mobileclip2_b.ts` para o diretório atual. [Instruções de instalação do Ultralytics](https://docs.ultralytics.com/models/yoloe#installation-and-requirements)

```bash
PYTHONNOUSERSITE=1 python -c "from ultralytics import YOLOE; model = YOLOE('models/yoloe-26s-seg.pt'); model.set_classes(['cube', 'box']); print('YOLOE weights and text encoder OK')"
```

Continue quando vir `YOLOE weights and text encoder OK`. Você pode executar essa verificação sem conectar a câmera ou o braço.

:::tip O download ou a instalação automática falha
Se `mobileclip2_b.ts` não estiver na raiz do repositório, baixe-o da release oficial com o comando a seguir.

```bash
wget -c https://github.com/ultralytics/assets/releases/download/v8.4.0/mobileclip2_b.ts
```

Se o arquivo já existir em `models/`, use `ln -sf models/mobileclip2_b.ts mobileclip2_b.ts` para criar um link simbólico. Se o erro informar que falta o módulo `clip`, execute `PYTHONNOUSERSITE=1 python -m pip install git+https://github.com/ultralytics/CLIP.git`. Em seguida, execute o comando de verificação novamente.
:::

## Configurar o modelo de planejamento de tarefas

Defina `llm.profile` em `configs/demo.yaml` para selecionar o backend padrão. Use um nome de arquivo de `configs/llm/` sem a extensão `.yaml`.

O perfil `local_qwen3_vl` aponta `base_url` para o servidor vLLM local em `http://127.0.0.1:8080/v1`.

O perfil padrão `kimi_code` aponta `base_url` para `https://api.kimi.com/coding/v1`.

```yaml
llm:
  profile: kimi_code
```

- Para trocar o backend em uma única execução, passe `--llm` para `wrc-demo`, por exemplo `--llm local_qwen3_vl`. A flag da CLI substitui `llm.profile` em `demo.yaml`.
- Para usar outro modelo com o mesmo backend, atualize `model` no perfil em `configs/llm/`. Para um serviço na nuvem, informe o ID de modelo do provedor. Para o vLLM, use o nome de modelo retornado pelo comando `/v1/models` abaixo.

Siga a aba do seu backend. O script de inicialização pode iniciar o vLLM para o caminho local. No caminho da nuvem, defina a chave de API antes de executar `wrc-demo`. Os dois caminhos executam o YOLOE localmente no dispositivo selecionado por `detector.device` em `configs/demo.yaml`.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Inferência local (GPU NVIDIA)">

Com o ambiente `wrc-demo` ativo, baixe os pesos do Qwen3-VL a partir da raiz do repositório para o servidor vLLM local.

```bash
hf download cyankiwi/Qwen3-VL-2B-Instruct-AWQ-4bit \
  --local-dir models/qwen3-vl-2b-awq-4bit
```

Abra outro terminal e vá para a raiz do repositório. Instale o `uv`, crie um ambiente separado para o vLLM e instale as dependências. Se o ambiente já existir, você pode reutilizá-lo.

```bash
uv venv ~/cosmos3-venv --python 3.13
source ~/cosmos3-venv/bin/activate
uv pip install --torch-backend=auto "vllm>=0.23.0" "transformers>=5.11.0"
```

Quando os pesos e o ambiente estiverem prontos, continue para a etapa de inicialização com hardware real.

:::tip Iniciar e verificar o vLLM separadamente (opcional)
Execute os comandos abaixo para verificar o serviço do modelo com antecedência ou para iniciar o demo diretamente com `wrc-demo --llm local_qwen3_vl`. A opção `--bg` inicia o vLLM em segundo plano.

```bash
bash scripts/start_cosmos3_server.sh --bg
bash scripts/start_cosmos3_server.sh --status
curl --fail --silent --show-error http://127.0.0.1:8080/v1/models
```

Aguarde o último comando retornar a lista de modelos antes de executar o demo. Se o vLLM estiver instalado em outro local, defina `VLLM_VENV_BIN` como o diretório `bin` do ambiente. O log de serviço padrão é `/tmp/vllm_cosmos3.log`.
:::

</TabItem>
<TabItem value="cloud" label="2. Inferência na nuvem (CPU + API)">

O caminho da nuvem usa uma API para o planejamento de tarefas. Ele ainda usa os pesos do YOLOE e o MobileCLIP2-B da seção anterior para a detecção local. Os pesos locais do Qwen3-VL e o vLLM são opcionais nesse caminho.

1. **Escolha um perfil.** Selecione o provedor e confira qual variável de ambiente ele usa.

   | Perfil | Arquivo de configuração | Variável de ambiente da chave de API |
   | --- | --- | --- |
   | `anthropic` | `configs/llm/anthropic.yaml` | `ANTHROPIC_API_KEY` |
   | `openai` | `configs/llm/openai.yaml` | `OPENAI_API_KEY` |
   | `minimax` | `configs/llm/minimax.yaml` | `MINIMAX_API_KEY` |
   | `kimi_code` (padrão) | `configs/llm/kimi_code.yaml` | `KIMI_CODE_API_KEY` |
   | `kimi` (Kimi Open Platform) | `configs/llm/kimi.yaml` | `MOONSHOT_API_KEY` |

   O perfil Kimi Code usa o endpoint da China `https://api.kimi.com/coding/v1` e o modelo `kimi-for-coding` para planejar tarefas a partir das detecções locais do YOLOE. Use uma chave emitida pelo console do Kimi Code. [Configuração da API do Kimi Code](https://www.kimi.com/code/docs/)

2. **Defina a chave de API.** Execute o comando a seguir a partir da raiz do repositório WRC. Digite a chave de API do Kimi Code no prompt oculto e pressione Enter.

   ```bash
   bash scripts/setup_kimi_code_key.sh
   ```

   O script salva a chave em `.kimi-code-api-key` na raiz do repositório. O Git ignora o arquivo, que tem o modo de permissão `600`. O WRC carrega a chave salva quando você inicia o mesmo checkout a partir de um terminal novo. Execute o mesmo comando novamente para substituir a chave. Para os outros provedores da tabela, exporte a variável de ambiente correspondente no terminal em que você inicia o demo.

3. **Verifique no modo Mock.** Ative o `wrc-demo` e execute o comando abaixo. Para outro provedor, substitua o perfil em `--llm kimi_code` por um nome da tabela.

   ```bash
   wrc-demo --camera mock --arm mock --llm kimi_code \
     --task "Survey the workspace and report the objects you find." --no-view --no-serve
   ```

   Confirme que o relatório da tarefa mostra `path: llm` e `success: True`. Comandos comuns como `go home` usam Reflex e podem verificar o fluxo de inicialização.

</TabItem>
</Tabs>

## Calibração mão-olho

Gemini 2, D435i e D405 usam o mesmo procedimento de calibração. A calibração mão-olho estabelece a transformação da câmera para o referencial da base do braço. Recalibre depois de substituir ou mover a câmera. Se o SciPy estiver ausente no ambiente `wrc-demo`, instale-o com `python -m pip install scipy`.

### Procedimento de calibração

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Etapa 1. Preparar a placa de calibração e conectar os dispositivos

Imprima a [placa de calibração ArUco de 100 mm](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/aruco100x100.pdf) em tamanho real. Use o dicionário `4x4_50` e o ID de marcador 0. Meça o comprimento do lado do marcador impresso em metros e passe-o para `--marker-size`.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent4.PNG" alt="Tabuleiro de calibração ArUco posicionado no campo de visão da câmera superior" />
</p>

Confirme que o host reconhece a interface CAN. Se ele não reconhecer o adaptador PCAN-USB do kit, execute `sudo modprobe peak_usb`. Se a interface se chamar `can1`, atualize tanto os comandos quanto `channel` em `sdk/config/rebotarm_rs.yaml`.

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

Liste os modelos e números de série das câmeras.

```bash
wrc-calib-top --list
```

Substitua o placeholder abaixo pelo número de série da câmera superior. O comando bind grava esse valor no perfil de câmera selecionado.

```bash
wrc-calib-top --bind top --serial YOUR_CAMERA_SERIAL
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Etapa 2. Coletar amostras e salvar a calibração

Por padrão, `wrc-calib-top` grava em `extrinsics.source` no perfil de câmera selecionado. O demo de preensão lê a partir do mesmo caminho. Os arquivos padrão são `data/calibration/hand_eye_top.local.json` para Gemini 2, `data/calibration/hand_eye_d435i.local.json` para D435i e `data/calibration/hand_eye_d405.local.json` para D405. Para usar uma calibração existente, aponte `extrinsics.source` no arquivo YAML da câmera correspondente para ela.

:::warning Movimento do braço
A calibração automática move o braço. Antes de começar, verifique a posição zero, fixe o suporte da câmera e a placa de calibração, libere o alcance de movimento do braço e esteja pronto para pará-lo. Antes de amostrar manualmente, confirme que você consegue guiar o braço com segurança.
:::

<Tabs groupId="rebot-agent-calibration-mode" defaultValue="auto">
<TabItem value="auto" label="Amostragem automática">

Colete amostras automaticamente em poses predefinidas. Substitua `0.10` pelo comprimento medido do lado do marcador.

```bash
wrc-calib-top --marker-size 0.10 --n 30
```

</TabItem>
<TabItem value="manual" label="Amostragem manual">

Mova o braço por uma série de poses. Pressione Enter para capturar uma amostra sempre que o marcador estiver claramente visível e estável. Substitua `0.10` pelo comprimento medido do lado do marcador.

```bash
wrc-calib-top --marker-size 0.10 --manual --n 30
```

</TabItem>
</Tabs>

</div>
</section>
</div>

## Executar o demo de preensão visual

O vídeo abaixo mostra o demo de preensão visual no Bilibili.

<div className="video-container">
  <iframe
    width="900"
    height="600"
    src="https://player.bilibili.com/player.html?bvid=BV1aWtz6MEKf&page=1&autoplay=0"
    title="From VLM inference to real-time control on the reBot Arm B601-RS"
    frameBorder="0"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

### Iniciar e interagir

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Etapa 1. Iniciar o demo com hardware real

:::warning Inicialização e operação do braço real
Antes de iniciar, confira a interface CAN, a câmera e a configuração de calibração. Mantenha pessoas e obstáculos fora do espaço de trabalho. Com o braço em uma pose segura, confira a visão da câmera e as detecções de objetos antes de enviar um comando de pick-and-place.
:::

Execute os comandos a partir da raiz do repositório. Os dois métodos de inicialização usam o `camera.profile` configurado na etapa 4.2.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Inferência local (GPU NVIDIA)">

Depois de baixar os pesos e configurar o vLLM, execute os comandos abaixo. `WRC_LLM=local_qwen3_vl` seleciona o perfil local. O script verifica a API do modelo na porta `8080`. Ele reutiliza um servidor que responde ou inicia o vLLM em segundo plano e espera a API antes de iniciar o demo.

```bash
conda activate wrc-demo
sudo -v
WRC_LLM=local_qwen3_vl bash scripts/start_all.sh --repl --real
```

</TabItem>
<TabItem value="cloud" label="2. Inferência na nuvem (CPU + API)">

Execute `wrc-demo` a partir da raiz do repositório. O Kimi Code carrega automaticamente a chave de projeto salva. Para outro provedor, exporte a chave de API no terminal de inicialização e substitua `kimi_code` pelo perfil que você verificou no modo Mock.

```bash
conda activate wrc-demo
wrc-demo --arm rebot_rs \
  --llm kimi_code --interactive --no-view
```

</TabItem>
</Tabs>

**Ajustar a profundidade de inserção da garra**

Se as garras só tocarem a superfície superior do objeto ao fechar, aumente o valor atual de `insertion_depth_m` sob `grasp` em `configs/demo.yaml` em `0.005` (5 mm). Por exemplo, se o valor atual for `0.02`, tente `0.025`. Essa configuração move o ponto de preensão ao longo da direção de aproximação e usa metros.

Salve o arquivo e reinicie o demo. Confira onde as garras tocam o objeto e quanto espaço livre elas têm acima da mesa. Se a preensão ainda estiver alta demais, aumente o valor em 2–3 mm (`0.002`–`0.003` m) de cada vez e teste após cada alteração.

`insertion_depth_m` se aplica a preensões planejadas a partir de uma máscara de segmentação e de uma imagem de profundidade. `pregrasp_offset_m` define a distância entre as poses de pré-preensão e de preensão. Se a execução usar o fallback de oriented bounding box (OBB), aumente `grasp.depth_fraction` para mover o ponto de preensão mais para dentro.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Etapa 2. Observar a cena e enviar uma tarefa

Digite um comando quando o terminal mostrar o prompt `task>`. Se o terminal imprimir uma URL de `LIVESTREAM dashboard`, abra-a em um navegador para ver a visão da câmera e o status da tarefa.

| Comando de exemplo | Ação |
| --- | --- |
| `look around` | Listar os objetos detectados |
| `open the gripper` | Abrir a garra |
| `pick up X and put in Y` | Pegar X e colocá-lo em Y. Use nomes que o detector consiga reconhecer na cena. |
| `go home` | Retornar o braço à pose inicial |

Confira `success`, `path` e `summary` no relatório da tarefa. Para inspecionar chamadas individuais de habilidades e quadros de execução, abra `trace.jsonl` e os quadros-chave no diretório `runs/` correspondente.

</div>
</section>
</div>

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| O comando `wrc-demo` está ausente | Ative o ambiente `wrc-demo` e execute `command -v wrc-demo`. Se ele não retornar um caminho, confira o log de instalação do pip da configuração do ambiente. |
| A câmera está ausente ou o número de série não coincide | Reconecte a câmera e confira a conexão USB e as regras udev. Execute `wrc-calib-top --list` e compare os números de série da câmera no resultado da calibração e no perfil da câmera. |
| A detecção de ArUco está instável ou o residual está alto | Confira o tamanho da impressão, a iluminação e a nitidez do marcador. Certifique-se de que o marcador esteja visível nas poses de amostragem e colete mais amostras válidas. |
| O detector encontra o objeto, mas o ponto de preensão está deslocado ou o IK falha | Confira os extrínsecos mão-olho, o suporte da câmera, a imagem de profundidade e se o objeto está ao alcance. Recalibre depois de mover o suporte. |
| O YOLOE falha ao carregar o codificador de texto | Inicie a partir da raiz do repositório e confira o arquivo ou link simbólico `mobileclip2_b.ts`. Repita a verificação de classes de texto em Preparar o modelo de visão. |
| O modelo na nuvem falha ao inicializar | Confira o modelo, a URL do serviço e a chave de API do perfil. Para o Kimi Code, execute novamente `bash scripts/setup_kimi_code_key.sh` para atualizar a chave. Para outro provedor, confira a variável de ambiente correspondente no terminal de inicialização. |
| A GPU fica sem memória durante a inferência local | Defina `detector.device` do YOLOE como `cpu` para liberar VRAM para o vLLM e, em seguida, confira os logs do vLLM e a configuração de contexto. |
| O fluxo da nuvem informa um erro de inicialização do vLLM | Execute o comando `wrc-demo --llm` da aba da nuvem e configure a chave de API do perfil selecionado. |

## Personalizar a configuração

### Adicionar um perfil de modelo

Para outro serviço compatível com OpenAI Chat Completions, copie `configs/llm/openai.yaml` para um arquivo novo e mantenha `type: openai_compat`. Defina `base_url`, `model` e `env_key` usando a URL da API, o ID do modelo e a variável de ambiente da chave de API do provedor. Escolha um modelo que suporte tool calling. Defina `supports_vision` como `false` se o modelo só precisar dos resultados locais de detecção do YOLOE. O perfil nativo da Anthropic, `configs/llm/anthropic.yaml`, usa `type: anthropic` e lê `ANTHROPIC_API_KEY`.

Verifique o novo perfil com a câmera e o braço Mock. Substitua `custom` pelo nome do arquivo YAML sem a extensão. Use um comando que exija o modelo e confira o caminho de execução no relatório da tarefa.

```bash
wrc-demo --camera mock --arm mock --llm custom \
  --task "Survey the workspace and report the objects you find." --no-view --no-serve
```

### Ajustar a detecção e o pick-and-place

- Adicione os nomes dos objetos da sua cena a `detect_classes` em `configs/demo.yaml`. Ajuste `detector.conf` e confira tanto detecções perdidas quanto falsos positivos.
- Sob `grasp`, ajuste o deslocamento de pré-preensão (`pregrasp_offset_m`), a profundidade de inserção (`insertion_depth_m`) ou a altura de liberação (`release_height_m`). Altere um valor de cada vez e confira a trajetória e a colocação.
- Se a calibração estiver correta e você vir um deslocamento de translação consistente, ajuste `x`, `y` e `z` em `extrinsics.hand_eye_compensation_m` do perfil da câmera. Os valores estão em metros.
- `safety` define o espaço de trabalho do TCP, a folga em relação à mesa, as margens das juntas e o tempo limite de percepção. Ao ajustar os limites das juntas, mantenha `limit_margin` do IK maior que `joint_margin` da verificação de segurança e valide a alteração primeiro no modo Mock.

## Estender o projeto

### Adicionar uma habilidade

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Etapa 1. Implementar o método da habilidade

Implemente `skill_<name>()` em `SkillRuntime` em `src/wrc_demo/skills/runtime.py`. Valide as entradas antes de executar a habilidade e use `self.arm` para acessar a interface do braço com verificações de segurança.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Etapa 2. Registrar a especificação da ferramenta

Defina o nome da ferramenta, a descrição, os tipos de parâmetro e os parâmetros obrigatórios em `TOOL_SPECS`. O rastreamento registra as chamadas despachadas por `SkillRuntime.execute()`. O gateway MCP expõe ferramentas com base na especificação e em suas regras de filtragem.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### Etapa 3. Registrar habilidades que movem o braço

Adicione as habilidades que movem o braço a `_MOTION_SKILLS` para que o runtime pause as atualizações das crenças do modelo do mundo durante o movimento. Você também pode registrar comandos de texto comuns em `src/wrc_demo/agent/reflex.py` para despachá-los diretamente a uma habilidade.

</div>
</section>
</div>

### Estender a percepção e o planejamento de preensão

- Para adicionar um detector, implemente a interface em `src/wrc_demo/perception/detector.py` e retorne uma lista de instâncias `Detection`. Registre-o em `_make_detector()` em `apps/demo.py`.
- Para adicionar um planejador de preensão, gere candidatos `Grasp` em `src/wrc_demo/grasping/` e conecte-os à filtragem de candidatos, ao IK e às verificações de segurança existentes por meio de `SkillRuntime._plan_grasps()`.

## Visão geral da arquitetura

| Módulo | Responsabilidade |
| --- | --- |
| `apps/` | Pontos de entrada de CLI, pré-visualização ao vivo e servidor MCP |
| `agent/` | Reflex, Habit, orquestração de LLM e rastreamento |
| `perception/`, `memory/` | Fluxos da câmera, detecção, localização de objetos e memória da cena |
| `calibration/` | Estimar extrínsecos mão-olho usando ArUco, intrínsecos da câmera e cinemática direta do Pinocchio |
| `grasping/` | Gerar e filtrar candidatos de preensão |
| `skills/`, `control/`, `safety/` | Despachar habilidades, resolver cinemática e verificar waypoints da trajetória |

O detector usa o quadro mais recente da câmera. O modelo do mundo rastreia as posições dos objetos usando profundidade e extrínsecos. O planejador pode gerar candidatos a partir de máscaras de imagem no referencial da câmera ou de oriented bounding boxes no referencial da base. Quando o GraspGen-X está habilitado e o serviço está disponível, o planejador também inclui candidatos aprendidos. Cada caminho produz o mesmo tipo de dados `Grasp`. Os candidatos passam pela filtragem de largura da garra, pelo IK e pelas verificações de segurança antes da execução.

Cada tarefa de pick-and-place registra o caminho de decisão, as chamadas de habilidades e os quadros-chave. Use o rastreamento em `runs/` para identificar se uma falha ocorreu durante a localização, a filtragem de candidatos ou a execução do movimento.

## Referências

- [Código-fonte e documentação do wrc_demo](https://github.com/TheMoonAstronaut/wrc)
- [Primeiros passos do reBot Arm B601-RS](https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/)
- [Demo de preensão visual do reBot Arm B601-RS](https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_rs_grasping_demo/)
