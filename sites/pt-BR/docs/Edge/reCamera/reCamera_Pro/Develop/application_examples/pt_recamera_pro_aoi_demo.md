---
description: Construa uma estação de AOI (Inspeção Óptica Automatizada) de bancada com reCamera Pro e XIAO ESP32-C5 - detecção local de componentes de PCB em 34 classes, plataforma giratória de 4 estações acionada por servo e anel de LEDs WS2812B para APROVADO/REPROVADO.
title: Demonstração de AOI - Inspeção de componentes de PCB em 4 estações
keywords:
  - reCamera
  - reCamera Pro
  - AOI
  - Inspeção Óptica Automatizada
  - inspeção de PCB
  - XIAO ESP32-C5
  - RKNN
  - IA na borda
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_aoi_demo
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: Rick
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_aoi_demo/
createdAt: '2026-11-13'
updatedAt: '2026-12-03'
---

# Demonstração de AOI: inspeção de componentes de PCB em 4 estações

:::warning Escopo da demonstração — leia primeiro
**A reCamera Pro é plenamente capaz de realizar inspeções AOI reais.** Para obter bons resultados, é necessário ajustar o detector com imagens das suas próprias PCBs — ou treinar um modelo dedicado a PCBs — e combiná-lo com iluminação controlada e dispositivos de fixação. Esta demonstração inclui deliberadamente um **modelo de uso geral sem ajuste fino**, portanto, o que você vê aqui demonstra o fluxo de trabalho inicial, **não a precisão de inspeção que o hardware pode alcançar**.

Este projeto é uma **demonstração do fluxo completo**, **não um método rigoroso de AOI (Inspeção Óptica Automatizada) adequado para produção**. Como o detector no dispositivo é um **modelo de componentes de uso geral que não foi ajustado** para essas PCBs específicas, às vezes você verá:

- **Caixas de peças ausentes ("fantasmas") que não correspondem às posições reais dos componentes**;
- **Detecções falsas** — uma placa intacta marcada como REPROVADA ou uma peça realmente ausente não identificada.

A qualidade da detecção também depende da iluminação, do posicionamento da placa e do modelo de referência. Um sistema AOI de produção exigiria um modelo treinado ou ajustado para a tarefa, iluminação controlada e dispositivos de fixação, além de regras de decisão validadas. Considere tudo o que é mostrado aqui apenas como uma demonstração de viabilidade.
:::

