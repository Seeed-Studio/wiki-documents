---
description: Instale e use a habilidade oficial de desenvolvimento C++ para reCamera 2002 com agentes de programação com IA para criar a estrutura de projetos, converter modelos, realizar compilação cruzada, implantar e verificar aplicações SG200X.
title: Usar a habilidade
keywords:
  - reCamera
  - reCamera 2002
  - Agente de programação com IA
  - Habilidades de agentes
  - SG200X
  - RISC-V
  - IA na borda
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_2002_development_cpp_skill
sidebar_position: 6
last_update:
  date: '2026-12-04'
  author: Go
createdAt: '2026-11-20'
updatedAt: '2026-12-04'
url: https://wiki.seeedstudio.com/pt-br/recamera_2002_development_cpp_skill/
---

import AgentSkillsInstaller from '@site/src/components/recamera/agentSkills';

# Use a habilidade para desenvolver aplicações para reCamera 2002

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp" alt="reCamera 2002 AI coding agent skill" /></div>

## Introdução

O [reCamera 2002 C++ Dev Toolkit](https://github.com/Seeed-Projects/recamera-2002-cpp-dev) reúne um fluxo de trabalho C++ reproduzível para a reCamera 2002 (SG200X) em uma habilidade de agente. Após a instalação, seu agente de programação pode gerar um espaço de trabalho de demonstração, preparar modelos, realizar a compilação cruzada de binários RISC-V, executar testes básicos no host, empacotar artefatos, implantar via SSH e coletar evidências.

A habilidade é orientada por configuração: `demo.json` descreve o que a demonstração deve fazer, cada etapa é um comando e as etapas offline devem ser concluídas com sucesso antes de envolver um dispositivo.

:::note
Esta habilidade é destinada à **reCamera 2002 com o SoC SG200X** (OS >= 0.2.4). Ela **não** é destinada à reCamera Pro / RV1126B / RKNN. Para a reCamera Pro, use a [habilidade para reCamera Pro](/pt-br/recamera_pro_development_cpp_skill/).
:::

## O que a habilidade pode fazer

- **Gerar um espaço de trabalho de demonstração** a partir de `demo.json`: estrutura de diretórios, scripts de compilação e código inicial
- **Obter ou converter modelos**: modelos hospedados pela Seeed ou ONNX → `.cvimodel` com TPU-MLIR
- **Realizar compilação cruzada** de demonstrações C/C++ para RISC-V com a cadeia de ferramentas Xuantie e o SDK SG200X
- **Executar testes básicos no host** sem um dispositivo, para detectar erros de lógica antes da implantação
- **Empacotar** artefatos determinísticos com hashes para uma entrega reproduzível
- **Implantar via SSH**, verificar o dispositivo e diagnosticar falhas
- **Iniciar um visualizador ao vivo** com vídeo H.264 via UDP, sobreposições de detecção e ajuste de parâmetros
- **Capturar evidências** e avaliar a saída em relação a uma referência

## Ambiente compatível

| Item | Configuração compatível |
| --- | --- |
| Dispositivo | Seeed reCamera 2002 (SG200X), OS >= 0.2.4 |
| SoC | SG200X |
| Arquitetura de destino | riscv64 Linux |
| Formato do modelo | `.cvimodel` (TPU-MLIR / CVI) |
| Host | Linux x86_64 (macOS para validação no host; Windows via WSL2) |
| Agentes compatíveis | Claude Code, Codex, Gemini CLI |
| Não compatível | reCamera Pro / RV1126B / RKNN |

## Instalar a habilidade

<AgentSkillsInstaller skill="recamera-2002" />

Após a instalação, mantenha o nome do diretório da habilidade como `recamera-2002-cpp-dev`. O mesmo diretório pode atender a vários agentes. Se a habilidade não aparecer na sessão atual, reinicie o agente.

## Usar a habilidade: passo a passo de contagem de pessoas

Após instalar a habilidade, você não precisa executar cada script manualmente. Descreva o objetivo ao seu agente de programação e ele seguirá o fluxo de trabalho da habilidade. A seguir, apresentamos uma sessão real de desenvolvimento secundário para contagem de pessoas.

### 1. Descreva a tarefa

Digite isto no Claude Code / Codex:

```text
Use the recamera-2002-cpp-dev skill to implement people counting in the camera view.
```

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera-people-counter-status-en.png" alt="Starting a people counting task with the recamera-2002-cpp-dev skill" />
  <p><em>O agente cuida automaticamente da validação, compilação cruzada, empacotamento, implantação e visualização ao vivo</em></p>
</div>

A partir daqui, você não precisa executar nenhum script manualmente. O agente segue a habilidade desde a geração do espaço de trabalho até a visualização ao vivo no dispositivo e, em seguida, exibe `LIVE_URL`.

### 2. Implante e abra a página ao vivo

O agente executa automaticamente a verificação → instalação → inicialização, abre o visualizador no host e exibe `LIVE_URL`.

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_count.png" alt="People counting count" />
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_result.png" alt="People counting result in the reCamera Live page" />
  <p><em>reCamera Live: visualização ao vivo, caixas de pessoas, linha de contagem, painel de parâmetros e registro do dispositivo</em></p>
</div>

A página mostra a visualização ao vivo, as caixas de pessoas e as contagens de entrada e saída; as alterações na linha de contagem e na ROI entram em vigor imediatamente.

### 3. Faça ajustes

Continue a conversa:

```text
Move the counting line up and shrink the ROI to the lower half of the frame.
```

```text
Increase the track confirmation frames from 2 to 3 to reduce false counts.
```

```text
Publish the current count and in/out totals to Home Assistant over MQTT.
```

O agente modifica o projeto, recompila, implanta novamente e reutiliza o mesmo fluxo de verificação.

## Referência de comandos

Apenas os dois pontos de entrada mais comuns são apresentados aqui. Para consultar o conjunto completo de comandos, parâmetros e ressalvas, veja o repositório oficial:

- [README.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/README.md)
- [SKILL.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/SKILL.md)

```bash
# Create a workspace with the live transport skeleton
python3 scripts/new_demo.py --name my_live --task detection --live udp --out ~/reCamera_demo

# Deploy and open the live page
python3 scripts/launch_demo.py --demo-dir ~/reCamera_demo/my_live --host <device-ip>
```

## Fluxo de trabalho de desenvolvimento

1. **Gere** o espaço de trabalho a partir de `demo.json`.
2. **Valide** a configuração do projeto offline.
3. **Compile** o binário RISC-V e registre o bloqueio da cadeia de ferramentas.
4. **Execute testes básicos** da lógica no host sem um dispositivo.
5. **Empacote** um arquivo determinístico com hashes dos artefatos.
6. **Implante** via SSH e verifique o dispositivo.
7. **Capture evidências** e avalie o resultado em relação a uma referência.

Por padrão, a habilidade compila e inspeciona os artefatos localmente. A transferência de arquivos, as alterações de serviços e a execução no dispositivo ocorrem somente quando você as solicita e autoriza explicitamente.

## Solução de problemas

| Problema | Possível causa | Solução |
| --- | --- | --- |
| A habilidade não está listada | O agente não recarregou seu diretório de habilidades | Reinicie o agente e verifique o caminho de instalação mostrado acima |
| A compilação cruzada falha | Xuantie GCC 10.2.0, SDK SG200X ou `SG200X_SDK_PATH` ausente | Use um host Linux/WSL2 e execute novamente a verificação do ambiente |
| A conversão do modelo falha | TPU-MLIR ou o pacote `onnx` está ausente, ou o contrato do modelo é incompatível | Instale as dependências opcionais e inspecione primeiro a entrada e a saída do modelo |
| A implantação via SSH falha | O dispositivo está inacessível ou a senha não foi definida | Verifique a conexão USB/RNDIS e defina `RECAMERA_PASSWORD` |
| O binário é executado no host, mas não no dispositivo | Arquitetura incorreta ou biblioteca C incompatível | Verifique se o ELF é riscv64 e corresponde ao sysroot do SG200X |
| A visualização ao vivo não mostra detecções | A seção `live` está incompleta ou a detecção não foi implementada | Corrija a demonstração antes de declarar sucesso; informe `placeholder` ou `degraded` com transparência |

## Recursos

- [Repositório do reCamera 2002 C++ Dev Toolkit](https://github.com/Seeed-Projects/recamera-2002-cpp-dev)
- [Desenvolvimento na reCamera com C/C++](https://wiki.seeedstudio.com/pt-br/recamera_develop_with_c_cpp/)
- [Especificações de hardware da reCamera 2002](https://wiki.seeedstudio.com/pt-br/recamera_2002_series_hardware_and_specs/)
- [Habilidade de desenvolvimento para reCamera Pro](https://wiki.seeedstudio.com/pt-br/recamera_pro_development_cpp_skill/)

## Perguntas e respostas

### Posso usar esta habilidade com a reCamera Pro?

Não. Esta habilidade é destinada apenas à **reCamera 2002 (SG200X)**. Para a reCamera Pro (RV1126B / RKNN), use a [habilidade de desenvolvimento para reCamera Pro](/pt-br/recamera_pro_development_cpp_skill/).

### Como exportar registros para solucionar problemas?

Se a implantação ou a visualização ao vivo falhar, reúna os registros da demonstração no host e os registros do dispositivo em um único arquivo:

```bash
# On the host: pack the demo workspace logs and evidence
cd ~/reCamera_demo/my_live
tar -czf recamera-2002-host-logs.tar.gz logs/ evidence/ 2>/dev/null || true

# Collect device-side logs over SSH
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; tar -czf /tmp/recamera-2002-device-logs.tar.gz -C /var/log . /tmp/dmesg.log 2>/dev/null" || true
scp recamera@<device-ip>:/tmp/recamera-2002-device-logs.tar.gz .
```

Envie os arquivos junto com uma descrição do problema, o modelo do hardware e a versão do sistema operacional da reCamera para **techsupport@seeed.io**.

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes níveis de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
