---
description: Conecte o SenseCAP Indicator ao Muse, o assistente de IA no aplicativo Muse - grave o firmware do Muse, vincule o dispositivo, converse por texto, deixe o Muse desenhar na tela de 4 polegadas e leia os sensores integrados.
title: SenseCAP Indicator para Muse
keywords:
  - SenseCAP Indicator
  - Muse
  - muse.ai
  - assistente de IA
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.webp
slug: /sensecap_indicator_for_muse
sidebar_position: 10
last_update:
  date: 12/04/2026
  author: Clair
createdAt: '2026-12-04'
url: https://wiki.seeedstudio.com/pt-br/sensecap_indicator_for_muse/
---

# SenseCAP Indicator para Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" alt="The SenseCAP Indicator running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) é o assistente de IA no aplicativo Muse. Com o [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código aberto, seu SenseCAP Indicator se torna um **dispositivo Muse**: ele se conecta à sua rede Wi-Fi e se comunica com o Muse, e você controla tudo **conversando em linguagem natural** no aplicativo. Veja o que os dois podem fazer juntos:

- **Exibir conteúdo na tela colorida de 4 polegadas e 480×480** — o principal recurso. O Muse cria e envia o que atende à sua solicitação: um cartão de previsão do tempo, uma foto como porta-retrato de mesa, uma nota ou lista de tarefas, uma contagem regressiva. Cada atualização da tela leva alguns segundos para chegar, então pense em uma **apresentação de slides lenta, não em vídeo ao vivo** — cada tela é uma imagem enviada pelo Muse.
- **Conversar por texto** — o Indicator não tem microfone nem alto-falante, então você digita no aplicativo; a resposta aparece tanto no aplicativo quanto na tela do dispositivo.
- **Monitorar o ar do ambiente (D1S / D1Pro)** — o Muse lê os sensores integrados de CO₂ e tVOC, além da temperatura e umidade do Grove AHT20, e responde com valores em tempo real. As variantes D1 e D1L não têm sensores.
- **Monitorar sua rede doméstica** — o firmware pode verificar sua rede local, e o Muse pode informar o que está conectado.
- **Fazer coisas que o dispositivo original nunca poderia fazer** — o SDK permite adicionar seus próprios comandos ao firmware, e o Muse os usará como qualquer comando integrado.

Esta página orienta você por todo o processo:

- **Para todos** — grave o firmware do Muse com a ferramenta de gravação na web, vincule o dispositivo no aplicativo Muse e comece a conversar.
- **Para desenvolvedores** — os três repositórios do ecossistema Muse Gadget, como orientar seu agente de programação com IA usando o AGENTS.md do SDK e um exemplo completo: adicionar um temporizador pomodoro ao firmware com uma única frase.

## Pré-requisitos

- SenseCAP Indicator (D1, D1S, D1Pro, D1L) — os recursos de sensores de ar exigem um D1S ou D1Pro
- Cabo de dados USB Type-C
- O aplicativo Muse, com sua conta muse.ai conectada
- Uma rede Wi-Fi de 2,4 GHz (redes corporativas com autenticação secundária não são compatíveis)

## Etapa 1: Obtenha um token e grave o firmware

Todo dispositivo Muse precisa do seu **token do SDK** para ser pareado — ele é enviado ao dispositivo por USB pela ferramenta de gravação na web durante a etapa abaixo, e o dispositivo o mantém após as atualizações. Obtenha-o primeiro:

