---
description: Use o Google Antigravity e o plugin Google DeepMind Robotics para controlar o SO-101 com um agente de IA, combinando conversas em linguagem natural, calibração automática e preensão autônoma.
title: Controle o SO-101 com o Google Antigravity e o DeepMind
slug: /so_arm101_google_deepmind_plugin_control
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-101
  - Google Antigravity
  - Google DeepMind
  - DeepMind Robotics
  - agente de IA
  - calibração automática
  - controle por linguagem natural
  - preensão autônoma
  - LeRobot
sku: 114993666,114993667
last_update:
  date: 12/02/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-12-02'
updatedAt: '2026-12-02'
url: https://wiki.seeedstudio.com/pt-br/so_arm101_google_deepmind_plugin_control/
---

import '/src/css/rebot-wiki-style.css';

# Controle o SO-ARM com o DeepMind

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-101 robotic arm kit"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira o kit SO-101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Conecte o **SO-101** ao **Google Antigravity** e instale o **plugin Google DeepMind Robotics** para descrever tarefas do braço robótico a um **agente de IA** por meio de conversas em linguagem natural. O agente orienta você nas verificações do ambiente, na calibração automática e na preensão autônoma. Com o Gemini 4 Hydrogen controlando o SO-101, todo o processo, da configuração inicial à conclusão de uma tarefa de pegar e posicionar, leva apenas 20 minutos, sem coleta de dados, muito menos tempo do que nos fluxos de desenvolvimento anteriores.

[Leia a publicação do Google Developers Blog sobre o Gemini 4 Hydrogen para robótica](https://developers.googleblog.com/gemini-hydrogen-for-robotics/)

Este tutorial começa fazendo o braço acenar e, em seguida, usa o exemplo de pegar uma banana da mesa para demonstrar como transformar instruções em uma conversa em ações físicas com o SO-101.

## Demonstração em vídeo

<div style={{width: '100%', maxWidth: '800px', aspectRatio: '16 / 9', margin: '0 auto'}}>
  <iframe
    src="https://www.youtube.com/embed/2J5zoJ_ghfk?autoplay=0"
    title="SO-101 with Google Antigravity and DeepMind AI Agent Video Demo"
    width="100%"
    height="100%"
    style={{border: 0, display: 'block'}}
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

[Assista no YouTube](https://youtu.be/2J5zoJ_ghfk)

## 1. Baixe o Google Antigravity

Baixe e instale o Google Antigravity para seu sistema operacional na [página de download do Google Antigravity](https://antigravity.google/download#antigravity-2). Use-o como seu ambiente de trabalho para conversar com o agente de IA e configurar o SO-101.

## 2. Instale o plugin DeepMind Robotics

No Google Antigravity, abra a página de plugins, pesquise por **Robotics** e instale o plugin para fornecer ao agente de IA as ferramentas de robótica necessárias para configurar e controlar o SO-101.

![Instale o plugin DeepMind Robotics no Google Antigravity para o SO-101](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/1.webp)

## 3. Selecione um modelo para o agente de IA

Selecione o Gemini 4 Hydrogen ou um modelo posterior. Novos usuários podem experimentar o Gemini 4 Hydrogen com a cota de avaliação fornecida.

![Selecione o modelo do agente de IA no Google Antigravity](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/2.webp)

## 4. Controle o SO-101 por meio de conversas em linguagem natural

Antes de começar, verifique se o LeRobot está instalado no ambiente do SO-101 e consegue ler os arquivos de calibração do braço.

Quando tudo estiver pronto, insira o seguinte prompt no Google Antigravity para que o agente de IA faça o SO-101 acenar:

```text
Connect to my SO-101 robotic arm and make it wave.
```

## 5. Configure a calibração automática e a preensão com o agente de IA

Informe ao agente de IA qual objeto você deseja que o SO-101 pegue, qual repositório de plugin usar e como você preparou os marcadores de calibração. O exemplo abaixo usa uma banana. Você também pode solicitar primeiro a calibração automática e depois configurar a preensão autônoma em uma conversa posterior.

<style>{`
  .deepmind-prompt pre,
  .deepmind-prompt pre code {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .deepmind-prompt pre code {
    display: block;
    float: none;
  }
`}</style>

<div className="deepmind-prompt">

```text
I want to use the Google DeepMind Robotics plugin in Google Antigravity so that an AI Agent can control my SO-101 and pick up a banana from the table. The plugin repository is https://github.com/google-deepmind/robotics-antigravity-plugin.git. I have already attached red triangular markers to the arm to help with calibration. Please guide me through environment checks, automatic calibration, and autonomous grasping.
```

</div>

### Fixe os marcadores de calibração no SO-101

Fixe os marcadores triangulares vermelhos de calibração conforme mostrado abaixo:

![Posicionamento dos marcadores triangulares vermelhos para calibração automática do SO-101](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/3.webp)

### Configure as câmeras superior e de pulso

- Uma câmera RGB superior.
- Uma câmera RGB montada no pulso.

## 6. Conclua a calibração automática e inicie a preensão autônoma

Desocupe a mesa antes de iniciar a calibração automática. Aguarde o agente de IA concluir a calibração do SO-101 e, em seguida, posicione os objetos-alvo e os acessórios para posicionamento. Continue a conversa em linguagem natural, informando ao agente o que pegar e onde colocar, e prossiga com a tarefa de preensão autônoma.

## Referências

- [Repositório do plugin Google DeepMind Robotics](https://github.com/google-deepmind/robotics-antigravity-plugin)
- [Guia de inicialização do SO-101](https://github.com/google-deepmind/robotics-antigravity-plugin/blob/main/plugins/robotics/skills/so101-bringup/SKILL.md)
