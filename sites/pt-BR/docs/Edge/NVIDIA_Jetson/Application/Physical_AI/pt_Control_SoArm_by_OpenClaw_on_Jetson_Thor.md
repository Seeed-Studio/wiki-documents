---
description: Este wiki mostra como controlar o SO-Arm no Jetson Thor com OpenClaw e LeRobot.
title: Controlar SO-Arm com OpenClaw no Jetson Thor
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/openclaw/soarm_claw.webp
slug: /ai_robotics_control_soarm_by_openclaw_on_jetson_thor
sku: 100060965 | 100046482
last_update:
  date: 03/09/2026
  author: youjiang
createdAt: '2026-03-09'
url: https://wiki.seeedstudio.com/pt-br/ai_robotics_control_soarm_by_openclaw_on_jetson_thor/
updatedAt: '2026-09-23'
---

# Controlar SO-Arm com OpenClaw no Jetson Thor

## Introdução

Este wiki explica como combinar OpenClaw e LeRobot no Jetson Thor para controlar um SO-Arm com um agente de IA local.

**NVIDIA Jetson AGX Thor** é uma plataforma de IA de borda de alto desempenho projetada para robótica e cargas de trabalho de IA física, fornecendo forte capacidade de computação local para percepção, planejamento e controle.

**SO-Arm** é uma plataforma de braço robótico de baixo custo e código aberto (SO-ARM100/SO-ARM101) amplamente utilizada para experimentos de IA incorporada, teleoperação e desenvolvimento de tarefas de manipulação.

**OpenClaw** é um framework de agente de IA que pode orquestrar ferramentas e modelos locais. Neste projeto, o OpenClaw é usado como a interface de controle de alto nível, enquanto o LeRobot fornece a comunicação de baixo nível com os motores e utilitários de calibração para o SO-Arm.

<div align="center">
    <img width={900} 
     src="https://files.seeedstudio.com/wiki/reComputer-Jetson/openclaw/soarm_claw.png" alt="Garra SO-Arm acoplada ao braço robótico para controle do OpenClaw" />
</div>

:::note
Neste guia, o OpenClaw cuida do planejamento do agente e da orquestração de tarefas, enquanto a execução de movimento do SO-Arm é tratada pelo LeRobot.
:::

## Sumário

