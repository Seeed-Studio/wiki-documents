---
description: Digite uma frase e deixe um agente de código editar, gravar e testar o firmware. Dois exemplos, do mais fácil para o mais avançado — seu Wi‑Fi e um botão hello-world, depois uma página onde você desenha um trajeto e o carrinho o percorre.
title: Desenvolvimento com Assistência de IA
keywords:
  - xiao robot kit
  - coding agent
  - ai agent
  - vibe coding
  - claude code
  - codex
  - cursor
  - beginner
  - esp32s3
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_ai_assisted_development
sku: 100058302
sidebar_position: 4
last_update:
  date: 11/19/2026
  author: Atul
createdAt: '2026-11-13'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_ai_assisted_development/
---

# Desenvolvimento com Assistência de IA

<div class="table-center">
<table align="center">
  <tr>
    <th>Kit de Robô XIAO</th>
    <th>Placa de Robô XIAO</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.jpg" style={{width:320, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/bazaar_xiao_robot_board1.jpg" style={{width:320, height:'auto'}}/></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7054" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Adquira agora 🖱️</font></span></strong></a></div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7055" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Adquira agora 🖱️</font></span></strong></a></div></td>
  </tr>
</table>
</div>

:::info Como esta página funciona

**Você digita uma frase. Um agente de código edita o firmware, grava a placa e lê o log serial de volta para você.**

:::

## Visão geral

Dois exemplos, do mais fácil para o mais avançado. Ambos seguem os mesmos três passos: você descreve a mudança, o agente a escreve e grava na placa, e você lê o log que ele relata de volta.

