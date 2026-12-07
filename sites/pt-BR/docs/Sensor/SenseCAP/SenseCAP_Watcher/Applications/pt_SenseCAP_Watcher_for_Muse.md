---
description: Conecte o SenseCAP Watcher ao Muse, o assistente de IA do aplicativo Muse - faça backup dos dados de fábrica, grave o firmware do Muse, vincule o dispositivo e converse por voz com o Muse no seu Watcher.
title: SenseCAP Watcher para Muse
keywords:
  - SenseCAP
  - Watcher
  - Muse
  - muse.ai
  - assistente de voz com IA
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.webp
slug: /sensecap_watcher_for_muse
sidebar_position: 9
last_update:
  date: 12/03/2026
  author: Clair
createdAt: '2026-12-03'
url: https://wiki.seeedstudio.com/pt-br/sensecap_watcher_for_muse/
updatedAt: '2026-12-03'
---

# SenseCAP Watcher para Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" alt="The SenseCAP Watcher running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) é o assistente de IA do aplicativo Muse. Com o [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código aberto, seu SenseCAP Watcher se torna um **dispositivo Muse**: ele se conecta à sua rede Wi-Fi e se comunica com o Muse, para que você possa conversar **por voz** — mantenha o botão da roda pressionado e fale, e a resposta do Muse aparecerá na tela redonda. O SDK também permite adicionar seus próprios comandos ao firmware, para que o Muse faça coisas que o dispositivo original nunca poderia fazer — continue lendo para conhecer todo o processo.

Esta página orienta você por todo o processo:

- **Para todos** — faça backup dos dados de fábrica, grave o firmware do Muse com a ferramenta de gravação na web, vincule o dispositivo no aplicativo Muse e comece a conversar com o Muse.
- **Para desenvolvedores** — os três repositórios do ecossistema Muse Gadget, como orientar seu agente de programação com IA (Claude Code, Codex, GLM Coding, …) usando o AGENTS.md do SDK e um exemplo completo: adicionar um temporizador pomodoro ao firmware com uma única frase.

:::caution
A gravação do firmware do Muse **sobrescreve os dados de fábrica do Watcher** — a identidade usada pelo SenseCraft APP. Faça backup primeiro (com um comando, mostrado na Etapa 1) e guarde o arquivo: com ele, você sempre poderá voltar ao firmware original.
:::

## Pré-requisitos

- SenseCAP Watcher
- Cabo de dados USB Type-C
- O aplicativo Muse, com sua conta muse.ai conectada
- Uma rede Wi-Fi de 2,4 GHz (redes corporativas com autenticação secundária não são compatíveis)

## Etapa 1: Obtenha um token, faça backup dos dados de fábrica e grave o firmware

Todo dispositivo Muse precisa do seu **token do SDK** para ser pareado — ele é enviado ao dispositivo por USB pela ferramenta de gravação na web durante a etapa de gravação abaixo, e o dispositivo o mantém após as atualizações. Obtenha-o primeiro:

1. Entre em [gadgets.muse.ai](https://gadgets.muse.ai) com sua conta muse.ai e abra **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Marque a caixa de seleção dos termos e clique em **Generate token** — é gratuito:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copie** o token `mgst_…` gerado e guarde-o (você pode copiá-lo novamente mais tarde em **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

O Watcher mantém sua identidade de fábrica em uma partição da memória flash que o firmware do Muse substitui. **Faça backup antes da primeira gravação** — não use nenhuma opção de apagar a memória flash, ou os dados serão perdidos.

3. Conecte o Watcher ao computador com o cabo USB-C.
4. Em um terminal, execute a ferramenta de gravação com ritmo controlado do SDK, disponível no [repositório do SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) (ela envia dados em uma velocidade adequada para a ponte USB do Watcher):

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk/esp32
python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT read-flash 0x9000 0x32000 nvsfactory.bin
```

Substitua `PORT` pela porta serial do Watcher (`/dev/ttyUSB*` no Linux/WSL, `COMx` no Windows). Isso grava `nvsfactory.bin` — guarde-o em segurança.

Agora grave o firmware do Muse com a [ferramenta de gravação na web](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

5. Abra a ferramenta de gravação na web no Chrome/Edge e **cole seu token do SDK** no campo **SDK token**; em seguida, selecione **Seeed Studio SenseCAP Watcher** na lista de placas. A própria ferramenta orienta você sobre dois cuidados específicos do Watcher — selecione a **segunda** porta USB Dual_Serial (a primeira pertence ao chip da câmera) e mantenha a aba em primeiro plano, pois a gravação leva **cerca de 4 minutos**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" alt="Web flasher: paste the SDK token before installing" width="500"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" alt="Web flasher: choose the SenseCAP Watcher and connect to the second USB serial port" width="500"/></p></a>
</div>

6. Clique em **Install Muse Gadget (Seeed Studio SenseCAP Watcher)** e aguarde até aparecer **Done**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" alt="Install Muse Gadget on the Watcher" width="500"/></p></a>
</div>

7. Quando a gravação terminar, o Watcher reiniciará com o Muse e exibirá **Set up Wi-Fi** com seu nome `MuseGadget-XXXXXX`.

Para voltar ao firmware original da Seeed mais tarde: siga o [guia de primeiros passos](https://wiki.seeedstudio.com/pt-br/getting_started_with_watcher/) do Watcher para gravar novamente o firmware original do agente e, em seguida, restaure o backup com `python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT write-flash 0x9000 nvsfactory.bin`.

## Etapa 2: Vincule o dispositivo no aplicativo Muse

1. No aplicativo Muse, abra **Settings > Devices > Developer mode** e depois **Add Device** (o ícone **+**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Selecione `MuseGadget-XXXXXX` na lista (a tela do Watcher mostra o mesmo nome abaixo de **Set up Wi-Fi**) e confirme no Watcher quando solicitado — a tela pede que você **pressione o botão da roda**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_07_pair_press.jpg" alt="Pair with Muse app: press the wheel button" width="400"/></p>
</div>

3. Escolha sua rede Wi-Fi e digite a senha no aplicativo. Quando o Watcher exibir **Connected** e o aplicativo o listar como **Active**, a configuração estará concluída.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" alt="Set up Wi-Fi: MuseGadget waiting for the app" width="400"/></p></a>
</div>

## Etapa 3: Converse com o Muse

**Mantenha o botão da roda pressionado e fale** — o anel fica vermelho durante a gravação e a tela exibe **Listening**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_press_wheel_listening.jpg" alt="Hold the wheel button and speak: the Watcher is listening" width="400"/></p>
</div>

Solte o botão e o Watcher enviará sua voz ao Muse — a tela exibirá **Note sent, waiting for Muse**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_11_note_sent.jpg" alt="Note sent, waiting for Muse" width="400"/></p>
</div>

A resposta do Muse chega logo depois e **rola na tela do Watcher**. Experimente perguntar sobre o tempo:

> Como está o tempo hoje?

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_12_dialog_sunny.jpg" alt="Muse answers the weather on the Watcher" width="400"/></p>
</div>

A mesma conversa aparece no aplicativo Muse com a mensagem de voz:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_app_weather.jpg" alt="The same weather exchange in the Muse app, with the voice note and Muse's reply" width="300"/></p>
</div>

## Para desenvolvedores: crie seu próprio aplicativo Muse

As etapas acima gravam um firmware pré-compilado e controlam o dispositivo por meio de conversas no aplicativo Muse. Esta seção mostra como ir além: **adicione seu próprio recurso ao firmware e permita que o Muse o utilize** — com seu agente de programação com IA fazendo a maior parte do trabalho.

### Os três repositórios

O ecossistema Muse Gadget abrange três repositórios. A primeira coisa a esclarecer é em qual deles você está trabalhando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — o repositório original. O SDK oficial de código aberto da Meta: o firmware principal que transforma uma placa em um dispositivo Muse (Wi-Fi, pareamento BLE, sessão criptografada com o Muse, estrutura de comandos e interface na tela). Ele inclui apenas placas compatíveis com a Meta, e você raramente precisa modificá-lo diretamente — correções gerais, independentes de placa, são incorporadas aqui.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — a cópia da Seeed e **o repositório que você clona e usa para compilar**. É o SDK original com suporte aos dispositivos da Seeed: configurações de placa para o SenseCAP Watcher, o reTerminal E1001/E1002/Sticky, o SenseCAP Indicator e as telas XIAO, a ferramenta de gravação na web e a documentação cotidiana deste projeto. Tudo nesta seção acontece dentro de uma cópia local desse repositório.

**Seu próprio fork** — sua cópia pública do repositório da Seeed no GitHub, onde fica o código do seu projeto. Você desenvolve em uma branch desse fork e, quando cria algo de utilidade geral — suporte a dispositivos, recursos independentes de placa, correções —, envia sua contribuição ao repositório da Seeed como um pull request. Se você participar do [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (consulte o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) do SDK), é esse mesmo fork que você publica no CodeCraft Hub.

### Deixe seu agente de programação fazer o trabalho

O SDK foi criado para isso: seu [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) na raiz é um mapa de todo o repositório legível por máquina — comandos de compilação, identificação de placas, onde colocar o código, o padrão de comandos assíncronos, convenções de teste e segurança de tokens. Em vez de ler tudo por conta própria, você entrega o arquivo ao seu agente de programação e revisa o que ele faz.

Duas IAs desempenham papéis diferentes aqui, e vale a pena distingui-las:

- **Muse** — o assistente de IA no aplicativo Muse. Ele é executado na nuvem, lê os comandos anunciados pelo dispositivo no momento da conexão e os chama para o usuário final. Você nunca programa o Muse nem escreve "se o usuário disser X" no firmware.
- **Seu agente de programação** — Claude Code, Codex, GLM Coding ou qualquer agente que você execute no terminal. Ele lê AGENTS.md, navega pelo SDK, escreve seu recurso, compila e grava o firmware. É esse agente que você orienta.

Seu trabalho deixa de ser "conhecer cada arquivo" e passa a ser **orientar e revisar**. Quatro etapas:

**1. Clone o SDK e inicie seu agente nele.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Informe qual é o seu dispositivo.** Uma frase basta — o agente lê AGENTS.md e faz toda a configuração por conta própria: instala o **ESP-IDF v6.0.1** (a única versão que funciona), identifica qual placa está conectada, solicita seu token do SDK e grava o firmware.

> Leia AGENTS.md. Tenho um SenseCAP Watcher. Configure o ambiente de compilação e grave o firmware no meu dispositivo. Peça minha autorização antes de downloads grandes ou da gravação.

:::note
O Watcher precisa da ferramenta de gravação com ritmo controlado do SDK (`tools/muse/paced_esptool.py`) — sua ponte USB corrompe dados em altas taxas de transmissão — e do backup dos dados de fábrica da Etapa 1. AGENTS.md aborda ambos; certifique-se de que o agente os mencione antes da gravação.
:::

**3. Verifique se a conexão funciona.** O Watcher é compatível com as ferramentas seriais do SDK — peça ao agente para executá-las ou execute-as você mesmo a partir de `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Descreva o projeto, não as etapas.** Com base nas [orientações de desenvolvimento de aplicativos](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), diga o que você quer em linguagem simples:

> Adicione um temporizador pomodoro ao firmware do SenseCAP Watcher: um comando `pomodoro.start` que receba minutos, faça a contagem regressiva na linha de título da tela e informe o Muse quando terminar, além de `pomodoro.stop`. Siga as convenções de AGENTS.md — tarefa assíncrona, controle por Kconfig e teste no host.

O agente lê a documentação relevante, escreve o código no lugar certo, compila e pede autorização antes de gravar. Você aprova, acompanha e revisa as alterações — depois testa no hardware e, se algo não funcionar corretamente, cola o log serial para o agente.

### Exemplo: o aplicativo pomodoro

Agora, a parte que importa: **fazer o dispositivo realizar algo que não conseguia antes**. Demos ao agente uma instrução de uma frase, e ele criou um aplicativo pomodoro completo para o Watcher — dois novos comandos (`pomodoro.start` / `pomodoro.stop`) que o Muse pode chamar, com a contagem regressiva exibida na tela do Watcher. Veja como tudo aconteceu.

**Como funciona durante a execução:**

```
Muse app: "Start a 1-minute pomodoro on my Watcher."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Watcher display title line: "Pomodoro 01:00" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**Toda a alteração, do início ao fim.** Demos ao agente a instrução de uma frase da Etapa 4 acima, e ele fez todo o resto — criou dois arquivos (`main/pomodoro.h`, `main/pomodoro.c`), fez três pequenas alterações (`noise_control.cpp` para anunciar os comandos, `app.c` para encaminhá-los, `CMakeLists.txt` para compilar o novo arquivo) e compilou o firmware. Esta foi a resposta completa do agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" alt="The coding agent's reply to the pomodoro brief: files changed, Watcher build passed, flash instructions" width="700"/></p></a>
</div>

**Compile, grave, emparelhe novamente e experimente** — os mesmos comandos com que o agente terminou:

```sh
tools/board.sh watcher build
tools/board.sh watcher flash
```

:::note
O mesmo cuidado com os dados de fábrica da Etapa 1 se aplica sempre que você gravar novamente: mantenha `nvsfactory.bin` em segurança. Emparelhe novamente após a gravação — o firmware mudou, então o Muse precisa reler o registro de comandos para reconhecer `pomodoro.start`: remova o dispositivo no aplicativo e adicione-o novamente. Depois diga:

> Inicie um pomodoro de 1 minuto no meu Watcher.
:::

O que você deve ver: o Muse confirma o início, a tela do Watcher mostra a contagem regressiva, `Time is up!` aparece quando ela termina e o aplicativo Muse recebe a notificação de conclusão — enviada pelo *seu* código, não por algo integrado ao SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" alt="The Watcher counting down a 1-minute pomodoro started by voice" width="300"/></p></a>
</div>

### Firmware original vs. seu firmware: quem projeta a experiência?

O aplicativo pomodoro também mostra onde fica a divisão entre o Muse e seu código. Diga "Inicie um pomodoro de 1 minuto" a um Watcher executando o **firmware original do gravador web** e você obterá algo completamente diferente: `pomodoro.start` não está no conjunto de ferramentas desse dispositivo, então o Muse improvisa — escolhe os comandos genéricos que o firmware original anuncia e projeta por conta própria o que aparece na tela. Essa é a experiência original: **o Muse faz o projeto**, e ele é diferente a cada vez.

Modifique o SDK e os papéis mudam. Seu `pomodoro.start` coloca uma ferramenta criada para esse fim nas mãos do Muse: a interface da contagem regressiva é fixa, determinística e reproduzível — *você* projetou essa parte —, enquanto o Muse continua responsável pela parte em que é bom: decidir **quando** chamar o comando e formular a resposta para o usuário. O dispositivo anuncia o que *pode* fazer; a IA decide *quando* fazê-lo. Você nunca programa o próprio Muse — você lhe dá ferramentas melhores.

É isso que faz valer a pena modificar o SDK: tudo o que você cria e quer que seja confiável — o layout da tela, o ciclo do sensor, a lógica do relé — você incorpora ao firmware, e o Muse cuida de tudo que se beneficia da inteligência. Troque a lógica do pomodoro por um relé, uma rotina de consulta de sensor ou um braço robótico e nada mais muda.

### Para onde seu código vai agora

Esse é o ciclo completo — e ele se repete para qualquer recurso que você possa imaginar. Oriente o agente sobre o que você quer; esta tabela (de [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) informa a ele — e a você — onde cada tipo de alteração deve ser feito:

| Você quer... | Implemente como |
|---|---|
| Que o Muse leia um sensor | Uma leitura em `sensors.read` |
| Que o Muse ligue, desligue ou acione algo | Um novo comando (por exemplo, `relay.set`) |
| Que o Muse mostre algo na tela | `display.draw_url` / um novo comando de tela |
| Que o Muse use a câmera do Watcher | `camera.capture` (ative-o primeiro no menuconfig) |
| Uma interface de tela diferente | Alterações em `components/muse/` |
| Que o Muse controle dispositivos na sua rede | Uma habilidade: um arquivo Markdown, sem alteração no firmware |
| O mesmo em um Raspberry Pi | O SDK para Linux |

Referências mais detalhadas para quando precisar: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adição de comandos, testes), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) (comportamento de alimentação do Watcher, câmera, layout de partições) e o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicação no CodeCraft Hub). O repositório da Seeed aceita PRs para suporte a dispositivos e recursos independentes de placa — o agente que você acabou de usar também é a melhor ferramenta para preparar um.

## Recursos

- **[Repositório do Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — código-fonte, placas compatíveis e instruções para compilar por conta própria
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — a ferramenta de gravação baseada em navegador usada na Etapa 1
- **[Tokens do SDK](https://gadgets.muse.ai/settings/sdk-tokens)** — crie e gerencie seus tokens do Muse SDK
- **[Termos do Gadget SDK](https://gadgets.muse.ai/sdk-terms)** — os termos de uso do SDK
- **[Wiki do SenseCAP Watcher](https://wiki.seeedstudio.com/pt-br/watcher/)** — a página principal do produto Watcher

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