1. [Preparação de Hardware](#preparação-de-hardware)
2. [Configuração do Sistema no Jetson Thor](#configuração-do-sistema-no-jetson-thor)
3. [Instalar Ollama e Executar um LLM Local](#instalar-ollama-e-executar-um-llm-local)
4. [Instalar OpenClaw no Jetson Thor](#instalar-openclaw-no-jetson-thor)
5. [Conectar e Calibrar SO-Arm](#conectar-e-calibrar-so-arm)
6. [Executar Demo de Controle](#executar-demo-de-controle)
7. [Referências](#referências)

## Preparação de Hardware

### Lista de Dispositivos

- 1x Kit de Desenvolvimento NVIDIA® Jetson AGX Thor™
- 1x SO-ARM101 Braço de IA de Baixo Custo

<div class="table-center">
<table style={{ textAlign: 'center' }}>
    <tr>
        <th> Kit de Desenvolvimento NVIDIA® Jetson AGX Thor™ </th>
        <th> SO-ARM101 Braço de IA de Baixo Custo </th>
    </tr>
    <tr>
        <td>
            <div style={{textAlign:'center'}}>
                <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/i/m/image-kit-3.png" style={{width:400, height:'auto'}} alt="Foto da lista de dispositivos mostrando os componentes e acessórios do kit SO-Arm"/>
            </div>
        </td>
        <td>
            <div style={{textAlign:'center'}}>
                <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-100046482-so-arm-101-assembled-kit-pro.jpg" style={{width:400, height:'auto'}} alt="Kit SO-Arm 101 Pro montado com braço robótico e base"/>
            </div>
        </td>
    </tr>
    <tr>
        <td>
            <div class="get_one_now_container" style={{textAlign: 'center'}}>
                <a class="get_one_now_item" href="https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-Developer-Kit-p-9965.html">
                    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
                </a>
            </div>
        </td>
        <td>
            <div class="get_one_now_container" style={{textAlign: 'center'}}>
                <a class="get_one_now_item" href="https://www.seeedstudio.com/SO-ARM-101-Assembled-Kit-Pro-p-6691.html">
                    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
                </a>
            </div>
        </td>
    </tr>
</table>
</div>

### Fiação e Conexão

- Conecte a placa controladora do SO-Arm ao Thor via USB.
- Conecte o adaptador de energia DC correspondente à placa controladora do SO-Arm.
- Ligue o Thor e depois ligue a placa controladora do braço.

### Checklist de Inicialização

- Thor inicializa normalmente e a rede está disponível.
- Os LEDs da placa controladora do SO-Arm estão acesos.
- O dispositivo serial aparece após a conexão USB.

```bash
ls /dev/ttyACM*
```

Se um nó serial for detectado na saída do terminal, a conexão de hardware está correta.

<div align="center">
    <img width={900} 
     src="https://files.seeedstudio.com/wiki/reComputer-Jetson/openclaw/check_serial.png" alt="Lista de verificação de inicialização mostrando o status da porta serial do SO-Arm" />
</div>

## Configuração do Sistema no Jetson Thor

### Atualizar Pacotes do Sistema

```bash
sudo apt update
sudo apt install -y nvidia-jetpack git curl ffmpeg python3-pip
python3 -m pip install -U pip
```

### Instalar Dependências Principais

Instale o Miniconda (recomendado):

```bash
wget https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-aarch64.sh
chmod +x Miniconda3-latest-Linux-aarch64.sh
./Miniconda3-latest-Linux-aarch64.sh
source ~/.bashrc
```

<div align="center">
    <img width={900} 
     src="https://files.seeedstudio.com/wiki/reComputer-Jetson/openclaw/conda.png" alt="Tela de criação do ambiente Conda instalando as dependências do OpenClaw" />
</div>

Crie o ambiente LeRobot:

```bash
conda create -y -n lerobot python=3.12
conda activate lerobot
pip install 'lerobot[feetech]'
pip uninstall torch torchvision
pip install torch torchvision --index-url https://pypi.jetson-ai-lab.io
```

Instale o Pinocchio no ambiente LeRobot:

```bash
conda install mamba -y
mamba install -c conda-forge pinocchio pinocchio-python libpinocchio -y
```

### Verificar CUDA e Dispositivos Periféricos

```bash
python -c "import torch; print(torch.cuda.is_available())"
lerobot-find-port
```

Resultado esperado:

- `torch.cuda.is_available()` imprime `True`
- portas seriais do braço são detectadas (por exemplo `/dev/ttyACM0`)

## Instalar Ollama e Executar um LLM Local

Instale o Ollama:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Baixe um modelo:

```bash
ollama pull qwen3.5:35b
```

:::info
Este guia usa `qwen3.5:35b` como exemplo. Você pode substituí-lo por outro modelo Ollama com base nas suas restrições de desempenho e memória.
:::

## Instalar OpenClaw no Jetson Thor

### Instalar OpenClaw

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

### Configurar Parâmetros de Execução

Edite `~/.openclaw/openclaw.json` e defina o Ollama como provedor de modelo padrão:

<details>

<summary> openclaw.json </summary>

```json
{
  "agents": {
    "defaults": {
      "compaction": {
        "mode": "safeguard"
      },
      "maxConcurrent": 4,
      "model": {
        "primary": "ollama/qwen3.5:35b"
      },
      "subagents": {
        "maxConcurrent": 8
      },
      "workspace": "/home/seeed/.openclaw/workspace"
    },
    "list": [
      {
        "id": "main",
        "tools": {
          "profile": "full"
        }
      }
    ]
  },
  "commands": {
    "native": "auto",
    "nativeSkills": "auto",
    "ownerDisplay": "raw",
    "restart": true
  },
  "gateway": {
    "auth": {
      "mode": "token",
      "token": "98aefed421e9a506a3174dab0575fd3cc36c9d15b856a894"
    },
    "bind": "loopback",
    "mode": "local",
    "nodes": {
      "denyCommands": [
        "camera.snap",
        "camera.clip",
        "screen.record",
        "contacts.add",
        "calendar.add",
        "reminders.add",
        "sms.send"
      ]
    },
    "port": 18789,
    "tailscale": {
      "mode": "off",
      "resetOnExit": false
    }
  },
  "messages": {
    "ackReactionScope": "group-mentions"
  },
  "meta": {
    "lastTouchedAt": "2026-03-10T06:45:16.014Z",
    "lastTouchedVersion": "2026.3.8"
  },
  "models": {
    "providers": {
      "ollama": {
        "api": "ollama",
        "apiKey": "ollama-local",
        "baseUrl": "http://127.0.0.1:11434",
        "models": [
          {
            "contextWindow": 262144,
            "cost": {
              "cacheRead": 0,
              "cacheWrite": 0,
              "input": 0,
              "output": 0
            },
            "id": "qwen3.5:35b",
            "input": [
              "text",
              "image"
            ],
            "name": "qwen3.5:35b",
            "reasoning": true
          },
          {
            "contextWindow": 262144,
            "cost": {
              "cacheRead": 0,
              "cacheWrite": 0,
              "input": 0,
              "output": 0
            },
            "id": "qwen3.5",
            "input": [
              "text",
              "image"
            ],
            "name": "qwen3.5",
            "reasoning": true
          }
        ]
      }
    }
  },
  "session": {
    "dmScope": "per-channel-peer"
  },
  "tools": {
    "profile": "coding"
  },
  "wizard": {
    "lastRunAt": "2026-03-10T02:17:28.382Z",
    "lastRunCommand": "onboard",
    "lastRunMode": "local",
    "lastRunVersion": "2026.3.8"
  }
}

```
</details>

:::note
Opcional: você também pode usar diretamente o script fornecido pelo Ollama para configurar rapidamente o arquivo de configuração do OpenClaw.
`ollama launch openclaw --model qwen3.5`
:::

### Mais Configurações

Instale a skill de controle do SO-Arm:

- Baixe a [soarm-control Skill](https://clawhub.ai/yuyoujiang/soarm-control)
- Extraia para `~/.openclaw/workspace/skills`

Prepare o arquivo de descrição do robô:

- Baixe o [SO-ARM101 URDF](https://github.com/TheRobotStudio/SO-ARM100/blob/main/Simulation/SO101/so101_new_calib.urdf)
- Mova-o para `~/.openclaw/workspace/skills/soarm-control/references`

[Opcional] Adicionar modelo de detecção: 
- Treine um modelo de detecção (YoloV11n) conforme referência [aqui](https://wiki.seeedstudio.com/pt-br/How_to_Train_and_Deploy_YOLOv8_on_reComputer/)
- Mova o modelo de detecção (`best.pt`) para `~/.openclaw/workspace/skills/soarm-control/scripts`


Reinicie o gateway do OpenClaw:

```bash
openclaw gateway restart
```

Abra o WebUI:

```text
http://127.0.0.1:18789/wiki
```

<div align="center">
    <img width={900} 
     src="https://files.seeedstudio.com/wiki/reComputer-Jetson/openclaw/webui.png" alt="Página de configuração da OpenClaw web UI para controlar o SO-Arm" />
</div>

## Conectar e Calibrar SO-Arm

### Permissão e Detecção da Porta Serial

```bash
conda activate lerobot
lerobot-find-port
sudo chmod 666 /dev/ttyACM*
```

### Calibração Inicial

Calibre o braço seguidor:

```bash
lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=openclaw_soarm
```

Os arquivos de calibração são salvos em:

`~/.cache/huggingface/lerobot/calibration/`

:::note
Para um passo a passo completo de calibração, consulte:
[SO-Arm no LeRobot - Calibrate](https://wiki.seeedstudio.com/pt-br/lerobot_so100m_new/#calibrate)
:::

## Executar Demo de Controle

### Iniciar Serviço de Backend

Certifique-se de que os ambientes OpenClaw e LeRobot estão prontos:

```bash
openclaw gateway restart

conda activate lerobot
cd ~/.openclaw/workspace/skills/soarm-control 
bash scripts/start_server.sh &
```

### Executar Tarefa de Movimento Básico

Na OpenClaw WebUI, insira instruções de controle do robô. O OpenClaw irá analisar seu prompt e chamar a skill `soarm-control` instalada para mover o braço até a posição alvo.

<div class="video-container">
  <iframe width="800" height="450" src="https://www.youtube.com/embed/T_uh1N8Fxe4" title="Control SoArm Pick Up by OpenClaw on Jetson Thor" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Referências

- https://docs.openclaw.ai/
- https://wiki.seeedstudio.com/pt-br/local_openclaw_on_recomputer_jetson/
- https://unstabledemos.com/tutorials/openclaw-orin-nano/
- https://wiki.seeedstudio.com/pt-br/lerobot_so100m_new/
- https://github.com/huggingface/lerobot
- https://github.com/TheRobotStudio/SO-ARM100

## Suporte Técnico e Discussão de Produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
