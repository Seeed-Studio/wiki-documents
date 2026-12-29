---
description: "Conecte o display IPS sensível ao toque XIAO de 1,47'' (ESP32-S3) ao Muse: grave o firmware do Muse, vincule o dispositivo, converse com o Muse usando o microfone integrado e adicione seus próprios recursos ao firmware com um agente de programação com IA."
title: Display IPS sensível ao toque de 1,47'' para Muse
keywords:
  - XIAO
  - ESP32-S3
  - Display IPS de 1,47
  - Muse
  - muse.ai
  - Assistente de IA
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.webp
slug: /147_inch_touch_display_for_muse
sidebar_position: 3
last_update:
  date: 12/07/2026
  author: Clair
createdAt: '2026-12-07'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/pt-br/147_inch_touch_display_for_muse/
---

# Display IPS sensível ao toque de 1,47'' para Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" alt="The display on a desk showing a week of weather drawn by Muse" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) é o assistente de IA do aplicativo Muse. Com o [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código aberto, seu display IPS sensível ao toque XIAO de 1,47'' se torna um **dispositivo Muse**. Veja o que os dois podem fazer juntos:

- **Converse com o Muse diretamente pela placa** — a placa tem um microfone PDM integrado: mantenha **USR1** pressionado, fale e solte o botão para enviar sua voz ao Muse como uma mensagem de áudio. Não há alto-falante, então **a resposta do Muse aparece em texto, com rolagem na tela de 172×320**.
- **Toque e botões** — deslize para abrir Settings (ganho do microfone, Wi-Fi, pareamento), deslize para rolar e pressione **USR2** para apagar e ativar a tela.
- **Faça coisas que a demonstração original nunca poderia fazer** — o SDK permite adicionar seus próprios comandos ao firmware, e o Muse os usará como qualquer comando integrado. A IMU, o slot MicroSD e a entrada de bateria da placa ainda não são usados pelo firmware do Muse — você pode integrá-los como quiser.

Esta página orienta você por todo o processo:

- **Para todos** — grave o firmware do Muse com a ferramenta de gravação na web, vincule o dispositivo no aplicativo Muse e comece a conversar com o Muse.
- **Para desenvolvedores** — os três repositórios do ecossistema Muse Gadget, como orientar seu agente de programação com IA (Claude Code, Codex, GLM Coding, …) usando o AGENTS.md do SDK e um exemplo completo: adicionar um temporizador pomodoro ao firmware com uma única frase.

## Pré-requisitos

- Display IPS sensível ao toque XIAO de 1,47'' (ESP32-S3)
- Cabo de dados USB Type-C
- O aplicativo Muse, com sua conta muse.ai conectada
- Uma rede Wi-Fi de 2,4 GHz (redes corporativas com autenticação secundária não são compatíveis)

## Etapa 1: Obtenha um token e grave o firmware

Todo dispositivo Muse precisa do seu **token do SDK** para ser pareado — ele é enviado ao dispositivo via USB pela ferramenta de gravação na web durante a etapa de gravação abaixo, e o dispositivo o mantém após as atualizações. Obtenha-o primeiro:

1. Entre em [gadgets.muse.ai](https://gadgets.muse.ai) com sua conta muse.ai e abra **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Marque a caixa de seleção dos termos e clique em **Generate token** — é grátis:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copie** o token `mgst_…` gerado e guarde-o (você pode copiá-lo novamente mais tarde em **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

Agora grave o firmware do Muse com a [ferramenta de gravação na web](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

3. Conecte a placa ao computador com o cabo USB-C, abra a ferramenta de gravação na web no Chrome/Edge e **cole seu token do SDK** no campo **SDK token**. Em seguida, selecione **Seeed Studio XIAO ESP32-S3 1.47" Touch Display** na lista de placas e clique em **Connect & install**. A placa aparece por sua **porta USB nativa** — não há uma ponte USB-UART separada para distinguir, então basta selecionar a porta oferecida pelo navegador:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" alt="Web flasher: pick the XIAO 1.47-inch touch display and Connect & install" width="500"/></p></a>
</div>

4. O navegador solicita a instalação do driver serial da ferramenta de gravação — clique em **Install** e confirme a solicitação:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" alt="The browser asks to install the flasher's serial driver — click Install" width="450"/></p></a>
</div>

5. O instalador solicita que você **apague o dispositivo** — marque a opção e continue. A placa não armazena dados de pareamento de fábrica que seriam sobrescritos pelo firmware do Muse, portanto é seguro apagá-la (e isso fornece ao firmware uma NVS limpa para começar):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" alt="Erase device: safe on this board" width="450"/></p></a>
</div>

6. Confirme a instalação — o navegador mostra exatamente o que será gravado na placa:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" alt="Confirm Installation dialog listing the files to be flashed" width="450"/></p></a>
</div>

7. A gravação leva **cerca de um minuto** — mantenha a aba em primeiro plano e acompanhe o progresso:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" alt="Installing: the flash progress bar" width="450"/></p></a>
</div>

8. Quando aparecer **Done**, a placa reiniciará diretamente no Muse e exibirá seu nome `MuseGadget-XXXXXX`:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" alt="Installer showing Done — the board reboots into Muse" width="450"/></p></a>
</div>

## Etapa 2: Vincule o dispositivo no aplicativo Muse

1. No aplicativo Muse, abra **Settings > Devices > +** e depois **Add Device** :

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Selecione `MuseGadget-XXXXXX` na lista (a tela mostra o mesmo nome) e confirme na placa quando solicitado — **toque em Confirm na tela sensível ao toque**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" alt="Phone asking to connect to MuseGadget-XXXXXX, with Confirm on the board's touchscreen" width="400"/></p></a>
</div>

3. Escolha sua rede Wi-Fi e digite a senha no aplicativo. A placa mostra **Set up Wi-Fi** enquanto aguarda as credenciais; quando o aplicativo listar o dispositivo como **Active**, estará tudo pronto:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" alt="The board waiting for Wi-Fi credentials, showing Set up Wi-Fi and its MuseGadget name" width="400"/></p></a>
</div>

## Etapa 3: Converse com o Muse

**Mantenha USR1 pressionado e fale** — para obter melhores resultados, fique a cerca de 20 cm da placa em um ambiente silencioso. Enquanto você mantém o botão pressionado, a tela exibe uma borda vermelha:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" alt="Holding USR1: the screen is framed in red while recording" width="400"/></p></a>
</div>

Solte o botão e sua voz será enviada ao Muse como uma mensagem de áudio. Experimente perguntar sobre o tempo:

> Como está o tempo hoje?

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" alt="Muse's reply scrolls on the 1.47-inch screen" width="400"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" alt="The Muse app showing the voice note, the question and Muse's reply" width="400"/></p></a>
</div>


## Para desenvolvedores: crie seu próprio aplicativo Muse

As etapas acima gravam um firmware pré-compilado e controlam o dispositivo por meio de conversas no aplicativo Muse. Esta seção mostra como ir além: **adicione seu próprio recurso ao firmware e permita que o Muse o utilize** — com seu agente de programação com IA fazendo a maior parte do trabalho.

### Os três repositórios

O ecossistema Muse Gadget abrange três repositórios. A primeira coisa é saber em qual deles você está trabalhando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — o repositório original. O SDK oficial de código aberto da Meta: o firmware principal que transforma uma placa em um dispositivo Muse (Wi-Fi, pareamento BLE, sessão criptografada com o Muse, estrutura de comandos e interface na tela). Ele inclui apenas placas compatíveis com a Meta, e você raramente o modifica diretamente — correções gerais, independentes de placa, são incorporadas aqui.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — a cópia da Seeed e **o repositório que você clona e usa para compilar**. Ele contém o SDK original mais o suporte da Seeed a dispositivos: configurações de placa para o SenseCAP Watcher, o reTerminal E1001/E1002/Sticky, o SenseCAP Indicator, esta tela e as outras placas XIAO, a ferramenta de gravação pela web e a documentação cotidiana deste projeto. 

**Seu próprio fork** — sua cópia pública do repositório da Seeed no GitHub, onde fica o código do seu projeto. Você desenvolve em uma ramificação dele e, quando cria algo de utilidade geral — suporte a dispositivos, recursos independentes de placa ou correções —, envia sua contribuição ao repositório da Seeed como uma solicitação de pull. Se você participar do [Desafio Muse Gadget](https://codecraft.seeed.cc/hub/) (consulte o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) do SDK), é esse mesmo fork que você publica no CodeCraft Hub.

### Deixe seu agente de programação fazer o trabalho

O SDK foi criado para isso: seu [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) na raiz é um mapa de todo o repositório legível por máquina — comandos de compilação, identificação de placas, onde colocar o código, o padrão de comandos assíncronos, convenções de teste e segurança de tokens. Em vez de ler tudo por conta própria, você o entrega ao seu agente de programação e analisa o que ele faz.

Duas IAs desempenham papéis diferentes aqui, e vale a pena distingui-las:

- **Muse** — o assistente de IA no aplicativo Muse. Ele é executado na nuvem, lê os comandos anunciados pelo dispositivo no momento da conexão e os chama para o usuário final. Você nunca programa o Muse nem escreve "se o usuário disser X" no firmware.
- **Seu agente de programação** — Claude Code, Codex, GLM Coding ou qualquer agente que você execute no terminal. Ele lê o AGENTS.md, navega pelo SDK, escreve seu recurso, compila e grava o firmware. É esse que você orienta.

Seu trabalho deixa de ser "conhecer cada arquivo" e passa a ser **orientar e revisar**. Quatro etapas:

**1. Clone o SDK e inicie seu agente nele.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Informe qual é o seu dispositivo.** Uma frase basta — o agente lê o AGENTS.md e faz toda a configuração por conta própria: instala o **ESP-IDF v6.0.1** (a única versão que funciona), identifica qual placa está conectada (esta se identifica pela USB nativa), solicita seu token do SDK e grava o firmware.

> Leia o AGENTS.md. Tenho um Seeed XIAO ESP32-S3 1.47 Touch Display. Configure o ambiente de compilação e grave o firmware no meu dispositivo. Peça minha autorização antes de downloads grandes ou da gravação.

**3. Verifique se a conexão funciona.** As ferramentas seriais do SDK se comunicam com a placa pelo mesmo cabo USB nativo — peça ao agente para executá-las ou execute-as você mesmo a partir de `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Descreva o projeto, não as etapas.** Com base nas [orientações de desenvolvimento de aplicativos](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), diga o que você quer em linguagem simples:

> Adicione um temporizador pomodoro ao firmware: um comando `pomodoro.start` que receba minutos, faça a contagem regressiva na tela e informe o Muse quando terminar, além de `pomodoro.stop`. Siga as convenções do AGENTS.md — tarefa assíncrona, teste no host.

O agente lê a documentação relevante, escreve o código no lugar certo, compila e pede autorização antes de gravar. Você aprova, acompanha e revisa as alterações — depois testa no hardware e, se algo não funcionar corretamente, cola o registro serial para o agente.

### Exemplo: o aplicativo pomodoro

Agora vem a parte importante: **fazer o dispositivo realizar algo que não conseguia antes**. Demos ao agente uma instrução de uma frase, e ele criou um aplicativo pomodoro completo — dois novos comandos (`pomodoro.start` / `pomodoro.stop`) que o Muse pode chamar, com a contagem regressiva exibida na tela. Veja como tudo aconteceu.

**Como funciona durante a execução:**

```
Muse app: "Start a 1-minute pomodoro on my display."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**Toda a alteração, do início ao fim.** Demos ao agente a instrução de uma frase da Etapa 4 acima, e ele fez todo o resto — criou dois arquivos (`main/pomodoro.h`, `main/pomodoro.c`), fez três pequenas alterações (`noise_control.cpp` para anunciar os comandos, `app.c` para encaminhá-los, `CMakeLists.txt` para compilar o novo arquivo) e compilou o firmware. Esta foi a resposta completa do agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: build passed, binary size, flash instructions" width="700"/></p></a>
</div>

**Compile, grave, pareie novamente e experimente** — os mesmos comandos com os quais o agente terminou (observe a ordem dos argumentos: esta placa usa o `tools/muse/board.sh` do SDK, que recebe `build|flash` primeiro):

```sh
tools/muse/board.sh build xiao147
tools/muse/board.sh flash xiao147
```

:::note
Pareie novamente após a gravação — o firmware mudou, então o Muse precisa reler o registro de comandos para encontrar `pomodoro.start`: remova o dispositivo no aplicativo e adicione-o novamente. Depois diga:

> Inicie um pomodoro de 1 minuto na minha tela.
:::

O que você deve ver: o Muse confirma o início, a tela faz a contagem regressiva como `Pomodoro 00:59`, exibe `Time is up!` quando termina, e o aplicativo Muse recebe a notificação de conclusão — enviada pelo *seu* código, não por algo integrado ao SDK.

### Firmware original vs. seu firmware: quem projeta a experiência?

O aplicativo pomodoro também mostra onde fica a divisão entre o Muse e seu código. Peça a uma placa executando o **firmware original da ferramenta de gravação pela web** para iniciar um pomodoro e você obterá algo completamente diferente: `pomodoro.start` não está no conjunto de ferramentas desse dispositivo, então o Muse improvisa — escolhe os comandos genéricos anunciados pelo firmware original e projeta por conta própria o que aparece na tela ("ele não tem um temporizador integrado, então estou alternando quadros"). Essa é a experiência original: **o Muse faz o projeto**, e ele é diferente a cada vez.

Modifique o SDK e os papéis mudam. Seu `pomodoro.start` coloca uma ferramenta criada para essa finalidade nas mãos do Muse: a interface da contagem regressiva é fixa, determinística e reproduzível — *você* projetou essa parte —, enquanto o Muse continua responsável pela parte em que é bom: decidir **quando** chamar o comando e formular a resposta para o usuário. O dispositivo anuncia o que *pode* fazer; a IA decide *quando* fazê-lo. Você nunca programa o próprio Muse — você lhe dá ferramentas melhores.

### Para onde vai seu código agora

Esse é o ciclo completo — e ele se repete para qualquer recurso que você imaginar. Oriente o agente sobre o que deseja; esta tabela (do [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) informa a ele — e a você — onde cada tipo de alteração deve ser feito:

| Você quer... | Implemente como |
|---|---|
| Que o Muse leia um sensor | Uma leitura em `sensors.read` |
| Que o Muse ligue, desligue ou acione algo | Um novo comando (por exemplo, `relay.set`) |
| Que o Muse mostre algo na tela | `display.draw_url` / um novo comando de tela |
| Uma interface de tela diferente | Alterações em `components/muse/` |
| Que o Muse controle dispositivos na sua rede | Uma habilidade: um arquivo Markdown, sem alteração no firmware |
| O mesmo em um Raspberry Pi | O SDK para Linux |

E esta placa oferece um próximo passo evidente: sua **IMU LSM6DS3 e seu slot MicroSD ainda não são usados pelo firmware do Muse**. "Muse, alguém acabou de pegar a tela?" está a apenas uma entrada em `sensors.read` de distância — oriente o agente, revise as alterações e grave o firmware.

Referências mais detalhadas para quando precisar: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adição de comandos, testes), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) e o [guia de configuração](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/seeed-xiao-s3-147.md) desta placa (sequência do painel, microfone PDM, pinos), e o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicação no CodeCraft Hub). O repositório da Seeed aceita solicitações de pull para suporte a dispositivos e recursos independentes de placa — o agente que você acabou de usar também é a melhor ferramenta para preparar uma.

## Recursos

- **[Repositório do Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — código-fonte, placas compatíveis e instruções para compilar por conta própria
- **[Ferramenta de gravação do Muse Gadget pela web](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — a ferramenta de gravação baseada em navegador usada na Etapa 1
- **[Tokens do SDK](https://gadgets.muse.ai/settings/sdk-tokens)** — crie e gerencie seus tokens do Muse SDK
- **[Termos do Gadget SDK](https://gadgets.muse.ai/sdk-terms)** — os termos de uso do SDK
- **[Primeiros passos com a tela IPS XIAO de 1,47''](https://wiki.seeedstudio.com/pt-br/getting_started_1.47_inch_touch_display_esp32s3/)** — a página principal da placa no wiki (demonstrações Arduino, visão geral do hardware)


## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