1. Entre em [gadgets.muse.ai](https://gadgets.muse.ai) com sua conta muse.ai e abra **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Marque a caixa de seleção dos termos e clique em **Generate token** — é gratuito:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copie** o token `mgst_…` gerado e guarde-o (você pode copiá-lo novamente mais tarde em **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

Agora grave o firmware do Muse com a [ferramenta de gravação na web](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

3. Abra a ferramenta de gravação na web no Chrome/Edge e **cole seu token do SDK** no campo **SDK token**, depois selecione **Seeed Studio SenseCAP Indicator** na lista de placas e clique em **Connect & install** — selecione a porta com **USB-SERIAL CH340** no nome (`COMx` no Windows, `/dev/ttyUSB*` no Linux/WSL; o outro dispositivo USB exibido pelo Indicator é seu núcleo de sensores RP2040, não a porta de gravação):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" alt="Web flasher: pick the SenseCAP Indicator and Connect & install" width="500"/></p></a>
</div>

4. Na janela pop-up, clique em **Install Muse Gadget (Seeed Studio SenseCAP Indicator)**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" alt="Install Muse Gadget (Seeed Studio SenseCAP Indicator)" width="500"/></p></a>
</div>

5. O instalador solicita que você **apague o dispositivo** — marque **Erase device** e clique em **Next**, depois confirme com **Install**. Ao contrário do Watcher, o Indicator não armazena dados de pareamento de fábrica que seriam sobrescritos pelo firmware do Muse, portanto é seguro apagá-lo. (Para voltar ao firmware original da Seeed mais tarde, grave-o novamente com o [Flash Download Tool](https://wiki.seeedstudio.com/pt-br/SenseCAP_Indicator_How_To_Flash_The_Default_Firmware).)

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_03_erase.png" alt="Erase device: tick and Next" width="450"/></p>
</div>

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_04_confirm.png" alt="Confirm Installation: click Install" width="450"/></p>
</div>

6. A gravação leva **cerca de 2 minutos** — mantenha a aba em primeiro plano. Quando aparecer **Done**, o Indicator reiniciará no Muse com seu token já enviado:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" alt="Done: the web flasher finishes" width="400"/></p></a>
</div>

Veja o que acontece no dispositivo — o Indicator reinicia diretamente no Muse:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" alt="The Indicator reboots into Muse" width="400"/></p></a>
</div>

## Etapa 2: Vincule o dispositivo no aplicativo Muse

1. No aplicativo Muse, abra **Settings > Devices > Developer mode** e depois **Add Device** (o ícone **+**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Selecione `MuseGadget-Disp-XXXXXX` na lista (a tela do Indicator mostra o mesmo nome) e confirme no Indicator quando solicitado — **pressione o botão na parte superior da caixa**; a tela pisca durante o pareamento:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_08_pair_button.gif" alt="Pairing on the Indicator: the screen flashes while waiting for the button" width="400"/></p>
</div>

3. Escolha sua rede Wi-Fi e digite a senha no aplicativo. Quando o Indicator mostrar o mascote do Muse e o aplicativo o listar como **Active**, o processo estará concluído:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_07_pair_ready.jpg" alt="Paired: the Indicator shows the Muse mascot" width="500"/></p>
</div>

## Etapa 3: Converse com o Muse

Digite no aplicativo Muse — a resposta aparece tanto no aplicativo quanto na tela do Indicator. Experimente perguntar sobre o tempo e deixe o Muse exibi-lo na tela:

> Como tem estado o tempo em Los Angeles recentemente? Exiba-o no SenseCAP Indicator.

O Muse escreve a resposta no aplicativo e, por conta própria, cria um cartão de previsão do tempo para a tela de 480×480 — com os últimos dias e a semana seguinte, incluindo fontes e horários:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_09_chat_app.jpg" alt="Muse answers in the app and says the card is on the Indicator" width="300"/></p>
</div>
<div class="get_one_now_container" align="center">

    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_10_weather_card.jpg" alt="The weather card Muse designed, shown on the Indicator" width="500"/></p>
</div>

Este é o padrão a lembrar: **você pede em linguagem natural, e o Muse decide como usar o dispositivo** — uma resposta em texto, um desenho na tela, uma leitura de sensor — o que melhor atender à solicitação.

No **D1S e no D1Pro**, o Indicator também tem sensores de ar integrados (CO₂ e tVOC; a temperatura e a umidade vêm do Grove AHT20 incluído na caixa — conecte-o). O Muse lê todos de uma vez com `sensors.read` e responde com valores em tempo real — experimente perguntar "Qual é o nível de CO₂ nesta sala agora?"

## Para desenvolvedores: crie seu próprio aplicativo Muse

As etapas acima gravam um firmware pré-compilado e controlam o dispositivo por meio de conversas no aplicativo Muse. Esta seção mostra como ir além: **adicione seu próprio recurso ao firmware e deixe o Muse usá-lo** — com seu agente de programação com IA fazendo a maior parte do trabalho.

### Os três repositórios

O ecossistema Muse Gadget abrange três repositórios. A primeira coisa a esclarecer é em qual deles você está trabalhando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — o repositório original. O SDK oficial de código aberto da Meta: o firmware principal que transforma uma placa em um dispositivo Muse (Wi-Fi, pareamento BLE, sessão criptografada com o Muse, estrutura de comandos e interface na tela). Ele inclui apenas placas compatíveis com a Meta, e você raramente precisa modificá-lo diretamente — correções gerais, independentes de placa, são incorporadas aqui.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — a cópia da Seeed e **o repositório que você clona e usa para compilar**. Ele contém o SDK original mais o suporte da Seeed a dispositivos: configurações de placa para o SenseCAP Watcher, o reTerminal E1001/E1002/Sticky, o SenseCAP Indicator e os displays XIAO, a ferramenta de gravação via web e a documentação cotidiana deste projeto. Tudo nesta seção acontece em uma cópia local desse repositório.

**Seu próprio fork** — sua cópia pública do repositório da Seeed no GitHub, onde fica o código do seu projeto. Você desenvolve em uma branch desse fork e, quando cria algo de utilidade geral — suporte a dispositivos, recursos independentes de placa ou correções —, envia suas alterações ao repositório da Seeed como um pull request. Se você participar do [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (consulte o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) do SDK), é esse mesmo fork que você publica no CodeCraft Hub.

### Deixe seu agente de programação fazer o trabalho

O SDK foi criado para isso: seu arquivo [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) na raiz é um mapa de todo o repositório legível por máquina — comandos de compilação, identificação de placas, onde colocar o código, o padrão de comandos assíncronos, convenções de teste e segurança de tokens. Em vez de ler tudo por conta própria, você entrega o arquivo ao seu agente de programação e revisa o que ele faz.

Duas IAs desempenham papéis diferentes aqui, e vale a pena distingui-las:

- **Muse** — o assistente de IA no aplicativo Muse. Ele é executado na nuvem, lê os comandos anunciados pelo dispositivo no momento da conexão e os chama para o usuário final. Você nunca programa o Muse nem escreve "se o usuário disser X" no firmware.
- **Seu agente de programação** — Claude Code, Codex, GLM Coding ou qualquer agente que você execute no terminal. Ele lê o AGENTS.md, navega pelo SDK, escreve seu recurso, compila e grava o firmware. É esse agente que você orienta.

Seu trabalho deixa de ser "conhecer cada arquivo" e passa a ser **orientar e revisar**. Quatro etapas:

**1. Clone o SDK e inicie seu agente dentro dele.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Informe qual é o seu dispositivo.** Uma frase basta — o agente lê o AGENTS.md e faz toda a configuração por conta própria: instala o **ESP-IDF v6.0.1** (a única versão que funciona), identifica qual placa está conectada, solicita seu token do SDK e grava o firmware.

> Leia o AGENTS.md. Tenho um SenseCAP Indicator. Configure o ambiente de compilação e grave o firmware no meu dispositivo. Peça minha autorização antes de downloads grandes ou da gravação.

**3. Verifique se a conexão funciona.** O Indicator é compatível com as ferramentas seriais do SDK — peça ao agente para executá-las ou execute-as você mesmo a partir de `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Descreva o projeto, não as etapas.** Com base nas [orientações de desenvolvimento de aplicativos](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), diga o que você quer em linguagem simples:

> Adicione um temporizador pomodoro ao firmware do SenseCAP Indicator: um comando `pomodoro.start` que receba minutos, faça a contagem regressiva no display e informe o Muse quando terminar, além de `pomodoro.stop`. Siga as convenções do AGENTS.md — tarefa assíncrona, controle por Kconfig e teste no host.

O agente lê a documentação relevante, escreve o código no lugar certo, compila e pede autorização antes de gravar. Você aprova, acompanha e revisa as alterações — depois testa no hardware e, se algo não funcionar corretamente, cola o log serial para o agente.

### Exemplo: o aplicativo pomodoro

Agora vem a parte importante: **fazer o dispositivo realizar algo que não conseguia fazer antes**. Demos ao agente uma instrução de uma frase, e ele criou um aplicativo pomodoro completo para o Indicator — dois novos comandos (`pomodoro.start` / `pomodoro.stop`) que o Muse pode chamar, com a contagem regressiva exibida no display do Indicator. Veja como tudo aconteceu.

**Como funciona durante a execução:**

```
Muse app: "Start a 1-minute pomodoro on my Indicator."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Indicator display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**Toda a alteração, do início ao fim.** Demos ao agente a instrução de uma frase da etapa 4 acima, e ele fez todo o resto — criou dois arquivos (`main/pomodoro.h`, `main/pomodoro.c`), fez três pequenas alterações (`noise_control.cpp` para anunciar os comandos, `app.c` para encaminhá-los e `CMakeLists.txt` para compilar o novo arquivo) e compilou o firmware. Esta foi a resposta completa do agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**Compile, grave, pareie novamente e experimente** — os mesmos comandos com que o agente terminou:

```sh
tools/board.sh sensecap-indicator build
tools/board.sh sensecap-indicator flash
```

:::note
Pareie novamente após a gravação — o firmware mudou, então o Muse precisa reler o registro de comandos para reconhecer `pomodoro.start`: remova o dispositivo no aplicativo e adicione-o novamente. Depois diga:

> Inicie um pomodoro de 1 minuto no meu Indicator.
:::

O que você deve ver: o Muse confirma o início, o display do Indicator mostra a contagem regressiva e, ao terminar, exibe `Time is up!`, enquanto o aplicativo Muse recebe a notificação de conclusão — enviada pelo *seu* código, não por algo integrado ao SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" alt="The Indicator counting down a 1-minute pomodoro started from the app" width="450"/></p></a>
</div>

### Firmware padrão vs. seu firmware: quem projeta a experiência?

O aplicativo pomodoro também mostra onde fica a divisão entre o Muse e seu código. Peça a um Indicator executando o **firmware padrão da ferramenta de gravação via web** para iniciar um pomodoro e você obterá algo completamente diferente: `pomodoro.start` não está no conjunto de ferramentas desse dispositivo, então o Muse improvisa — escolhe os comandos genéricos anunciados pelo firmware padrão e projeta por conta própria o que aparece na tela. Essa é a experiência padrão: **o Muse faz o projeto**, e ele é diferente a cada vez.

Modifique o SDK e os papéis mudam. Seu `pomodoro.start` coloca nas mãos do Muse uma ferramenta criada para essa finalidade: a interface da contagem regressiva é fixa, determinística e reproduzível — *você* projetou essa parte —, enquanto o Muse continua responsável pela parte em que é bom: decidir **quando** chamar o comando e formular a resposta para o usuário. O dispositivo anuncia o que *pode* fazer; a IA decide *quando* fazê-lo. Você nunca programa o próprio Muse — você lhe dá ferramentas melhores.

É isso que faz valer a pena modificar o SDK: tudo o que você cria e quer que seja confiável — o layout da tela, o ciclo de leitura do sensor, a lógica do relé — você incorpora ao firmware, e o Muse cuida de tudo que se beneficia de inteligência. Troque a lógica do pomodoro por um relé, uma rotina de consulta a sensores ou um braço robótico e nada mais muda.

### Para onde vai seu código agora

Esse é o ciclo completo — e ele se repete para qualquer recurso que você imaginar. Informe ao agente o que você quer; esta tabela (do [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) mostra a ele — e a você — onde cada tipo de alteração deve ser feito:

| Você quer... | Implemente como |
|---|---|
| Que o Muse leia um sensor | Uma leitura em `sensors.read` |
| Que o Muse ligue ou acione algo | Um novo comando (por exemplo, `relay.set`) |
| Que o Muse mostre algo na tela | `display.draw_url` / um novo comando de tela |
| Uma interface de tela diferente | Alterações em `components/muse/` |
| Que o Muse controle dispositivos na sua rede | Uma habilidade: um arquivo Markdown, sem alteração no firmware |
| O mesmo em um Raspberry Pi | O SDK para Linux |

Referências mais detalhadas para quando precisar: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adição de comandos e testes), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) (cadeia de sensores do Indicator e detalhes do driver de display) e o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicação no CodeCraft Hub). O repositório da Seeed aceita PRs para suporte a dispositivos e recursos independentes de placa — o agente que você acabou de usar também é a melhor ferramenta para preparar um.

## Recursos

- **[Repositório do Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — código-fonte, placas compatíveis e instruções para compilar por conta própria
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — a ferramenta de gravação baseada em navegador usada na etapa 1
- **[Tokens do SDK](https://gadgets.muse.ai/settings/sdk-tokens)** — crie e gerencie seus tokens do Muse SDK
- **[Termos do Gadget SDK](https://gadgets.muse.ai/sdk-terms)** — os termos de uso do SDK
- **[Wiki do SenseCAP Indicator](https://wiki.seeedstudio.com/pt-br/Sensor/SenseCAP/SenseCAP_Indicator/Get_started_with_SenseCAP_Indicator/)** — a página principal do produto Indicator

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