- **[Exemplo 1: Sua Rede e Depois um Botão](#example-1)** — duas linhas de configuração e um botão. Cerca de dez minutos.
- **[Exemplo 2: Um Controle que Desenha Trajetos](#example-2)** — uma página onde você desenha um trajeto em centímetros e o carrinho o percorre segmento por segmento. Mais longo, e o agente faz a maior parte do trabalho.

Ambos funcionam no [repositório de exemplos](https://github.com/Seeed-Projects/XIAO-Robot-Kit). Pinos, fiação e alimentação estão em [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/) e em [Experimentos de Hardware](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_hardware_experiments/).

O rover que roda no Honor Robot Phone é um projeto finalizado baseado nisso — veja o [Exemplo 5](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/#example-5-robot-phone) em Primeiros Passos.

Um *agente* aqui é uma ferramenta que age por conta própria: Claude Code, Codex, Cursor ou qualquer outro agente de código com IA. Ele lê a pasta do projeto, executa o compilador e o gravador, e mantém a porta serial aberta. Você decide o que deve mudar; ele escreve, grava e conta o que voltou.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/from_code_to_motion.png" style={{width:700, height:'auto'}}/></div>

## O que você precisa

- Um **Kit de Robô XIAO** com uma bateria carregada no **conector de bateria** — os motores puxam mais do que uma porta USB consegue fornecer
- O **esp32 core 3.x** na IDE do Arduino — [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/) explica passo a passo. Se ele não estiver instalado, basta dizer: o agente configura para você e pergunta antes de instalar qualquer coisa
- O código de exemplo: [XIAO-Robot-Kit](https://github.com/Seeed-Projects/XIAO-Robot-Kit) — você não precisa cloná‑lo manualmente; ambos os prompts abaixo pedem para o agente verificar o repositório e cloná‑lo quando estiver ausente
- Uma ferramenta de código com IA, instalada e com login feito na sua própria conta — **Claude Code** ou **Codex**, agentes de terminal, ou **Cursor**, um editor com um painel de chat ao lado dos arquivos

Instale a que você escolher a partir da própria página do fornecedor — tudo abaixo começa depois que ela estiver em execução. Inicie em qualquer pasta na qual você possa escrever, não necessariamente o repositório. Diga `test` primeiro: uma resposta significa que a ferramenta está rodando.

Todo exemplo roda no mesmo chassi de carrinho. Se quiser imprimir você mesmo, os arquivos 3D estão na seção **Resources** de [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/#resources), em **Mechanical Design**.

:::tip
Os Exemplos 1 e 2 deixam o agente gravar a placa e ler sua porta serial. Para enviar o código manualmente em vez disso, siga as etapas da IDE do Arduino em [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/).
:::

## 1. Sua Rede e Depois um Botão {#example-1}

O Exemplo 1 é um único prompt com duas tarefas. Primeiro o agente coloca seu Wi‑Fi no exemplo, grava e lê o endereço que a placa imprime. Depois ele adiciona um botão que imprime hello world.

A primeira tarefa são duas strings em um arquivo de cabeçalho, então ela vai junto com a segunda em vez de ter uma seção própria.

### O Prompt

Conecte a bateria, conecte o cabo USB e cole isto:

```text
First check where you are: run git remote -v and look for github.com/Seeed-Projects/XIAO-Robot-Kit.
If that remote is not there, clone https://github.com/Seeed-Projects/XIAO-Robot-Kit.git and do
everything below inside it.

The repository holds three example projects: examples/xiao_robot_kit_web_remote (Arduino,
a Wi-Fi remote control), examples/xiao_robot_kit_ble_control (ESP-IDF, BLE commands) and
examples/xiao_robot_kit_ble_skill (the BLE firmware plus a phone agent skill).
Work on the Wi-Fi remote one.

Step 1, the network: put my home network into it — name MyHome-2.4G, password 12345678.
Tell me which file and which lines you changed. Then flash the board, keep watching its
serial port until it joins the network, and tell me the address it printed — both the IP
and the name it answers to.

Step 2, the button: still in examples/xiao_robot_kit_web_remote, add a button to the web
page. Pressing it prints hello world in the serial log. Leave the motors and the driving
page alone. Then flash again, open the page, press the new button, and keep reading the
serial port until hello world appears. Tell me which files you touched and whether the
test passed.
```

Troque os dois valores pela sua própria rede antes de colar. A placa só entra quando o nome e a senha corresponderem ao seu roteador.

### O que volta

- **Os arquivos e linhas** que ele tocou, e o endereço que a placa imprimiu depois de se conectar.
- **Onde conferir**: esses dois valores ficam no topo de `examples/xiao_robot_kit_web_remote/src/app/car_config.h`, em `WIFI_SSID` e `WIFI_PASS` — e nada mais deve mudar.
- **O endereço** é uma placa em uma rede, então o seu será diferente e muda conforme a rede.
- **`xiaorobot.local`** é o nome mDNS: tente primeiro, e use o IP se a sua rede o descartar.

:::tip
A placa se conecta apenas a redes de **2,4 GHz**. Se o nome e a senha estiverem corretos e ainda assim ela não conectar, seu roteador provavelmente está publicando um único nome para as duas bandas — dê à banda de 2,4 GHz seu próprio SSID.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_hello_button_report.jpg" style={{width:700, height:'auto'}}/></div>

Pressione o novo botão você mesmo e `hello world` aparece no monitor serial. Se compilar e nada aparecer, cole a saída serial de volta no chat.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_hello_button.jpg" style={{width:320, height:'auto'}}/></div>

:::note
O que você receber pode parecer diferente — o botão aparece onde quer que o seu agente decida colocá‑lo, então trate isto como um possível resultado. O que precisa ser verdade é a mensagem: pressione o botão, `hello world` aparece no monitor serial.
:::

## 2. Um Controle que Desenha Trajetos {#example-2}

O Exemplo 1 alterou duas linhas e adicionou um botão. Agora algo maior: um carrinho que percorre um trajeto que você desenha.

Você o descreve, o agente o constrói e grava, depois testa o próprio trabalho antes de entregar — por isso o prompt abaixo é um pouco mais longo. Você também pode pular a escrita: converse a ideia com o agente e deixe que ele escreva o próprio prompt e o execute.

### O que o projeto deve ter

1. **Um canvas** — desenhar com mouse ou dedo, medir em centímetros, e a escala precisa ter um significado.
2. **Uma visualização de depuração** — uma janela de log trazendo a saída serial do firmware e os eventos do protocolo.
3. **Os botões** — calibrar, executar, parada de emergência, limpar e progresso. O controle remoto antigo continua funcionando também.
4. **Critérios de aceitação** — o que conta como pronto, definido antes de qualquer código ser escrito.

A imagem abaixo é apenas para ilustração — o que você realmente receber vai variar conforme o seu prompt e a IA que você usar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_path_drawing_page.jpg" style={{width:620, height:'auto'}}/></div>

### O Prompt

O prompt traz `COM59` e `HelloWorld` — a porta e a rede da máquina em que foi escrito. Altere ambos antes de colar e mantenha a senha fora do git.

```text
First locate the repo: run `git remote -v` and check for `github.com/Seeed-Projects/XIAO-Robot-Kit`. If that remote
is not there, `git clone https://github.com/Seeed-Projects/XIAO-Robot-Kit.git` and do everything below inside it.
Inside the repo use relative paths only — no absolute paths.

You are a senior embedded firmware + web engineer and an autonomous lead. Own the whole feature end to end — do not
ask for step-by-step details.

**Task.** Build a "path-drawing remote" web page for the XIAO Robot Kit (ESP32-S3, Arduino):
- Draw a path on a canvas (mouse + touch); scale in **cm** with a grid ruler (changing scale changes real distance).
- The page converts the path to motion commands and drives the car segment-by-segment over WebSocket.
- Controls: **zero/calibrate**, **start/run**, **e-stop**, clear — plus live progress (done/remaining cm, current
segment).
- Built-in **log window** (mirrors firmware serial + protocol events), so I can send you "log + symptom" for a
round-2 iteration.

**Reference & hardware reuse.** `examples/xiao_robot_kit_web_remote` — reuse its hardware layer (pins, motors,
encoders, IMU) and its drive / encoder-odometry / heading-hold algorithm directly; implement in a **new standalone
folder**, don't modify the example's original files. The new feature **must also keep the example's original remote
control** working: directional keys / joystick, e-stop, calibrate, etc.

**Environment.** Board is **suspended for debug — no real motion**; verify via logs / protocol acks, not movement.
Serial `COM59`. The car joins the same Wi-Fi as this PC: SSID `HelloWorld`, password `HelloWorld` (in your own config
header; don't commit credentials).

**Deliverable.** Flash the final firmware to the board **yourself** (via COM59). Then provide me with: (1) the
**URL / IP address** where the web page is served (e.g., `http://<device-ip>/`) , obtained from the serial log after
the device joins Wi-Fi, and (2) a concise **usage guide** explaining how to open the page, draw a path, set the scale,
calibrate, run, and e-stop — so I can open the page and use it directly. Mark clearly anything not hardware-verified.

**How to work.** Interpret the requirements → write a full spec (architecture, protocol, units, task split) →
dispatch sub-agents per sub-task (firmware closed-loop drive, canvas, scale, send-down state machine, integration) →
each sub-task leaves evidence (real commands + output) → **create your own test agent to run black-box tests**
(drawing, scaling, send-down, e-stop, link-loss, etc.), **and only release after black-box tests pass** → **flash
the final firmware yourself** → then **report the URL and device IP** along with usage instructions.

**Hard requirements.** UI in cm, firmware in mm/deg; waypoint execution = turn angle + straight segment; implement
an encoder-odometry closed-loop "drive N mm"; confirm each segment before sending the next; auto-stop on link loss /
timeout.
```

### O que retorna

Pegue o guia de uso que ele devolver, abra a página e comece a experimentar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_path_drawing.gif" style={{width:320, height:'auto'}}/></div>

### Se ele se comportar mal

Espere bugs na primeira tentativa. LLMs raramente acertam um projeto complexo de primeira. Continue conversando com ele: diga o que deu errado e, para os casos mais difíceis, cole o log recente.

```text
<the symptom, in one sentence — for example: the path turns left but the car turns right>
<the recent log output, pasted>
```

O agente escreveu os testes e as linhas de log, então ele pode ler sua própria saída e corrigir. Os cinco testes de caixa-preta no prompt também são as primeiras coisas a suspeitar: desenho, escala, envio, parada de emergência (e-stop), perda de link.

## FAQs

### P1: Ele relata a edição, mas nada mudou

R: O Arduino faz cache das compilações. Peça `compile --clean` e depois faça o upload novamente.

### P2: O agente diz que gravou o firmware, mas a página não abre

R: Leia o log serial da etapa de gravação e use o endereço impresso ali, não um endereço lembrado. Se nenhum endereço aparecer, a placa nunca entrou na rede — verifique o nome e a senha e, em seguida, a observação sobre 2,4 GHz acima.

### P3: A placa nunca aparece como uma porta COM

R: Coloque-a de volta no bootloader: mantenha pressionado **BOOT** no XIAO, conecte o cabo USB-C, solte e então grave novamente.

## Suporte técnico e discussão sobre o produto

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>