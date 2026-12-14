---
description: Conecte a tela ePaper do reTerminal E1001/E1002 ao Muse, o assistente de IA no aplicativo Muse - grave o firmware, vincule o dispositivo e exiba imagens, previsão do tempo e muito mais na tela de papel eletrônico.
title: Trabalhe com o Muse
keywords:
  - tela ePaper
  - Muse
  - muse.ai
  - assistente de voz com IA
  - reTerminal
  - XIAO
  - TRMNL
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/44.webp
slug: /epaper_work_with_muse
sidebar_position: 13
last_update:
  date: 12/01/2026
  author: Clair
createdAt: '2026-12-01'
url: https://wiki.seeedstudio.com/pt-br/epaper_work_with_muse/
updatedAt: '2026-12-01'
---

# Trabalhe com o Muse

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_00_device_scene.jpg" style={{width:800, height:'auto'}}/></div>

O [**Muse**](https://gadgets.muse.ai) é o assistente de IA no aplicativo Muse. Com o [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código aberto, sua tela ePaper da Seeed se torna um **dispositivo Muse**: ela se conecta à sua rede Wi-Fi e se comunica com o Muse, para que você possa conversar com ele no aplicativo e pedir que exiba imagens, hora, previsão do tempo e muito mais diretamente na tela de papel eletrônico. O reTerminal E1001 e o E1002 também informam ao Muse a temperatura e a umidade do ambiente, para que você possa simplesmente perguntar "Qual é a temperatura no meu quarto?".

Esta página orienta você por todo o processo: instalar o firmware com a ferramenta de gravação na web, vincular o dispositivo à sua conta Muse no aplicativo e pedir ao Muse que exiba conteúdo na tela.

## Hardware compatível

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/145.jpg" style={{width:200, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/146.jpg" style={{width:200, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center">7,5" monocromática<br/>Terminal integrado<br/>Status e imagens em preto e branco do Muse, temperatura e umidade</td>
      <td align="center">7,3" Spectra 6 (colorida)<br/>Terminal integrado<br/>Status e imagens do Muse, temperatura e umidade, com imagens coloridas do Muse</td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1002-p-6533.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

## Pré-requisitos

- **Seu reTerminal E1001 ou E1002**, carregado ou conectado à energia.
- **Um cabo USB-C que transmita dados.** 
- **Um computador** com o navegador **Chrome** ou **Edge** (Windows, macOS ou Linux).
- **O aplicativo Muse** no seu iPhone ou celular Android, com sua conta Muse conectada.
- **O nome e a senha da sua rede Wi-Fi de 2,4 GHz.** O dispositivo funciona apenas em redes de 2,4 GHz.
- **Um token de SDK** do Muse — consulte a Etapa 1 abaixo.

:::caution
A instalação deste firmware substitui o software que veio com seu dispositivo.
:::

## Etapa 1: Instalar o firmware

Tudo acontece no navegador com o [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/) — não é necessária experiência em programação.

### Obtenha seu token de SDK

Todo dispositivo Muse precisa de um token de SDK para se conectar ao Muse. É um código de 48 caracteres que começa com `mgst_` e vincula o dispositivo à sua conta.

1. Acesse [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) e entre com sua conta Muse.
2. Acesse **Account > SDK tokens**, aceite os termos do token e clique em **Generate token**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" style={{width:600, height:'auto'}}/></div>

3. Copie o token e guarde-o em um local acessível — você o colará na ferramenta de gravação na web.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" style={{width:600, height:'auto'}}/></div>

### Grave o firmware com a ferramenta na web

1. **Conecte o dispositivo** — conecte o reTerminal ao computador com o cabo USB.
2. **Abra a ferramenta de gravação na web** — acesse o [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/) no Chrome ou Edge.
3. **Cole seu token de SDK** — no campo **SDK token** na parte superior da página, cole o token que você gerou acima.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" style={{width:500, height:'auto'}}/></div>

4. **Escolha sua placa e conecte** — em **Install**, selecione **Seeed Studio reTerminal E1001 (7.5" e-paper)** ou **E1002 (7.3" colour e-paper)** na lista suspensa **Board** e clique em **Connect & install**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_04_choose_device.jpg" style={{width:500, height:'auto'}}/></div>

5. **Escolha a porta serial** — o navegador solicita que você escolha uma porta serial. Selecione a porta do seu dispositivo e clique em **Connect**. 

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_05_install.png" style={{width:500, height:'auto'}}/></div>

6. **Inicie a instalação** — clique em **Install** e confirme.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_06_install2.png" style={{width:500, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_07_confirm_install.png" style={{width:500, height:'auto'}}/></div>

7. **Aguarde a conclusão** — mantenha a aba em primeiro plano e o cabo conectado enquanto o firmware é gravado. Isso leva um ou dois minutos.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_08_waitforinstalling.png" style={{width:500, height:'auto'}}/></div>

8. **Concluído** — quando a conclusão for informada, feche a janela do instalador. A página enviará seu token de SDK ao dispositivo, que será reiniciado.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_09_install_done.png" style={{width:500, height:'auto'}}/></div>

Após a reinicialização, a tela de papel eletrônico exibe **Ready to pair over Bluetooth** — o dispositivo está aguardando a configuração no aplicativo Muse.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_10_installed_device_show.jpg" style={{width:600, height:'auto'}}/></div>

## Etapa 2: Vincular e configurar

### Adicione o dispositivo no aplicativo Muse

1. Mantenha o celular próximo ao dispositivo, com o Bluetooth ativado.
2. No aplicativo Muse, toque no ícone **Settings** (no canto inferior esquerdo) e abra **Devices**.
3. Toque em **Add Device** (o **+** no canto superior direito).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" style={{width:800, height:'auto'}}/></div>

### Conecte e confirme no dispositivo

1. Escolha o dispositivo cujo nome começa com **MuseGadget** e corresponde ao seu dispositivo (por exemplo, `MuseGadget-Disp-A6AE44`) e toque em **Connect**.
2. Quando o aplicativo solicitar a confirmação no dispositivo, pressione o **botão verde** no reTerminal. A tela também exibe **Press the green button to confirm**.
3. Escolha sua rede Wi-Fi de 2,4 GHz e digite a senha.


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_12_app_bind2.jpg" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_13_bind_device_show.jpg" style={{width:600, height:'auto'}}/></div>

4. Aguarde até que o aplicativo mostre o dispositivo como **Active**. O status do Muse aparece na tela de papel eletrônico.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_14_bind_success.jpg" style={{width:400, height:'auto'}}/></div>

## Etapa 3: Enviar imagens

Cada dispositivo registra suas capacidades no Muse, então basta fazer pedidos em linguagem natural no aplicativo Muse. Por exemplo, diga ao Muse:

> No dispositivo reTerminal E1001 que acabei de adicionar, exiba a hora e a data atuais de hoje em São Francisco, junto com a previsão do tempo, a temperatura e a umidade do ambiente e o logotipo abaixo.

O Muse desenha o conteúdo e o envia ao dispositivo — a resposta mostra o que foi desenhado e quanto tempo levou, e a tela de papel eletrônico é atualizada alguns segundos depois.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_15_talkwithmuse.jpg" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_16_uploadimage.jpg" style={{width:600, height:'auto'}}/></div>

Você também pode pedir imagens — *"Mostre uma imagem de um pôr do sol no meu reTerminal."* A tela de papel eletrônico leva alguns segundos para atualizar e até cerca de 30 segundos para uma imagem totalmente colorida no E1002. O reTerminal também tem um sensor de temperatura e umidade, então *"Qual é a temperatura e a umidade no meu quarto?"* também funciona.

---

## Para desenvolvedores: crie seu próprio aplicativo Muse

As etapas acima gravam um firmware pré-compilado e controlam o dispositivo por meio de conversas no aplicativo Muse. Esta seção mostra como ir além: **adicione seu próprio recurso ao firmware e permita que o Muse o utilize** — com seu agente de programação com IA fazendo a maior parte do trabalho.

### Os três repositórios

O ecossistema Muse Gadget abrange três repositórios. A primeira coisa a esclarecer é em qual deles você está trabalhando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — o repositório original. O SDK oficial de código aberto da Meta: o firmware principal que transforma uma placa em um dispositivo Muse (Wi-Fi, pareamento BLE, sessão criptografada com o Muse, estrutura de comandos e interface na tela). Ele inclui apenas placas compatíveis com a Meta, e você raramente precisa modificá-lo diretamente — correções gerais, independentes de placa, são incorporadas aqui.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — a cópia da Seeed e **o repositório que você clona e usa para compilar**. É o SDK original com o suporte da Seeed a dispositivos: configurações de placa para reTerminal E1001/E1002/Sticky, SenseCAP Watcher/Indicator e telas XIAO, a ferramenta de gravação via web e a documentação cotidiana deste projeto. Tudo nesta seção acontece em uma cópia local desse repositório.

**Seu próprio fork** — sua cópia pública do repositório da Seeed no GitHub, onde fica o código do seu projeto. Você desenvolve em uma ramificação dele e, quando cria algo de utilidade geral — suporte a dispositivos, recursos independentes de placa, correções —, envia sua contribuição ao repositório da Seeed como uma solicitação de pull. Se você participar do [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (consulte o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) do SDK), é esse mesmo fork que você publica no CodeCraft Hub.

### Deixe seu agente de programação fazer o trabalho

O SDK foi criado para isso: seu arquivo [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) na raiz é um mapa de todo o repositório legível por máquina — comandos de compilação, identificação de placas, onde colocar o código, o padrão de comandos assíncronos, convenções de teste e segurança de tokens. Em vez de ler tudo por conta própria, você o entrega ao seu agente de programação e revisa o que ele faz.

Duas IAs desempenham papéis diferentes aqui, e vale a pena distingui-las:

- **Muse** — o assistente de IA no aplicativo Muse. Ele é executado na nuvem, lê os comandos anunciados pelo dispositivo no momento da conexão e os chama para o usuário final. Você nunca programa o Muse e nunca escreve "se o usuário disser X" no firmware.
- **Seu agente de programação** — Claude Code, Codex, GLM Coding ou qualquer agente que você execute no terminal. Ele lê AGENTS.md, navega pelo SDK, escreve seu recurso, compila e grava o firmware. É esse que você orienta.

Seu trabalho deixa de ser "conhecer cada arquivo" e passa a ser **orientar e revisar**. Quatro etapas:

**1. Clone o SDK e inicie seu agente dentro dele.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Informe a ele qual é o seu dispositivo.** Uma frase basta — o agente lê AGENTS.md e faz toda a configuração por conta própria: instala o **ESP-IDF v6.0.1** (a única versão que funciona), identifica qual placa está conectada, solicita seu token do SDK e grava o firmware.

> Leia AGENTS.md. Tenho um reTerminal E1001. Configure o ambiente de compilação e grave o firmware no meu dispositivo. Peça minha autorização antes de downloads grandes ou da gravação.

Três coisas continuam sob sua responsabilidade, não do agente: **o token do SDK** (`mgst_…` de [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) — você o cola, o agente o coloca na configuração de compilação e nunca o inclui em um commit), **o hardware** (conectar, pressionar o botão verde e observar a tela) e **a decisão de autorizar ou não** cada etapa proposta pelo agente.

:::note
**Usuários de Windows + WSL:** por padrão, o WSL não consegue acessar sua porta serial USB. Compartilhe-a com [usbipd-win](https://learn.microsoft.com/windows/wsl/connect-usb): em um PowerShell como administrador, execute `usbipd list`, encontre o BUSID da placa (`1a86:7523` para o CH340 do reTerminal) e execute `usbipd bind --busid <BUSID>` e `usbipd attach --wsl --busid <BUSID>`. Execute `attach` novamente após cada reconexão ou reinicialização do WSL.
:::

Após a gravação, o dispositivo exibe **Pronto para parear via Bluetooth** — vincule-o no aplicativo Muse exatamente como na [Etapa 2](#etapa-2-vinculação--configuração) acima.

**3. Verifique se a conexão funciona.** Peça ao agente para executar as ferramentas do SDK ou execute-as você mesmo a partir de `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

Se o Muse responder com os recursos do dispositivo (desenho na tela, temperatura/umidade), toda a cadeia — placa → sessão criptografada → VM do Muse → registro de comandos — está funcionando. Em placas com tela de status, como o reTerminal E1001, `chat.py` não funciona — verifique a mesma coisa conversando no aplicativo Muse.

**4. Descreva o projeto, não as etapas.** Com base nas [orientações de desenvolvimento de aplicativos](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), diga o que você quer em linguagem simples:

> Adicione um temporizador pomodoro ao firmware do reTerminal E1001: um comando `pomodoro.start` que receba minutos, faça a contagem regressiva na tela de papel eletrônico e informe o Muse quando terminar, além de `pomodoro.stop`. Siga as convenções de AGENTS.md — tarefa assíncrona, controle por Kconfig e teste no host.

O agente lê os documentos relevantes, escreve o código no lugar certo, compila e pede autorização antes de gravar. Você aprova, acompanha e revisa as alterações — depois testa no hardware e, se algo não funcionar corretamente, cola o log serial para o agente.

### Exemplo: o aplicativo pomodoro

Agora, a parte que importa: **fazer o dispositivo realizar algo que não conseguia antes**. Criamos um aplicativo pomodoro completo no reTerminal E1001 exatamente dessa maneira: dois novos comandos de firmware — `pomodoro.start` (faz a contagem regressiva na linha de título da tela de papel eletrônico) e `pomodoro.stop` — e, quando o temporizador termina, o próprio dispositivo envia um evento ao Muse, que o usuário vê como uma notificação no aplicativo.

**Como funciona durante a execução:**

```
Muse app: "Start a 1-minute pomodoro on my reTerminal."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
E-paper title line: "Pomodoro 00:59" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**Toda a alteração, do início ao fim.** Demos ao agente a instrução de uma frase da Etapa 4 acima, e ele fez todo o resto — criou dois arquivos (`main/pomodoro.h`, `main/pomodoro.c`), fez três pequenas alterações (`noise_control.cpp` para anunciar os comandos, `app.c` para encaminhá-los, `CMakeLists.txt` para compilar o novo arquivo) e compilou o firmware. Esta foi a resposta completa do agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**Compile, grave, pareie novamente e experimente** — os mesmos comandos com que o agente terminou:

```sh
tools/board.sh reterminal-e1001 build
tools/board.sh reterminal-e1001 flash
```

**Pareie novamente após a gravação** — o firmware mudou, então o Muse precisa reler o registro de comandos para ver `pomodoro.start`: remova o dispositivo no aplicativo e adicione-o novamente ([Etapa 2](#etapa-2-vinculação--configuração)). Depois diga:

> Inicie um pomodoro de 1 minuto no meu reTerminal.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" alt="Muse confirms the pomodoro.start command" width="300"/></p></a>
</div>

O que você deve ver: o Muse confirma o início, o título na tela de papel eletrônico mostra `Pomodoro 00:59` em contagem regressiva, `Time is up!` quando termina, e o aplicativo Muse recebe a notificação de conclusão — enviada pelo *seu* código, não por algo integrado ao SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" alt="Pomodoro countdown on the reTerminal E1001" width="500"/></p></a>
</div>

Um minuto depois — a tarefa terminou normalmente e enviou o evento de conclusão ao Muse:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" alt="Time is up! when the pomodoro finishes" width="500"/></p></a>
</div>

O log serial do dispositivo mostra o momento exato em que o Muse chama o *seu* código:

```
I (55779) link.noise_ctrl: invoke request: command=pomodoro.start
I (55784) link.noise_ctrl: sent control message (137 bytes)
I (58574) link.led: e-paper fast refresh in 920 ms
I (60151) link.heartbeat: hb t=59s setup=done wifi=up ws=up raw=up ble=off ...
```

Leia as três linhas: o Muse solicitou `pomodoro.start` (linha 1), o firmware aceitou e respondeu (linha 2), e a tela de papel eletrônico foi atualizada com a contagem regressiva (linha 3). As mensagens de pulsação ao redor são os sinais rotineiros de "tudo está bem" do SDK — `setup=done wifi=up ws=up` — seu comando foi executado em meio à operação normal.

**Quem projetou o quê?** O Muse não fez nenhum desenho. O Muse faz apenas duas coisas: entende sua frase ("o usuário quer um pomodoro de 1 minuto") e escolhe uma ferramenta. A caixa de ferramentas é o registro de comandos que o firmware anuncia ao se conectar — a alteração em `noise_control.cpp` feita pelo agente, com cada comando descrito em inglês simples para que o Muse possa avaliar quando usá-lo. Depois que `pomodoro.start` é invocado, tudo na tela — a tarefa de contagem, as atualizações do título e o evento de conclusão — é executado pelo *seu* código C, compilado no firmware. O Muse nunca escreve código e nunca vê a tela.

:::tip
**Mesma frase, ferramentas diferentes.** Diga "Inicie um pomodoro de 1 minuto" a um E1001 executando o firmware padrão do gravador via navegador e você obterá algo completamente diferente — o Muse improvisa com os comandos genéricos que o dispositivo disponibiliza, pois `pomodoro.start` não está em seu conjunto de ferramentas. Essa comparação resume todo o padrão: o dispositivo informa o que *pode* fazer, e a IA decide *quando* fazê-lo. Escrever comandos de firmware é como você coloca novas ferramentas nas mãos do Muse — você nunca programa o próprio Muse. Substitua a lógica do pomodoro por um relé, uma rotina de leitura de sensor ou um braço robótico e nada mais muda.
:::


### Para onde vai seu código agora

Esse é o ciclo completo — e ele se repete para qualquer recurso que você possa imaginar. Informe ao agente o que você deseja; esta tabela (de [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) mostra a ele — e a você — onde cada tipo de alteração deve ser feito:

| Você quer... | Implemente como |
|---|---|
| Que o Muse leia um sensor | Uma leitura em `sensors.read` |
| Que o Muse ligue, desligue ou acione algo | Um novo comando (por exemplo, `relay.set`) |
| Que o Muse mostre algo na tela | `display.draw_url` / um novo comando de tela |
| Uma interface de tela diferente | Alterações em `components/muse/` |
| Que o Muse controle dispositivos na sua rede | Uma habilidade: um arquivo Markdown, sem alteração no firmware |
| O mesmo em um Raspberry Pi | O SDK para Linux |

Referências mais detalhadas para quando você precisar: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adição de comandos, testes), [esp32/devices/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/AGENTS.md) (adaptação para uma nova placa) e o [guia do desafio](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicação no CodeCraft Hub). O repositório da Seeed aceita PRs para suporte a dispositivos e recursos independentes de placa — o agente que você acabou de usar também é a melhor ferramenta para preparar um.

## Recursos

- **[Repositório do Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — código-fonte, placas compatíveis e instruções para compilação própria
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — a ferramenta de gravação via navegador usada na Etapa 1
- **[Tokens do SDK](https://gadgets.muse.ai/settings/sdk-tokens)** — crie e gerencie seus tokens do Muse SDK
- **[Termos do Gadget SDK](https://gadgets.muse.ai/sdk-terms)** — os termos de uso do SDK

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