Este projeto transforma uma [reCamera Pro](/pt-br/recamera_pro) (RV1126B) em uma estação de bancada de **Inspeção Óptica Automatizada (AOI)**: uma plataforma giratória de 4 estações acionada por servo apresenta as PCBs à câmera, um detector local de componentes com 34 classes inspeciona cada placa usando a NPU e um mecanismo de regras sinaliza **APROVADO (verde) / REPROVADO (vermelho)** em um anel de LEDs WS2812B. Além da simples contagem, a demonstração identifica **quais componentes estão ausentes** em cada placa e pode marcá-los com "caixas fantasmas" tracejadas em vermelho em uma tela MIPI opcional. Tudo — aplicativo da câmera, modelo RKNN, firmware do MCU, scripts da placa, conexões e BOM — é de código aberto no repositório **[xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_14.gif" alt="Desktop AOI station in action" /></div>

:::tip Código-fonte
Tudo o que você precisa para reproduzir este projeto — aplicativo da câmera + modelo RKNN, firmware do XIAO, scripts da placa (incluindo a **interface web bilíngue em chinês/inglês para calibração do servo**), diagramas de conexão e a BOM completa — está disponível como código aberto em **[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**.
:::

## Introdução

Seguindo este tutorial, você construirá um ciclo de inspeção totalmente autônomo que funciona **inteiramente na borda** — não é necessário PC nem nuvem depois que a demonstração estiver instalada:

- **Visão**: um aplicativo nativo da reCamera Pro (`aoi-pcb-detect`) executa um modelo YOLOv8n RKNN (34 classes de componentes eletrônicos, FP16) na NPU RV1126B a ~4–5 fps, publicando as caixas de detecção de cada quadro por um WebSocket local (`ws://127.0.0.1:8124`).
- **Movimento + resultado**: um Seeed **XIAO ESP32-C5** (MicroPython) recebe comandos ASCII da câmera via UART, aciona um servo **DS3218** para mover a plataforma giratória entre 4 estações de PCB e exibe o resultado da inspeção em um **anel WS2812B de 16 LEDs**.
- **Detecção de peças ausentes**: um script "condutor" na câmera coleta amostras das caixas de detecção, compara-as com um **modelo de referência** capturado uma vez de uma PCB intacta e grava a lista de componentes ausentes em `/userdata/aoi-missing.json`.
- **Ciclo da demonstração** (por rodada, estações 1→4, perfil rápido M8b): girar o servo → breve pausa de 0,5 s → coletar amostras das caixas de detecção por 5 s → comparar com o modelo (filtro de ROI + alinhamento por translação + filtragem de modo comum) → gravar a lista de ausentes → resultado no LED (APROVADO verde contínuo / REPROVADO vermelho piscando ×3 / sem dados âmbar) → aguardar 3,5 s → próxima estação. **~10 s por estação, ~44 s por rodada completa** — consulte [Condutor e temporização](#condutor-e-temporização-m8b).

```
┌──────────────────────────────────────────────────────────────────┐
│                        reCamera Pro (RV1126B)                    │
│  aoi-pcb-detect app ── RKNN NPU inference ──► det boxes WS :8124   │
│                              ▲                                   │
│  aoi_conductor.py ── samples WS boxes, golden-template matching  │
│        │ SERVO <angle>                     LED ALL 0 200 0 / red │
│        ▼ UART4 (/dev/ttyS4, 115200 8N1)                          │
│  aoi_cal_server.py ── web UI :8899 for servo calibration         │
└────────┼─────────────────────────────────────────────────────────┘
         ▼ 3 wires (TX/RX/GND) via base board J7
┌─────────────────────────────┐
│  XIAO ESP32-C5 (main.py)    │──PWM──► DS3218 servo ──► 4-slot turntable
│  fw v0.3-c5, MicroPython    │──DIN──► WS2812B 16-LED ring (verdict)
└─────────────────────────────┘
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_10.jpg" alt="System architecture diagram of the AOI station" /></div>

A montagem completa leva cerca de uma tarde: não é necessário soldar, apenas fazer conexões Dupont, e a instalação na câmera é feita com um único script de um clique.

## Preparação do hardware

O núcleo deste projeto é uma **reCamera Pro** (RV1126B) com sua placa base, além de um **XIAO ESP32-C5** como controlador da plataforma giratória:

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
  <th>Seeed Studio XIAO ESP32-C5</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
  <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Compre agora 🖱️</font></span></strong>
   </a>
  </div></td>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-Pre-Soldered-p-6610.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Compre agora 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>

Com as peças da BOM abaixo montadas, a estação concluída fica assim: a reCamera Pro é instalada em uma estrutura de perfis de alumínio 2020, apontada diretamente para baixo, em direção à plataforma giratória com servo e 4 posições, enquanto o XIAO ESP32-C5 e o anel WS2812B de indicação de resultado ficam na base.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="Completed desktop AOI station: reCamera Pro over the 4-slot servo turntable, XIAO ESP32-C5 and WS2812B LED ring" /></div>

### Lista de materiais (BOM)

> 📷 **Espaço reservado para [Imagem 3]** — Foto de todos os itens da BOM dispostos sobre uma mesa: reCamera Pro + placa base, XIAO ESP32-C5, servo DS3218, anel WS2812B de 16 LEDs, fonte CC de 5 V/4 A + conector CC, perfis de alumínio 2020 (2×15 cm + 1×30 cm) + alça de 9 cm, adaptador de 1/4" para M5, cabo MX1.25, fios Dupont, disco de 4 posições impresso em 3D, 4 amostras de PCB. Cada item identificado com um número correspondente ao da tabela.

| # | Item | Especificação | Qtd. | Observações |
|---|------|------|-----|-------|
| 1 | reCamera Pro | RV1126B, reCamera OS | 1 | visão + execução do aplicativo |
| 2 | Placa base da reCamera Pro | com conector J7 MX1.25 de 10 pinos | 1 | fornece UART4 + alimentação |
| 3 | Seeed XIAO ESP32-C5 | placa de desenvolvimento compatível com MicroPython | 1 | controlador da plataforma giratória |
| 4 | Servo digital DS3218 | 20 kg·cm, **versão de 270°**, PWM de 50 Hz | 1 | gira o disco da plataforma |
| 5 | Anel de LEDs WS2812B | 16 pixels, 5 V | 1 | indicador de resultado APROVADO/REPROVADO |
| 6 | Fonte de alimentação | adaptador CC de 5 V / 4 A | 1 | servo + anel de LEDs (não USB!) |
| 7 | Cabo MX1.25 | 10 pinos ou fios individuais | 1 | acesso aos pinos do J7 |
| 8 | Fios Dupont | fêmea/macho conforme necessário | ~6 | XIAO ↔ J7 / servo / LED |
| 9 | Disco da plataforma giratória do servo (impresso em 3D) | Ø160 × 5 mm, PETG (PLA também serve) | 1 | STL no repositório: [`hardware/servo_disc_160mm_DS3218_v4.stl`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/hardware/servo_disc_160mm_DS3218_v4.stl) — camadas de 0,2 mm, 3 paredes, **100% de preenchimento**, sem suportes; fixado ao braço 25T do DS3218 com 4 parafusos **M3×5** |
| 10 | Amostras de PCB para teste | placas com quantidades conhecidas de componentes | 4 | 1 intacta + 3 com peças removidas |
| 11 | Perfil de alumínio 2020 | 15 cm | 2 | montantes da estrutura |
| 12 | Perfil de alumínio 2020 | 30 cm | 1 | viga da base da estrutura |
| 13 | Alça para perfil 2020 | 9 cm | 1 | alça de transporte |
| 14 | Conector de alimentação CC | montagem em painel, compatível com o plugue da fonte | 1 | conector de entrada de 5 V |
| 15 | Adaptador de rosca de 1/4"-20 para M5 | adaptador de rosca para câmera | 1 | montagem da câmera |

As versões do software estão fixadas no repositório: MicroPython **v1.29.0** para XIAO ESP32-C5 (binário incluído) e o modelo `components34.rknn` (incluído no arquivo tar do aplicativo da câmera). As somas de verificação da versão estão publicadas no [README do repositório](https://github.com/xr686/recamera-pro-aoi-demo#release-checksums) — verifique-as após a clonagem se quiser garantir que o pacote está intacto.

## Como funciona

O sistema tem três camadas, cada uma substituível independentemente:

1. **Camada de detecção (aplicativo da câmera)**. O aplicativo `aoi-pcb-detect` captura quadros, executa o modelo RKNN na NPU e transmite as detecções de cada quadro como mensagens JSON em `ws://127.0.0.1:8124`. Cada mensagem tem o formato `{"type":"results","frame":{"width":1280,"height":720},"results":[{"cls_name":"ic","box":[x1,y1,x2,y2]}, ...]}` com coordenadas em pixels. O aplicativo também grava as contagens de cada quadro em seu registro (`/userdata/local/apps/aoi-pcb-detect/logs/app.log`), que o condutor mantém como alternativa baseada apenas em contagem.
2. **Camada de avaliação (condutor)**. O `aoi_conductor.py` na placa controla todo o ciclo: envia comandos `SERVO <angle>` via UART4 para posicionar cada estação, coleta amostras do WebSocket durante um intervalo fixo, normaliza as caixas para coordenadas de 0 a 1, filtra caixas fora da ROI, grandes demais ou que tocam as bordas, alinha as detecções atuais ao modelo de referência com um deslocamento de translação mediano (limitado a 0,15), verifica se cada caixa do modelo tem uma detecção correspondente, subtrai as caixas "ausentes" de modo comum (componentes pouco detectáveis que o detector não consegue identificar nem mesmo na placa de referência intacta) e grava o resultado atomicamente em `/userdata/aoi-missing.json`.
3. **Camada de movimento + indicação (firmware do XIAO)**. O firmware MicroPython (`main.py`, firmware v0.3-c5) escuta na UART (e na serial USB) um protocolo ASCII baseado em linhas (`SERVO`, `GOTO`, `LED`, `STATUS`, …), gera PWM de 50 Hz para o servo DS3218 e aciona o anel WS2812B. Ele não mantém estado da inspeção — toda a avaliação ocorre na câmera.

Uma **quarta camada opcional** é a interface MIPI no dispositivo (`aoi_display`), que consulta periodicamente `aoi-missing.json` e desenha caixas tracejadas vermelhas nas posições ausentes. Trata-se de uma personalização na placa e **não faz parte do pacote de código aberto** — consulte [Opcional: tela MIPI](#opcional-interface-MIPI-na-placa).

### Pré-requisitos

- Uma **reCamera Pro** com a placa base, executando o reCamera OS e acessível via SSH a partir do seu PC (consulte [Terminal, SSH e UART de depuração](/pt-br/recamera_pro_terminal/)). Você precisa do endereço IP da placa e da senha de root.
- Um PC (Linux/macOS/Windows) com **Python 3.8+**, `pip` e clientes SSH/SCP. O `install.py` também precisa de `paramiko`; os scripts de gravação do XIAO precisam de `esptool` e `mpremote` (instalados por `prep.sh`).
- As peças listadas na [lista de materiais](#preparação-do-hardware) acima, incluindo uma **fonte de alimentação de 5 V / 4 A** para o servo e o anel de LEDs.
- 4 amostras de PCB para teste: uma **placa de referência intacta** (estação 1) e três placas com alguns componentes removidos (estações 2–4). Layouts idênticos funcionam melhor — o modelo de referência é compartilhado por todas as estações.
- Um disco giratório impresso em 3D que se encaixa no braço do servo DS3218 e mantém cada PCB plana sob a lente — o STL final (v4, Ø160 × 5 mm) está no repositório em [`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware) (preferencialmente PETG, preenchimento de 100%; fixe com parafusos **M3×5** — os M3×8 atingiriam a carcaça do servo).
## Conexões

Apenas **três fios de sinal** ligam a reCamera Pro ao XIAO (TX, RX, GND). O servo e o anel de LEDs são alimentados pela fonte externa de 5 V, nunca pelo XIAO ou pela câmera.

### J7 da placa base da reCamera Pro (10 pinos, MX1.25)

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_9.jpg" alt="reCamera Pro base board J7 10-pin MX1.25 header close-up" /></div>

| Pino | Função | Observação |
|-----|----------|------|
| 1–4 | CAN0_RXD / CAN0_TXD / CAN1_RXD / CAN1_TXD (M0) | não utilizado nesta demonstração |
| 5 | UART4_TX (GPIO5_A2) | placa → XIAO (lado RX) |
| 6 | UART4_RX (GPIO5_A3) | placa ← XIAO (lado TX) |
| 7–8 | Alimentação de 12–24 V (12to24V_IO1 / IO2) | ⚠️ **ALTA TENSÃO — NUNCA conecte estes pinos ao XIAO** |
| 9 | GND | terra comum |
| 10 | DC_IN (linha de entrada CC da placa, protegida por fusível de 1,5 A) | ⚠️ linha de alimentação — **não conecte ao XIAO** |

:::danger
Os pinos **7 e 8 do J7 conduzem 12–24 V**, e o pino **10 é a linha de entrada CC da placa** (protegida por um fusível de 1,5 A). Confira a pinagem antes de conectar qualquer coisa — conectar qualquer um desses pinos ao XIAO irá destruí-lo. O conector J7 **não fornece pino de alimentação de 3,3 V/5 V**, portanto o XIAO deve ser alimentado separadamente pela porta USB-C.
:::

Na placa, a UART4 aparece como `/dev/ttyS4` (115200 8N1, modo bruto).

### Lado do XIAO ESP32-C5

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_4.jpg" alt="XIAO ESP32-C5 pin wiring close-up" /></div>

| Pino do XIAO | GPIO | Função | Conectar a |
|----------|------|----------|-----------|
| D7 | GPIO12 | UART RX | Pino 5 do J7 (UART4_TX) |
| D6 | GPIO11 | UART TX | Pino 6 do J7 (UART4_RX) |
| D0 | GPIO1 | PWM do servo (50 Hz) | Sinal do DS3218 (laranja) |
| D1 | GPIO0 | Entrada de dados WS2812 | DIN do anel de LEDs |
| 5V | — | alimentação do servo + LEDs | fonte externa de 5 V 4 A (+) |
| GND | — | terra comum | fonte externa (−) **e** pino 9 do J7 |

:::caution
O ESP32-C5 **não possui UART2** (ao contrário do ESP32 clássico). O firmware usa UART0/UART1 remapeadas para **GPIO11 (TX) / GPIO12 (RX)**. Alimente o servo e o anel de LEDs pela fonte externa de 5 V 4 A, não pela linha USB/3V3 do XIAO — a corrente de bloqueio do servo causará uma queda de tensão no MCU.
:::

### Resumo das conexões

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_5.jpg" alt="DC 5V power input wiring close-up" /></div>

```
reCamera Pro J7 pin5 (UART4_TX) ──► XIAO D7 (GPIO12 RX)
reCamera Pro J7 pin6 (UART4_RX) ◄── XIAO D6 (GPIO11 TX)
reCamera Pro J7 pin9 (GND)      ─── XIAO GND ─── PSU GND   (three-way common ground)
XIAO 5V                         ─── PSU 5V (+)
DS3218: orange=D0(GPIO1), red=PSU 5V, brown=PSU GND
WS2812B ring: DIN=D1(GPIO0), VCC=PSU 5V, GND=PSU GND
```

A taxa de transmissão é **115200, 8N1**, sem controle de fluxo, com protocolo ASCII baseado em linhas. As fotos de referência das conexões estão em [`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md).

:::tip Verifique antes de ligar
1. Os pinos 7/8 do J7 (12–24 V) **não** estão conectados a nada no lado do XIAO.
2. O polo negativo da fonte, o GND do XIAO e o pino 9 do J7 estão todos interligados — a ausência de um terra comum é a principal causa de oscilações no servo (consulte Solução de problemas).
3. O XIAO tem sua própria fonte de alimentação USB-C; o servo e o anel de LEDs recebem 5 V da fonte, não do XIAO.
:::
## Grave o firmware do XIAO ESP32-C5

:::danger AVISO DE INUTILIZAÇÃO
O deslocamento do carregador de inicialização do ESP32-C5 é **`0x2000`**. Gravar o binário do MicroPython em `0x0` ou `0x1000` (o deslocamento do ESP32 clássico) sobrescreve a área de inicialização/partição e faz a placa parecer incapaz de inicializar. O `flash.sh` fornecido já usa o deslocamento correto — se você gravar manualmente com o esptool, confira-o.
:::

Em um PC, com o XIAO conectado via USB-C:

```bash
git clone https://github.com/xr686/recamera-pro-aoi-demo.git
cd recamera-pro-aoi-demo/xiao-firmware
./prep.sh                       # once per host PC: installs esptool/mpremote/pyserial
PORT=/dev/ttyACM0 ./flash.sh    # Linux; macOS: /dev/cu.usbmodem*, Windows: COMx
python3 verify.py               # optional: full USB-serial command self-test
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_11.jpg" alt="Terminal output of a successful XIAO flash.sh run" /></div>

O `flash.sh` executa quatro etapas em ordem:

1. **Apaga a memória flash** (`esptool --chip esp32c5 erase_flash`).
2. **Grava o MicroPython v1.29.0** a partir do arquivo `SEEED_XIAO_ESP32C5-v1.29.0.bin` incluído, no deslocamento **`0x2000`**, com `--flash_mode dio --flash_freq 80m --flash_size 8MB`.
3. **Envia o firmware** `main.py` (firmware v0.3-c5) para o sistema de arquivos do MicroPython via `mpremote`.
4. **Reinicia a placa** para que `main.py` seja executado imediatamente.

Se a porta serial não for encontrada ou não permitir gravação: no Linux, adicione seu usuário ao grupo `dialout` (`sudo usermod -aG dialout $USER` e, em seguida, entre novamente na sessão). Se a placa não for detectada, entre no modo de download: mantenha **BOOT** pressionado, pressione **RESET**, solte BOOT e execute `flash.sh` novamente.

**Autoteste ao ligar**: a cada inicialização, o firmware move o servo para 90°, executa uma passagem de arco-íris pelo anel de LEDs, apaga os LEDs e exibe `AOI-TEST-FW v0.3 XIAO-ESP32C5 READY (type HELP)` — ver o arco-íris ao ligar significa que o servo, os LEDs e o firmware estão funcionando corretamente.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_6.jpg" alt="WS2812B LED ring rainbow self-test at XIAO power-on" /></div>

:::note Gravação manual (avançado)
Se preferir comandos diretos do esptool, a chamada exata usada por `flash.sh` é:

```bash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 erase_flash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 \
  --before default_reset --after hard_reset \
  write_flash -z --flash_mode dio --flash_freq 80m --flash_size 8MB \
  0x2000 SEEED_XIAO_ESP32C5-v1.29.0.bin
mpremote connect /dev/ttyACM0 fs cp main.py :main.py
mpremote connect /dev/ttyACM0 reset
```

Mantenha o chip (`esp32c5`), o deslocamento (`0x2000`) e os parâmetros de gravação exatamente como mostrado — configurações copiadas de tutoriais do ESP32 clássico ou do ESP32-S3 são a causa mais comum de uma placa parecer "morta" após a gravação manual.
:::

## Instale o aplicativo da câmera

O modelo de detecção e o aplicativo são fornecidos em um **único pacote** (`camera-app/aoi-pcb-detect.tar.gz`, 5,4 MB): código do aplicativo, manifesto, arquivos de bloqueio de integridade **e** o modelo RKNN (`components34.rknn`, YOLOv8n, 34 classes, FP16, destino `rv1126b`). Não há etapa separada de download ou conversão do modelo.

### Instalação com um clique (recomendada)

Em um PC que consiga acessar a placa via SSH:

```bash
cd recamera-pro-aoi-demo/camera-app
pip install paramiko
export BOARD_PASS='<your board root secret>'
python3 install.py --host <BOARD_IP>
```

O `install.py` faz tudo em uma única execução:

1. **Desativação da verificação de assinatura (somente para desenvolvimento)** — mantém `APPMGR_REQUIRE_SIGNATURE=0` em `/etc/profile.d/RkEnv.sh` e reinicia `appmgr` com essa variável de ambiente (o arquivo original é salvo antes). Ignore esta etapa com `--no-fix-sig` se sua placa já aceitar pacotes não assinados.
2. Envia o pacote via SFTP para `/userdata/appstage/`.
3. Chama a API local do appMgr: `upload` → `install` → `switch` (ativar).
4. Verifica por até 150 s se o aplicativo está listado em `running_apps` **e** produz linhas de inferência `frame#` em `/userdata/local/apps/aoi-pcb-detect/logs/app.log`.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_12.jpg" alt="Terminal output of a successful install.py one-click installation" /></div>

Ao terminar, você deverá ver a transmissão de detecção ao vivo na interface web da placa (App Center → **AOI PCB Detect**), com inferência de aproximadamente 4–5 fps em 34 classes de componentes.

> 📷 **Espaço reservado para [Imagem 10]** — Captura de tela do App Center da interface web da reCamera Pro com o aplicativo AOI PCB Detect em execução: vídeo ao vivo com caixas de detecção coloridas sobre os componentes da PCB e rótulos de classe, com o indicador de fps visível.

Opções úteis de `install.py`: `--user` (usuário SSH, padrão `root`), `--tar` (caminho para outro pacote), `--no-fix-sig` (ignora a desativação da verificação de assinatura), `--timeout` (tempo limite de conexão SSH). A senha é lida **somente** da variável de ambiente `BOARD_PASS` — ela nunca é passada na linha de comando.

### Instalação manual (alternativa)

Se você não puder executar `install.py` (por exemplo, se não houver Python no seu PC), poderá instalar o pacote pela interface web da placa:

1. Acesse a placa via SSH e aplique a mesma desativação da verificação de assinatura para desenvolvimento usada pelo instalador: adicione `export APPMGR_REQUIRE_SIGNATURE=0` a `/etc/profile.d/RkEnv.sh` (faça uma cópia de segurança do arquivo antes) e reinicie `appmgr` para que ele carregue a variável de ambiente.
2. Copie `camera-app/aoi-pcb-detect.tar.gz` para a placa (por exemplo, usando `scp` para `/userdata/appstage/`).
3. Na interface web da placa, abra **App Center**, use o fluxo local de envio e instalação para instalar o pacote e, em seguida, ative o aplicativo.
4. Confirme se ele está em execução: `tail -f /userdata/local/apps/aoi-pcb-detect/logs/app.log` deve mostrar linhas de inferência `frame#`.

:::caution
`APPMGR_REQUIRE_SIGNATURE=0` desativa a verificação de assinatura do pacote do aplicativo para permitir a instalação deste pacote de demonstração não assinado — **use apenas em dispositivos de desenvolvimento/demonstração**, nunca em um produto comercializado. Para reverter: remova a linha `export APPMGR_REQUIRE_SIGNATURE=0` de `/etc/profile.d/RkEnv.sh` (uma cópia `.bak` é criada automaticamente pelo instalador) e reinicie.
:::

:::tip Avançado: use seu próprio modelo
O modelo do pacote foi convertido de [lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) v.5 com rknn-toolkit2 2.3.2 (`target_platform="rv1126b"`, FP16, sem quantização, média 0 / desvio padrão 255). Para treinar novamente ou reconverter seu próprio detector, consulte o diretório [`model-conversion/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/model-conversion) — ele inclui os scripts de exportação/conversão e um relatório completo de conversão. Para o fluxo geral de conversão, consulte [Converter modelos com RKNN-Toolkit2](/pt-br/recamera_pro_rknn_model_conversion/).
:::
## Implantar os scripts na placa

Os scripts de demonstração estão em [`board-scripts/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/board-scripts). Três deles são executados **na reCamera Pro** (reCamera OS, ambiente de usuário busybox); `calibration.html` é executado **no seu PC** e não precisa de instalação:

| Arquivo | Instalar em | Finalidade |
|------|-----------|---------|
| `calibration.html` | (nenhum — abra no Chrome/Edge no seu PC) | página de calibração do servo **sem instalação**: Web Serial via USB diretamente para o XIAO, sem necessidade de Python |
| `aoi_cal_server.py` | `/userdata/aoi_cal_server.py` | interface web de calibração do servo na porta **8899** (alternativa via UART na placa) |
| `aoi_conductor.py` | `/userdata/aoi_conductor.py` | ciclo principal da demonstração (M8b): girar → amostrar detecções WS → comparar com o modelo de referência → listar peças ausentes → indicar o resultado por LED |
| `aoi_conductor_legacy.py` | (apenas para referência) | controlador original baseado em contagem (acompanha `app.log`, regras de contagem mediana exata), mantido para referência/reversão |
| `S98aoi_autostart` | `/etc/init.d/S98aoi_autostart` (chmod +x) | inicialização automática ao ligar + configuração de UART/GPIO |

Instale a partir de um PC com acesso SSH:

```bash
cd recamera-pro-aoi-demo/board-scripts
scp aoi_cal_server.py aoi_conductor.py root@<BOARD_IP>:/userdata/
scp S98aoi_autostart root@<BOARD_IP>:/etc/init.d/
ssh root@<BOARD_IP> 'chmod +x /etc/init.d/S98aoi_autostart && /etc/init.d/S98aoi_autostart start'
```

O aplicativo de detecção em si **não** é iniciado por esses scripts — o `boot_restore` do appmgr o inicia automaticamente a cada inicialização (consulte [Inicialização automática ao ligar](#inicialização-automática-ao-ligar)).

## Calibração

### Etapa 1 — Calibrar os ângulos da plataforma giratória

Há duas maneiras de calibrar — escolha a mais conveniente:

**Opção A — página HTML sem instalação (recomendada).** Baixe [`board-scripts/calibration.html`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/calibration.html) do repositório da demonstração e **abra-o diretamente no Chrome ou Edge para desktop** — sem Python, sem implantação na placa. Conecte o XIAO ESP32-C5 ao computador com um cabo USB, clique em **🔌 Connect XIAO (USB)** e selecione sua porta serial (115200 baud). A página usa a Web Serial API do navegador para enviar os mesmos comandos que o firmware já aceita em seu console USB. Mova cada estação até ficar sob a lente, registre seu ângulo, clique em **💾 Export aoi-cal.json** e copie o arquivo para a placa da câmera:

```bash
scp aoi-cal.json root@<BOARD_IP>:/userdata/aoi-cal.json
```

:::note
O Web Serial requer o Chrome/Edge para desktop (Firefox, Safari e navegadores de celular não são compatíveis). Ao calibrar via USB, primeiro pare o controlador (`touch /tmp/aoi_conductor.stop`) para que a conexão UART da placa e seus comandos USB não disputem o controle do servo; reinicie-o quando terminar.
:::

**Opção B — interface web na placa (:8899).** Abra `http://<BOARD_IP>:8899/` em um navegador na mesma rede — use esta opção se preferir calibrar pela conexão UART da placa, mantendo o XIAO conectado por fios à placa base. O servidor de calibração encaminha apenas comandos autorizados (`STATUS`, `HELP`, `SERVO 0-180`, `GOTO 0-3`) ao XIAO por `/dev/ttyS4`, e os ângulos são salvos automaticamente em `/userdata/aoi-cal.json`.

Ambas as páginas são **bilíngues (inglês / chinês)** — o idioma padrão é o inglês, e um seletor de idioma no cabeçalho da página muda instantaneamente para chinês (a escolha é lembrada no navegador).

> 📷 **Espaço reservado para [Imagem 11]** — Captura de tela da página de calibração (calibration.html ou :8899): controle deslizante de movimentação do servo com botões de ajuste de ±1°/±5°, os quatro botões de registro das estações ("record current angle") e a indicação do ângulo atual.

1. Mova o servo com o controle deslizante até que **o encaixe da PCB da estação 1 fique centralizado sob a lente da câmera**.
2. Clique em **record current angle** para a estação 1.
3. Repita para as estações 2, 3 e 4 — cada PCB deve chegar sob a lente na **mesma orientação e posição**, pois as quatro estações compartilham um único modelo de referência.
4. Os ângulos são armazenados em `/userdata/aoi-cal.json` (exportados e copiados na Opção A, salvos automaticamente na Opção B):

```json
{"slots": {"1": 45, "2": 90, "3": 135, "4": 180}}
```

:::tip
Os ângulos calibrados são graus reais (0–270); o controlador os converte para as unidades de servo de 0–180 do firmware antes de enviá-los. Se uma placa ficar descentralizada, registre novamente essa estação — não compense no software, pois isso desalinharia o modelo compartilhado.
:::

### Etapa 2 — Capturar o modelo de referência

O modelo de referência `/userdata/aoi-template.json` é uma lista de caixas de componentes amostradas **uma vez** da **PCB de referência intacta** sob a lente na estação 1. Formato (coordenadas normalizadas de 0 a 1):

```json
{"meta": {"station": 1, "note": "intact reference PCB"},
 "single": [{"cls_name": "ic", "x1": 0.12, "y1": 0.08, "x2": 0.18, "y2": 0.14}]}
```

Para capturá-lo, posicione a estação 1 sob a lente (pela interface de calibração da Etapa 1) e, em seguida, colete as detecções WebSocket em tempo real do aplicativo **na placa**. O aplicativo publica mensagens `{"type":"results","frame":{"width":W,"height":H},"results":[{"cls_name":...,"box":[x1,y1,x2,y2]},...]}` em `ws://127.0.0.1:8124`; normalize cada caixa pelo tamanho do quadro. Um script mínimo de captura (execute-o no mesmo ambiente Python usado pelo controlador, que tem `websockets` instalado):

```python
import asyncio, json, websockets

async def main():
    boxes = {}
    async with websockets.connect("ws://127.0.0.1:8124",
                                  close_timeout=0.5) as ws:
        try:
            for _ in range(60):          # ~60 frames is plenty
                j = json.loads(await asyncio.wait_for(ws.recv(), 5))
                if j.get("type") != "results":
                    continue
                fr = j.get("frame") or {}
                fw, fh = fr.get("width", 1280), fr.get("height", 720)
                for it in j.get("results") or []:
                    b = it.get("box")
                    if not b or len(b) < 4:
                        continue
                    key = (it.get("cls_name"), round(b[0]/fw, 3),
                           round(b[1]/fh, 3))
                    boxes[key] = {"cls_name": it["cls_name"],
                                  "x1": b[0]/fw, "y1": b[1]/fh,
                                  "x2": b[2]/fw, "y2": b[3]/fh}
        finally:
            ws.transport.abort()         # kit WS server ignores close handshake
    tpl = {"meta": {"station": 1}, "single": list(boxes.values())}
    with open("/userdata/aoi-template.json", "w") as f:
        json.dump(tpl, f)
    print("template boxes:", len(tpl["single"]))

asyncio.run(main())
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_3.jpg" alt="Four PCBs arranged in a cross pattern on the servo turntable" /></div>

Elimine caixas duplicadas entre quadros (o trecho usa como chave a classe e o canto superior esquerdo arredondado) e capture sob a **mesma iluminação** que será usada na demonstração — a sensibilidade da detecção varia com a luz ambiente, e componentes pouco detectáveis não identificados durante a captura tornam-se posteriormente caixas "ausentes" em modo comum.

Para manter a iluminação estável, esta montagem adiciona uma **luz de preenchimento branca** ao lado da lente. Ela ilumina a PCB com luz uniforme e neutra para que as pontuações de detecção permaneçam consistentes entre a captura do modelo e a demonstração ao vivo, independentemente da iluminação do ambiente:

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_2.jpg" alt="Close-up of the white fill light mounted next to the reCamera Pro lens" /></div>

### Etapa 3 — Definir as regras de inspeção

`/userdata/aoi-rules.json` contém uma tolerância unilateral de contagem por grupo de componentes:

```json
{"single": {"ic": 26, "capacitor": 8}}
```

Uma contagem em tempo real abaixo de `want − 1` resulta em reprovação; detecções extras de "ruído" causadas pelo limiar baixo nunca reprovam uma placa intacta. Sem um arquivo de modelo, o controlador recorre à avaliação legada baseada apenas em contagem de `app.log` (regras de correspondência exata por estação, como em `aoi_conductor_legacy.py`).

### Como funciona a correspondência (por estação)

1. **Filtro de ROI** — descarta caixas detectadas em tempo real fora da ROI delimitada pelo modelo, caixas grandes demais (área normalizada > 0,06) e caixas que tocam a borda do quadro (< 0,01 ou > 0,99).
2. **Alinhamento por translação** — estima um deslocamento global a partir da mediana dos deslocamentos entre vizinhos mais próximos das caixas detectadas em tempo real e das caixas do modelo (limitado a 0,15; usa deslocamento zero quando há poucas amostras) e, em seguida, desloca o modelo.
3. **Verificação de presença** — uma caixa do modelo está *presente* se uma caixa detectada em tempo real do mesmo grupo de classes corresponder a ela (distância entre centros ≤ 0,5 × diagonal do modelo, ou IoU > 0,2) em uma quantidade suficiente de quadros amostrados.
4. **Filtro de modo comum** — caixas já "ausentes" na placa de referência intacta (armazenadas em cache a partir da estação 1 em `/userdata/aoi-missing-st1.json`) são subtraídas das estações 2–4, para que componentes pouco detectáveis que o detector não consegue ver não sejam relatados como peças removidas.
5. **Gravação atômica** — a lista de ausências é gravada em `/userdata/aoi-missing.json` por meio de um arquivo temporário seguido de renomeação, para que uma interface de exibição que consulta o arquivo periodicamente nunca leia um JSON parcialmente gravado.
## Opcional: tela MIPI (interface na placa)

:::note Escopo real
A interface MIPI no dispositivo (`aoi_display`) usada na configuração de referência é uma **personalização da placa e NÃO faz parte do pacote de código aberto**. Ela não é necessária para reproduzir a demonstração — os resultados no anel de LEDs e `/userdata/aoi-missing.json` funcionam plenamente sem nenhuma tela. Esta seção documenta seu funcionamento e a interface pública de dados, para que você possa criar sua própria interface.
:::

Na configuração de referência, uma pequena interface nativa é exibida em um painel MIPI DSI de 720×1280 conectado à reCamera Pro:

- vídeo ao vivo da câmera com caixas de detecção,
- **caixas fantasma vermelhas tracejadas** desenhadas nas posições dos componentes ausentes, além de uma lista de peças ausentes e uma barra de status (observação: como o detector é um modelo de uso geral sem ajustes específicos, as caixas fantasma podem estar deslocadas em relação às posições reais dos componentes — consulte o [aviso sobre o escopo da demonstração](#demonstração-aoi-4-estações-inspeção-de-componentes-de-pcb) no início),
- informações de resultado e estado por estação.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_7.jpg" alt="Inspection screen showing a red FAIL verdict with the missing-parts list (Capacitor MISS / IC MISS)" /></div>

**A interface pública de dados** é o arquivo que o controlador grava após cada estação:

```json
{"station": 4, "ts": 1764000000000, "verdict": "FAIL",
 "missing": [{"cls_name": "ic", "x1": 0.31, "y1": 0.22, "x2": 0.36, "y2": 0.27}],
 "counts": {"ic": 9, "capacitor": 16}}
```

- `station` — 1–4, a estação recém-avaliada; `ts` — milissegundos desde a época Unix.
- `verdict` — `PASS` / `FAIL` / `NODATA`, conforme decidido pelo controlador.
- `missing` — caixas normalizadas (0–1) dos componentes presentes no modelo de referência, mas não encontrados ao vivo; as coordenadas já estão alinhadas por translação, portanto uma interface pode desenhá-las diretamente sobre o quadro de vídeo.
- `counts` — medianas das contagens de grupos detectados ao vivo na estação.

Qualquer interface (LVGL, um aplicativo DRM/KMS nativo ou até uma página web servida pela placa) pode consultar esse arquivo periodicamente — ele é substituído atomicamente, portanto um laço simples de leitura é seguro. Na configuração de referência, a tela é iniciada na inicialização por um script de inicialização `S99aoi_display` (após `S98aoi_autostart`), e seu inicializador verifica o `/proc/<pid>/cmdline` do PID antes de confiar em um arquivo PID — consulte as perguntas e respostas sobre reutilização de PID abaixo para entender por que isso é importante em sistemas busybox.

## Controlador e temporização (M8b)

### Execute o ciclo

Com o aplicativo instalado, os scripts implantados, a plataforma giratória calibrada e o modelo e as regras definidos, inicie o ciclo (`/etc/init.d/S98aoi_autostart start` ou simplesmente reinicie) e observe o anel de LEDs:

- **Verde contínuo** — aprovado.
- **Vermelho piscando ×3** — reprovado.
- **Âmbar** — o aplicativo de detecção não está produzindo dados (verifique o log do aplicativo).

O log do controlador (`/userdata/aoi-conductor.log`) mostra cada rodada: movimentos do servo, quadros amostrados, deslocamentos de alinhamento, contagens de ausências e resultados. Encerre de forma controlada com `touch /tmp/aoi_conductor.stop`. Para avaliar manualmente uma única estação enquanto o ciclo está pausado:

```bash
python3 /userdata/aoi_conductor.py --once <1|2|3|4> [--rotate]
```

`--once` não altera o sinalizador de parada nem inicia o ciclo; sem `--rotate`, ele avalia a estação que estiver sob a câmera no momento.

:::note Os resultados da demonstração são predefinidos — e como mudar para a avaliação real
Na configuração de demonstração fornecida, os resultados dos LEDs são **predefinidos para exibição**: a estação 1 contém a PCB de referência intacta (sempre aprovada) e as estações 2–4 contêm placas com componentes removidos (sempre reprovadas). Isso é fixado por dois sinalizadores próximos ao início de `aoi_conductor.py`:

```python
ST1_FORCE_PASS = True    # station 1 verdict hardwired PASS
ST234_FORCE_FAIL = True  # stations 2/3/4 hardwired FAIL
```

As **anotações de componentes ausentes são sempre calculadas ao vivo** a partir da correspondência com o modelo, independentemente desses sinalizadores — o resultado bruto da correspondência continua sendo registrado. Para deixar o mecanismo de correspondência decidir os resultados (modo de inspeção real), defina ambos os sinalizadores como `False` em `/userdata/aoi_conductor.py` e reinicie o controlador (`/etc/init.d/S98aoi_autostart restart`). No modo real, o resultado segue a correspondência com o modelo e as regras de contagem unilaterais; portanto, espere reprovações também na placa intacta se a iluminação reduzir a sensibilidade da detecção (consulte a observação sobre a concessão abaixo).
:::

### Cadência e desempenho da detecção

O perfil rápido M8b é uma **alteração apenas de parâmetros** — o código de correspondência e avaliação é idêntico byte a byte ao da versão original com janela de 30 s:

| Métrica | Perfil original | Perfil rápido M8b |
|--------|------------------|------------------|
| Por estação | ~72–75 s | **~10 s** (medidos 9,4–10,9 s) |
| Rodada completa (4 estações) | ~295 s | **~44 s** (6,7× mais rápido) |
| Janela de amostragem | 30 s | 5 s (~25 quadros a ~4–5 fps) |
| Espera pela estabilização do servo | 3,5 s | 0,5 s (sem estabilização completa) |

| Parâmetro | Original | M8b | Observação |
|-----------|----------|-----|------|
| `SAMPLE_S` | 30.0 | **5.0** | uma janela de nova tentativa se quadros < `MIN_FRAMES` |
| `MIN_FRAMES` | 5 | **3** | |
| `SETTLE_S` | 3.5 | **0.5** | a plataforma giratória ainda pode estar em movimento |
| `HOLD_S` | 6.0 | **3.5** | piscada de 1,05 s + manutenção de 3,5 s ≤ 5 s |
| Piscada vermelha ligada/desligada | 0,4 / 0,3 s | **0,2 / 0,15 s** | ×3 |
| Pausa do ciclo principal | 1,0 s | **0,3 s** | |

Todos os parâmetros ficam no início de `board-scripts/aoi_conductor.py` — edite, envie novamente com `scp` e reinicie.

:::caution Concessão aceita
A janela curta e a amostragem antes da estabilização completa da plataforma giratória fazem a *contagem de componentes ausentes* oscilar entre rodadas (por exemplo, 13–15 / 18–21 / 21–26 nas estações 2/3/4 da configuração de referência). Os resultados predefinidos da demonstração não são afetados; a anotação com caixas fantasma continua sendo o principal resultado. Se precisar de contagens estáveis, aumente `SAMPLE_S` e `SETTLE_S` novamente em direção aos valores originais.
:::

### A correção da negociação de encerramento do WebSocket (essencial)

O servidor WS do kit não responde à negociação de encerramento da RFC 6455, portanto um encerramento controlado de `websockets` fica bloqueado durante todo o tempo limite de 30 s — uma janela de "5 s" leva, na verdade, ~35 s. O controlador fornecido conecta-se com `close_timeout=0.5` e chama `ws.transport.abort()` logo após a amostragem (uma desconexão não controlada; o servidor a trata como uma queda normal, verificada em muitas reconexões). **Se você modificar o código de amostragem, mantenha ambas as partes dessa correção**, caso contrário o tempo por estação aumentará silenciosamente em 30 s. O trecho de captura do modelo acima inclui a mesma correção.
## Inicialização automática ao ligar

`S98aoi_autostart` (instalado em `/etc/init.d/`, executado pelo init do busybox após `S94appmgr`) faz, nesta ordem:

1. Exporta **GPIO201** (LED externo) em nível alto.
2. Configura `/dev/ttyS4` para **115200 em modo bruto** (`stty`).
3. Inicia `aoi_cal_server.py` (:8899) se ainda não estiver em execução.
4. Inicia `aoi_conductor.py` se ainda não estiver em execução (log de inicialização: `/userdata/aoi-conductor-boot.log`).

A condição "já em execução" é verificada por meio da varredura de `/proc/*/cmdline` — o `pgrep` do busybox não é confiável no reCamera OS, e uma simples verificação de atividade por arquivo PID (`kill -0`) também não é suficiente, pois **PIDs são reutilizados após a reinicialização** (consulte as perguntas e respostas). Gerencie-o com:

```bash
/etc/init.d/S98aoi_autostart start|stop|restart
# logs: /userdata/aoi-autostart.log, /userdata/aoi_cal_server.log, /userdata/aoi-conductor-boot.log
```

O próprio aplicativo de detecção é restaurado automaticamente pelo `boot_restore` do appmgr a cada inicialização — nenhuma configuração adicional é necessária. Se você usar a tela MIPI opcional, forneça a ela seu próprio script de inicialização `S99aoi_display` (com ordem de inicialização posterior à de S98), com tratamento de arquivo PID verificado por cmdline.

## Verifique a demonstração

Siga esta lista de verificação após a implantação; cada etapa isola uma camada do sistema.

1. **Autoteste do XIAO**: desligue e ligue o XIAO → servo a 90° + uma passagem de arco-íris + mensagem `AOI-TEST-FW v0.3 … READY` na serial USB.
2. **Dispositivo serial da placa**: na reCamera Pro, execute `ls /dev/ttyS4` e `stty -F /dev/ttyS4 115200 raw`.
3. **Teste de comunicação UART**: execute `echo STATUS > /dev/ttyS4` e capture a resposta (o busybox não tem `timeout`; use `cat /dev/ttyS4 > /tmp/uart.log &` em segundo plano) — a resposta esperada é `OK angle=… leds=… uart=1 fw=v0.3-c5`.
4. **Resposta visível**: envie `LED ALL 255 0 0` (anel vermelho) e `GOTO 2` (servo a 120°) — se o hardware reagir, a comunicação da placa para o XIAO está funcionando.
5. **Inferência do aplicativo**: `tail /userdata/local/apps/aoi-pcb-detect/logs/app.log` mostra linhas `frame#`; a transmissão ao vivo da interface web desenha caixas a ~4–5 fps.
6. **Ciclo completo**: inicie o controlador e observe uma rodada completa: 4 estações, ~10 s cada, **~44 s no total**, resultados em verde (estação 1) / vermelho piscando ×3 (estações 2–4) com os sinalizadores de demonstração fornecidos.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_8.jpg" alt="Inspection screen showing a green PASS verdict with the LED ring lit green" /></div>

7. **Lista de ausências**: após uma rodada, `cat /userdata/aoi-missing.json` mostra o resultado da última estação e as caixas de componentes ausentes; o log do controlador mostra movimentos do servo, contagens de quadros amostrados (~25 por janela de 5 s), deslocamentos de alinhamento e tempos por estação.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_13.jpg" alt="Conductor log terminal covering one full inspection round" /></div>

### Referência do protocolo de comandos do XIAO (115200 8N1, um comando por linha)

| Comando | Ação | Resposta |
|---------|--------|-------|
| `HELP` | listar comandos | texto de uso |
| `STATUS` | informar estado | `OK angle=<n> leds=<n> uart=<0\|1> fw=v0.3-c5` |
| `SERVO <0-180>` | mover servo para o ângulo | `OK SERVO <angle>` |
| `GOTO <0-3>` | mover para a estação (0=0°, 1=60°, 2=120°, 3=180°) | `OK GOTO <i> angle=<n>` |
| `SWEEP` | demonstração de varredura 0→60→120→180→90 | `OK SWEEP done angle=<n>` |
| `LED <idx\|ALL> <r> <g> <b>` | definir cor do LED (0-255) | `OK LED ...` |
| `RAINBOW [cycles]` | demonstração de arco-íris | `OK RAINBOW` |
| `OFF` | apagar todos os LEDs | `OK OFF` |
| `LEDCOUNT <n>` | alterar quantidade de LEDs (padrão 16) | `OK LEDCOUNT <n>` |

O mesmo protocolo é aceito **tanto** no console serial USB do XIAO quanto na conexão UART com a reCamera Pro.

## Solução de problemas

| Sintoma | Causa / Solução |
|---------|-------------|
| Servo treme ou oscila para os lados | Falta de **aterramento comum**. A fonte de alimentação do servo, o XIAO e a reCamera Pro devem compartilhar GND (conexão tripla: fonte(−) ↔ GND do XIAO ↔ pino 9 de J7). Corrija o aterramento antes de mexer no firmware. |
| Contagens de TX da placa aumentam, mas RX permanece em 0 | O XIAO provavelmente **não está alimentado** — J7 não tem pino de 3,3 V/5 V, portanto os fios de sinal não podem alimentá-lo. Forneça ao XIAO sua própria alimentação USB-C e pressione o botão de reinicialização; você deverá ver a mensagem de inicialização na captura serial da placa. |
| XIAO não detectado durante a gravação | Entre no modo de download: mantenha **BOOT** pressionado, pressione **RESET**, solte BOOT e execute `flash.sh` novamente. No Linux, verifique também as permissões do grupo dialout. |
| XIAO não funciona após gravação manual com esptool | Deslocamento do carregador de inicialização ou parâmetros de gravação incorretos — o ESP32-C5 exige **0x2000** com `dio/80m/8MB`, não a configuração do ESP32 clássico/S3. Grave novamente com o `flash.sh` fornecido. |
| Comandos digitados no XIAO geram `SyntaxError` | Você está digitando no REPL do MicroPython (`>>>`) — `main.py` foi interrompido. Pressione Ctrl-D para reiniciar por software e, em seguida, envie os comandos do protocolo. |
| Anel de LEDs acende apenas 12 dos 16 pixels | Incompatibilidade no valor padrão de `led_count` do firmware — envie `LEDCOUNT 16` (já é o padrão na v0.3-c5). |
| Anel âmbar (sem dados) | O aplicativo de detecção não está em execução ou não está registrando dados. Verifique `/userdata/local/apps/aoi-pcb-detect/logs/app.log` e o estado do aplicativo na interface web. |
| Instalação falha na verificação de assinatura | `appmgr` exige `APPMGR_REQUIRE_SIGNATURE=0` para pacotes não assinados; execute `install.py` novamente sem `--no-fix-sig` e observe que o appmgr não reinicia automaticamente — o instalador o reinicia para você. |
| Contagens oscilam em torno do limite da regra | O controlador M8b precisa de ≥3 quadros por estação; com a janela de 5 s, alguma oscilação é esperada (consulte a observação sobre a concessão acima). Melhore a iluminação, mantenha a PCB plana no encaixe ou aumente `SAMPLE_S`/`SETTLE_S`. |
| Cada estação leva ~35 s apesar de uma janela de amostragem de 5 s | O servidor WS do kit não responde à negociação de encerramento do WebSocket — um encerramento controlado fica bloqueado durante todo o tempo limite de 30 s. Mantenha `close_timeout=0.5` + `ws.transport.abort()` do controlador após a amostragem. |
| Placa de referência intacta é reportada como reprovada no modo real (não predefinido) | A sensibilidade da detecção varia com a luz ambiente — componentes visíveis no momento da captura do modelo podem estar invisíveis agora (pontuações abaixo do limite). Capture novamente o modelo sob a iluminação da demonstração ou melhore/padronize a iluminação. |
| Inicialização automática informa "já em execução", mas nada acontece após reiniciar | **Armadilha da reutilização de PID**: o PID de um arquivo PID obsoleto pode ser assumido por outro processo após a reinicialização, fazendo uma simples verificação `kill -0` passar incorretamente. Verifique se `/proc/<pid>/cmdline` realmente contém o nome do seu script antes de confiar em um arquivo PID; exclua o arquivo PID obsoleto e reinicie. |
| Tela MIPI permanece preta após reiniciar enquanto todo o resto funciona | A mesma armadilha de reutilização de PID ocorre no inicializador da tela: painel, retroiluminação e DRM estão funcionando, mas o processo da interface nunca foi iniciado porque o arquivo PID obsoleto "comprovou" que ele estava em execução. Adicione a verificação de cmdline ao inicializador, remova o arquivo PID obsoleto e reinicie o serviço da interface. |
## Perguntas e respostas

**P: O servo treme ou fica oscilando para a esquerda e para a direita. O firmware está com defeito?**

R: Quase nunca. Esse é um sintoma de **ausência de aterramento comum**. A fonte de alimentação do servo, o XIAO e a reCamera Pro devem compartilhar o GND (PSU(−) ↔ XIAO GND ↔ pino 9 do J7). Corrija a fiação antes de alterar qualquer software.

**P: A placa envia comandos, mas o XIAO nunca responde (rx = 0). O que verificar primeiro?**

R: Verifique se o XIAO está **alimentado**. O J7 não fornece pinos de 3,3 V/5 V — os fios de sinal não podem alimentar a placa. Conecte o XIAO a uma fonte USB-C própria, pressione o botão de reinicialização e procure a mensagem de inicialização `AOI-TEST-FW v0.3 … READY`.

**P: Gravei o firmware manualmente com o esptool e o XIAO parece não funcionar. Eu o inutilizei?**

R: Provavelmente você gravou no deslocamento errado ou com parâmetros de memória flash incorretos. O deslocamento do bootloader do ESP32-C5 é **`0x2000`** (não `0x0`/`0x1000` como no ESP32 clássico), com `--flash_mode dio --flash_freq 80m --flash_size 8MB` — instruções copiadas de tutoriais do ESP32-S3 não se aplicam. Grave novamente usando o `flash.sh` fornecido, que utiliza a combinação correta.

**P: O anel de LEDs mostra a cor âmbar em vez de APROVADO/REPROVADO.**

R: Âmbar significa que o controlador **não recebeu dados de detecção**. Abra o App Center na interface Web da placa e confirme se `aoi-pcb-detect` está em execução; em seguida, procure linhas com `frame#` em `/userdata/local/apps/aoi-pcb-detect/logs/app.log`.

**P: A demonstração sempre APROVA a estação 1 e sempre REPROVA as estações 2–4, mesmo quando coloco uma placa boa na estação 2. A correspondência está com defeito?**

R: Não — esse é o **modo de exibição programado**: `ST1_FORCE_PASS` / `ST234_FORCE_FAIL` (próximos ao início de `aoi_conductor.py`) fixam os resultados exibidos pelos LEDs, enquanto as anotações de componentes ausentes são sempre calculadas em tempo real. Para executar uma avaliação real baseada em modelo de referência, defina ambas as opções como `False` e reinicie o controlador. Consulte [Controlador e temporização](#controlador-e-temporização-m8b).

**P: Posso usar meu próprio modelo treinado em vez do detector de 34 classes incluído?**

R: Sim. O diretório `model-conversion/` no repositório contém os scripts de exportação e conversão e um relatório completo (rknn-toolkit2, `target_platform="rv1126b"`, FP16). Treine novamente com seu próprio conjunto de dados, converta e empacote novamente o aplicativo.

**P: É seguro deixar `APPMGR_REQUIRE_SIGNATURE=0` ativado?**

R: Não — isso desativa a verificação de assinatura dos aplicativos e destina-se **somente a dispositivos de desenvolvimento ou demonstração**. Para reverter, remova a linha `export APPMGR_REQUIRE_SIGNATURE=0` de `/etc/profile.d/RkEnv.sh` (um backup `.bak` é criado automaticamente) e reinicie.

**P: Reduzi a janela de amostragem, mas cada estação ainda leva cerca de 35 segundos. Por quê?**

R: Essa é a **armadilha da negociação de encerramento do WebSocket**. O servidor WS do kit não responde à negociação de encerramento da RFC 6455, então um encerramento normal de `websockets` aguarda todo o tempo limite de 30 s — uma janela de "5 s" na verdade leva cerca de 35 s. O controlador fornecido corrige isso conectando-se com `close_timeout=0.5` e chamando `ws.transport.abort()` logo após a amostragem (uma desconexão abrupta; o servidor a trata como uma queda normal, conforme verificado em várias reconexões). Se você modificar o código de amostragem, mantenha ambas as partes dessa correção ou o tempo por estação voltará a aumentar em 30 s sem aviso.

**P: A contagem de componentes ausentes muda entre as rodadas. A detecção está com defeito?**

R: Não necessariamente. No perfil rápido M8b, a janela de 5 s começa antes de a mesa giratória parar completamente, então a estimativa de deslocamento e o número de caixas delimitadoras de componentes ausentes relatadas oscilam (por exemplo, 13–15 contra 18–21 entre rodadas). Os resultados da demonstração são programados e não são afetados. Para obter contagens estáveis, aumente `SAMPLE_S` e `SETTLE_S`; para a demonstração em exibição, a oscilação é uma concessão aceitável.

**P: No modo real (não programado), minha placa de referência intacta é REPROVADA com alguns componentes "ausentes".**

R: Isso é uma variação na sensibilidade da detecção, não um erro no modelo de referência ou no limiar: sob iluminação ambiente diferente, as pontuações do detector para alguns componentes pouco detectáveis ficam abaixo do limiar de confiança (eles podem deixar de ser detectados mesmo com limiares muito baixos). O filtro de modo comum os absorve para as estações 2–4 depois que são registrados na estação 1. Soluções práticas: padronize ou melhore a iluminação, capture novamente o modelo de referência sob a mesma iluminação usada na demonstração e mantenha a PCB plana e centralizada em seu encaixe.

**P: A tela MIPI (ou outro serviço da placa) permanece preta após a reinicialização, mas o painel, a luz de fundo e o DRM passam em todos os testes.**

R: Uma clássica **armadilha de reutilização de PID** em sistemas busybox: um inicializador que verifica apenas um arquivo PID com `kill -0` pode ser enganado após a reinicialização, pois outro processo (no caso de referência, o daemon da câmera) pode herdar o PID obsoleto — o inicializador então acredita que a interface "já está em execução" e deixa de iniciá-la. Correção: verifique se `/proc/<pid>/cmdline` realmente contém o nome esperado do programa, exclua o arquivo PID obsoleto e reinicie. Nunca permita que scripts `stop` encerrem processos apenas com base no arquivo PID sem essa verificação — na versão de referência, esse erro já encerrou o processo errado e exigiu uma reinicialização completa para recuperação.

### Ainda precisa de ajuda? Exporte os logs e entre em contato com o suporte técnico

Se as seções de perguntas e respostas e solução de problemas acima não resolverem seu problema, reúna os logs da demonstração e envie-os ao suporte técnico da Seeed — essa é a maneira mais rápida de obter ajuda.

1. Em um PC que consiga acessar a placa por SSH, execute (copie e cole o bloco inteiro):

```bash
ssh root@<BOARD_IP> '
  mkdir -p /tmp/aoi-logs
  cp /userdata/local/apps/aoi-pcb-detect/logs/app.log \
     /userdata/aoi-conductor.log \
     /userdata/aoi-conductor-boot.log \
     /userdata/aoi_cal_server.log \
     /userdata/aoi-autostart.log \
     /userdata/aoi-cal.json /userdata/aoi-rules.json \
     /userdata/aoi-template.json /userdata/aoi-missing.json \
     /tmp/aoi-logs/ 2>/dev/null
  dmesg > /tmp/aoi-logs/dmesg.log
  cd /tmp && tar czf aoi-logs.tar.gz aoi-logs/'
scp root@<BOARD_IP>:/tmp/aoi-logs.tar.gz .
```

2. Envie o arquivo `aoi-logs.tar.gz` baixado por e-mail para **techsupport@seeed.io**, juntamente com:
   - uma descrição do problema (o que você fez, o que aconteceu e o que esperava);
   - sua lista de hardware (versão do firmware da reCamera Pro — exibida na página System da interface Web —, modelo do XIAO e tipo de servo/anel de LEDs);
   - a etapa deste tutorial em que o problema ocorre.

O arquivo compactado contém o log do aplicativo de detecção, o log do controlador, o log do servidor de calibração, o log de inicialização automática, as mensagens do kernel (`dmesg`) e seus arquivos JSON de calibração/regras/modelo de referência/lista de componentes ausentes — tudo o que o suporte precisa para identificar o problema.

## Recursos

- Código-fonte completo, scripts e documentação: **[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**
- Tabela de fiação e fotos: [`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md) · Lista de materiais: [`docs/bom.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/bom.md) · STL do disco da mesa giratória e notas de impressão: [`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware)
- Guia de scripts da placa: [`board-scripts/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/README.md) · Guia de firmware: [`xiao-firmware/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/xiao-firmware/README.md)
- Páginas relacionadas da wiki: [Enviar resultados de detecção por HTTP ou UART](/pt-br/recamera_pro_http_uart/) · [Carregar e configurar um modelo RKNN](/pt-br/recamera_pro_rknn_upload/) · [Terminal, SSH e UART de depuração](/pt-br/recamera_pro_terminal/)
- Fonte do modelo: [lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) v.5 · Inspiração para o fluxo de processamento: [MukeshSankhla/Edge-Ai-Vision-Inspection](https://github.com/MukeshSankhla/Edge-Ai-Vision-Inspection)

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
