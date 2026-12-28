---
description: Uma visão geral completa do portfólio de displays ePaper da Seeed Studio, desde os terminais integrados da série reTerminal E até placas controladoras, kits DIY e os frameworks de aplicação que os alimentam.
title: Displays ePaper da Seeed
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png
slug: /seeed_epaper_displays
sidebar_position: 1
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-04-28'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/pt-br/seeed_epaper_displays/
---

# Displays ePaper da Seeed — Visão geral do portfólio de produtos

## Introdução

O ePaper (papel eletrônico) só consome energia quando seu conteúdo muda, o que o torna a tecnologia de exibição ideal para **painéis de informação sempre ativos** — sinalização digital, painéis de casas inteligentes, etiquetas eletrônicas de prateleira, quadros de salas de reunião, porta-retratos e muito mais.

A Seeed Studio oferece um portfólio completo de ePaper organizado em três linhas de produtos:

1. **Série reTerminal E** — terminais ePaper totalmente integrados e prontos para uso (basta ligá-los).
2. **Placas controladoras / de expansão** — combine um MCU com telas ePaper universais ou de grande formato para criar seu próprio produto.
3. **Kits DIY e painéis avulsos** — projetados para a comunidade maker e otimizados para plataformas específicas, como TRMNL ou XIAO.

As três linhas compartilham o **mesmo ecossistema de software**: SenseCraft Seeedash (sem código), Home Assistant / ESPHome, TRMNL, Arduino / ESP-IDF / PlatformIO, Zephyr, além de ferramentas visuais de interface como SquareLine Vision, EEZ Studio e Lopaka. Escolha uma família de hardware e o restante do conjunto de ferramentas permanece o mesmo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

## Escolha pelo formato

Se você não sabe por onde começar, use esta matriz de decisão:

<div class="table-center">
  <table align="center">
    <tr>
      <th>Quero…</th>
      <th>Linha de produtos recomendada</th>
      <th>Por quê</th>
    </tr>
    <tr>
      <td>Ligar um painel ePaper pronto para uso, sem solda nem fiação adicional</td>
      <td><a href="https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_main_page" target="_blank" rel="noopener noreferrer"><strong>Série reTerminal E →</strong></a></td>
      <td>Bateria, gabinete, sensor de temperatura e umidade, buzzer, botões e Wi-Fi integrados. Fornecido com firmware SenseCraft Seeedash.</td>
    </tr>
    <tr>
      <td>Combinar uma tela ePaper existente (24 pinos, 50 pinos, 13,3", 10,3" etc.) com um MCU e uma bateria</td>
      <td><a href="https://wiki.seeedstudio.com/pt-br/xiao_epaper_display_board_overview" target="_blank" rel="noopener noreferrer"><strong>Série de placas controladoras / de expansão →</strong></a></td>
      <td>As placas controladoras (EE0x para ESP32-S3, EN0x para nRF52840) oferecem conector JST para bateria, CI de carregamento, botão de reinicialização e botões de usuário.</td>
    </tr>
    <tr>
      <td>Criar um painel compatível com TRMNL usando um kit DIY acessível para makers</td>
      <td><a href="https://wiki.seeedstudio.com/pt-br/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer"><strong>Kit DIY TRMNL 7,5" (OG) →</strong></a></td>
      <td>Pré-configurado para a plataforma TRMNL; também oferece suporte a ESPHome e Arduino.</td>
    </tr>
    <tr>
      <td>Conectar um painel ePaper de 7,5" diretamente a um módulo Seeed Studio XIAO</td>
      <td><a href="https://wiki.seeedstudio.com/pt-br/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer"><strong>Painel ePaper XIAO de 7,5" →</strong></a></td>
      <td>Painel avulso + placa adaptadora compatível com qualquer placa XIAO; ocupa pouco espaço.</td>
    </tr>
  </table>
</div>

## Série reTerminal E — Terminais ePaper integrados

Quatro terminais com ESP32-S3, que compartilham a mesma família de gabinetes, pilha de software e projeto de bateria. As diferenças estão no tamanho da tela, na exibição colorida ou monocromática, no toque e na duração da bateria.

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
      <th>reTerminal E1003</th>
      <th>reTerminal E1004</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/24.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/25.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/2-reTerminal-E1003-Epaper-Display.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/2-reterminal-e1004-epaper-display.jpg" style={{width:240, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center"><strong>7,5" monocromático</strong><br/>Escala de cinza de 4 níveis<br/>Bateria de ~3 meses</td>
      <td align="center"><strong>7,3" colorido</strong><br/>E Ink Spectra 6<br/>Bateria de ~3 meses</td>
      <td align="center"><strong>10,3" monocromático</strong><br/>Escala de cinza de 16 níveis + toque<br/>Bateria de ~6 meses</td>
      <td align="center"><strong>13,3" colorido</strong><br/>E Ink Spectra 6<br/>Bateria de ~6 meses</td>
    </tr>
    <tr>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_e1001" target="_blank" rel="noopener noreferrer"><strong>Wiki do E1001 →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_e1002" target="_blank" rel="noopener noreferrer"><strong>Wiki do E1002 →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_e1003" target="_blank" rel="noopener noreferrer"><strong>Wiki do E1003 →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_e1004" target="_blank" rel="noopener noreferrer"><strong>Wiki do E1004 →</strong></a></td>
    </tr>
  </table>
</div>

:::tip
Para uma comparação lado a lado das especificações (resolução, tempo de atualização, suporte à atualização parcial, certificações, preço sugerido etc.) e uma matriz detalhada de suporte a software, acesse a página dedicada **[Visão geral da série reTerminal E](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_main_page)**.
:::

## Série de placas controladoras / de expansão — Use sua própria tela

Se você já tem (ou deseja adquirir separadamente) um painel ePaper de 24 pinos, 50 pinos, 10,3" ou 13,3", a família de placas controladoras fornece os componentes eletrônicos de suporte — gerenciamento de bateria, botões, CI de carregamento e MCU.

### Placas controladoras ESP32-S3 (Wi-Fi / BLE, SenseCraft Seeedash)

<div class="table-center">
  <table align="center">
    <tr>
      <th>Placa</th>
      <th>Telas compatíveis</th>
      <th>Destaques</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EE02</strong></td>
      <td align="center">Spectra 6 de 13,3"</td>
      <td>Controladora dedicada para telas coloridas de grande formato; Wi-Fi + BLE; ideal para sinalização digital.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/getting_started_with_ee02" target="_blank" rel="noopener noreferrer">EE02 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE03</strong></td>
      <td align="center">Monocromática de 10,3" (atualização em alta velocidade)</td>
      <td>Temporização T-CON integrada; SHT40 integrado para compensação da forma de onda; XIAO ESP32-S3 Plus.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/getting_started_with_ee03" target="_blank" rel="noopener noreferrer">EE03 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE04</strong></td>
      <td align="center">Universal de 24 pinos / 50 pinos</td>
      <td>Configuração de pinos selecionável por jumper; funciona com a maioria das pequenas telas ePaper disponíveis no mercado.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/epaper_ee04" target="_blank" rel="noopener noreferrer">EE04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE05</strong></td>
      <td align="center">Universal de 24 pinos (mais recente)</td>
      <td>Layout atualizado da EE04; mesma base XIAO ESP32-S3, com suporte ao firmware mais recente.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/epaper_ee05" target="_blank" rel="noopener noreferrer">EE05 →</a></td>
    </tr>
  </table>
</div>

### Placas controladoras nRF52840 (BLE / NFC, consumo ultrabaixo)

<div class="table-center">
  <table align="center">
    <tr>
      <th>Placa</th>
      <th>Telas compatíveis</th>
      <th>Destaques</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EN04</strong></td>
      <td align="center">Universal de 24 pinos / 50 pinos</td>
      <td>Bluetooth LE + NFC; XIAO nRF52840 Plus; ideal para etiquetas eletrônicas de prateleira e etiquetas offline.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/epaper_EN04" target="_blank" rel="noopener noreferrer">EN04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EN05</strong></td>
      <td align="center">Universal de 24 pinos (mais recente)</td>
      <td>Layout atualizado da EN04; mesma base nRF52840 com suporte ao firmware mais recente.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/epaper_en05" target="_blank" rel="noopener noreferrer">EN05 →</a></td>
    </tr>
  </table>
</div>

### Placas projetadas para módulos XIAO

<div class="table-center">
  <table align="center">
    <tr>
      <th>Placa</th>
      <th>Descrição</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>Placa de expansão eInk XIAO v2</strong></td>
      <td>Placa de expansão pronta para uso com qualquer módulo XIAO; compatível com pequenas telas ePaper populares.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/xiao_eink_expansion_board_v2" target="_blank" rel="noopener noreferrer">v2 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>Placa adaptadora ePaper XIAO</strong></td>
      <td>A placa adaptadora original para XIAO + ePaper; bem documentada e com suporte ao OpenEpaperLink (OEPL).</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/XIAO-eInk-Expansion-Board" target="_blank" rel="noopener noreferrer">Placa adaptadora →</a></td>
    </tr>
  </table>
</div>

:::tip
Também está disponível uma **[visão geral consolidada das placas controladoras ePaper](https://wiki.seeedstudio.com/pt-br/xiao_epaper_display_board_overview)**, com listas de recursos de cada placa lado a lado.
:::

## Kits DIY e painéis avulsos

Para makers que preferem montar tudo por conta própria, há três opções flexíveis:

<div class="table-center">
  <table align="center">
    <tr>
      <th>Produto</th>
      <th>Conteúdo da caixa / descrição</th>
      <th>Ideal para</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td><strong>Kit DIY TRMNL 7,5" (OG)</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/head.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>ePaper monocromático de 7,5" + placa controladora ESP32 + suporte de acrílico. Pré-configurado para a plataforma em nuvem TRMNL; também executa ESPHome e Arduino.</td>
      <td>O caminho mais rápido para um painel no estilo TRMNL com o menor custo de componentes.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer">Kit TRMNL →</a></td>
    </tr>
    <tr>
      <td><strong>Kit DIY ePaper colorido de alta resolução de 7,09"</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>ePaper Spectra™ 6 de seis cores e 7,09" (1200×1600 a 282 PPI) + placa de exibição ePaper XIAO EE02 (ESP32-S3). Pré-montado com gabinete, bateria de 3000 mAh e antena; fornecido com o firmware SenseCraft Seeedash pré-gravado.</td>
      <td>Painéis coloridos de alta resolução e porta-retratos digitais prontos para uso, sem necessidade de programação.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit" target="_blank" rel="noopener noreferrer">Kit de 7,09" →</a></td>
    </tr>
    <tr>
      <td><strong>Painel ePaper XIAO de 7,5"</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/100.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>Painel ePaper de 7,5" avulso com conector FPC que se encaixa diretamente na área de montagem de um módulo XIAO.</td>
      <td>Projetos compactos e de baixo custo nos quais você já tem um XIAO e deseja adicionar uma tela.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/pt-br/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer">Painel XIAO →</a></td>
    </tr>
  </table>
</div>

## Visão geral do ecossistema de software

Todos os produtos ePaper da Seeed convergem para o mesmo ecossistema de software. Escolha o fluxo de trabalho adequado ao seu nível de experiência — você pode combinar as opções:

<div class="table-center">
  <table align="center">
    <tr>
      <th>Ferramenta / Plataforma</th>
      <th>Tipo</th>
      <th>O que faz</th>
      <th>Compatível com</th>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/sensecraft_hmi_overview" target="_blank" rel="noopener noreferrer"><strong>SenseCraft Seeedash</strong></a></td>
      <td align="center">Sem código (nuvem)</td>
      <td>Gerador de IA, galeria, tela de criação, RSS / conteúdo da web, implantação OTA. O firmware padrão da série reTerminal E.</td>
      <td>reTerminal E1001 / E1002 / E1003 / E1004 · EE02 · EE03 · EE04 · EE05</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/epaper_work_with_esphome" target="_blank" rel="noopener noreferrer"><strong>ESPHome / Home Assistant</strong></a></td>
      <td align="center">Baseado em YAML</td>
      <td>Integração nativa com o Home Assistant; crie painéis de forma declarativa em YAML.</td>
      <td>reTerminal E1001 / E1002 / E1004 · EE04 · Kit DIY TRMNL · Painel XIAO de 7,5"</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_trmnl" target="_blank" rel="noopener noreferrer"><strong>TRMNL</strong></a></td>
      <td align="center">Painel na nuvem</td>
      <td>Painéis baseados em plug-ins (calendário, notícias, previsão do tempo, finanças, dados personalizados).</td>
      <td>reTerminal E1001 · E1002 (modo monocromático) · Kit DIY TRMNL de 7,5" · Painel XIAO de 7,5"</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_arduino" target="_blank" rel="noopener noreferrer"><strong>Arduino / PlatformIO / ESP-IDF</strong></a></td>
      <td align="center">Código (C/C++)</td>
      <td>Controle programático completo: GPIO, sensores, rede, renderização personalizada.</td>
      <td>Todos os produtos ESP32-S3 (E1001–E1004, EE02–EE05, Kit TRMNL, Painel XIAO)</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/epaper_work_with_zephyr" target="_blank" rel="noopener noreferrer"><strong>Zephyr RTOS</strong></a></td>
      <td align="center">RTOS</td>
      <td>Fluxo de trabalho oficial do Zephyr para placas com west, árvore de dispositivos, serviços do kernel, drivers, gravação e depuração.</td>
      <td>reTerminal E1001 / E1002 / E1003</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_squareline_vision" target="_blank" rel="noopener noreferrer"><strong>SquareLine Vision</strong></a></td>
      <td align="center">Design visual de interface</td>
      <td>Crie interfaces LVGL no navegador arrastando e soltando elementos e exporte o código pronto para compilação.</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_eezstudio" target="_blank" rel="noopener noreferrer"><strong>EEZ Studio</strong></a></td>
      <td align="center">Design visual de interface</td>
      <td>Crie telas HMI visualmente e implante-as pela Arduino IDE.</td>
      <td>reTerminal E1001 / E1002 · EE04</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_lopaka" target="_blank" rel="noopener noreferrer"><strong>Lopaka</strong></a></td>
      <td align="center">Design visual de interface</td>
      <td>Ferramenta de desenho baseada na web que exporta código para layouts ePaper monocromáticos e coloridos.</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/pt-br/EN04_opendisplay" target="_blank" rel="noopener noreferrer"><strong>OpenEPaperLink / OpenDisplay</strong></a></td>
      <td align="center">Firmware de código aberto (BLE)</td>
      <td>Firmware ePaper de código aberto baseado em BLE. O OpenDisplay é compatível com o EN04 sem configuração adicional; o OEPL Config Builder é voltado à solução DIY com placa de expansão + XIAO nRF52840.</td>
      <td>EN04 · Placa de expansão ePaper XIAO</td>
    </tr>
  </table>
</div>

## Índice de tutoriais de aplicação

Cada tutorial abaixo apresenta uma plataforma do início ao fim:

### Frameworks para casa inteligente e painéis

- [Trabalhe com ESPHome](https://wiki.seeedstudio.com/pt-br/epaper_work_with_esphome) — referência principal: métodos de gravação, estrutura YAML genérica, integração com o Home Assistant. cookbooks por produto: [reTerminal E (Básico)](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_esphome), [reTerminal E (Avançado)](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_esphome_advanced), [EE04](https://wiki.seeedstudio.com/pt-br/EE04_with_esphome_advanced), [Painel XIAO de 7,5"](https://wiki.seeedstudio.com/pt-br/xiao_075inch_epaper_panel_esphome), [Kit DIY TRMNL](https://wiki.seeedstudio.com/pt-br/ogdiy_kit_works_with_esphome).
- [Trabalhe com TRMNL](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_trmnl) — implante painéis E-Ink pela plataforma em nuvem TRMNL. Um único artigo agora abrange o reTerminal E1001/E1002, o Kit DIY TRMNL e o Painel ePaper XIAO de 7,5" — escolha seu hardware nas abas.

### Ferramentas sem código / de design visual de interface

- [Trabalhe com SenseCraft Seeedash](https://wiki.seeedstudio.com/pt-br/EE04_with_hmi) — plataforma de interface visual sem código da Seeed; abrange a série reTerminal E e as placas controladoras EE0x.
- [Trabalhe com SquareLine Vision](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_squareline_vision)
- [Trabalhe com EEZ Studio](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_eezstudio) — fluxo de trabalho LVGL combinado para a série reTerminal E + EE04.
- [Trabalhe com Lopaka](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_lopaka)

### Desenvolvimento baseado em código

- [Trabalhe com Arduino](https://wiki.seeedstudio.com/pt-br/epaper_work_with_arduino) — referência principal: configuração da IDE, biblioteca `Seeed_GFX`, geração de `driver.h`. cookbooks por produto: série reTerminal E — [Tela ePaper](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_arduino) e [Periféricos integrados](https://wiki.seeedstudio.com/pt-br/reterminal_e10xx_with_arduino_peripherals), [Kit DIY TRMNL](https://wiki.seeedstudio.com/pt-br/ogdiy_kit_works_with_arduino), [Painel XIAO de 7,5"](https://wiki.seeedstudio.com/pt-br/xiao_075inch_epaper_panel_arduino).
- [Trabalhe com PlatformIO](https://wiki.seeedstudio.com/pt-br/epaper_work_with_platformio) — referência principal: configuração do VS Code, configuração de `platformio.ini`, configuração de `Seeed_GFX` e seleção do ambiente PlatformIO por produto. cookbook por produto: [EE04 / EE0x PlatformIO](https://wiki.seeedstudio.com/pt-br/ee04_with_platformio).
- [Trabalhe com Zephyr](https://wiki.seeedstudio.com/pt-br/epaper_work_with_zephyr) — página inicial do suporte ao Zephyr RTOS no reTerminal E1001, E1002 e E1003, com links para a documentação oficial das placas no Zephyr e seus alvos de compilação.

### ESL / OEPL de código aberto

- [Trabalhe com OpenEPaperLink / OpenDisplay](https://wiki.seeedstudio.com/pt-br/EN04_opendisplay) — um único artigo abrange o kit BLE EN04 e a solução DIY com placa de expansão ePaper + XIAO nRF52840.

## Recursos

- [Documentação do SenseCraft Seeedash](https://wiki.seeedstudio.com/pt-br/sensecraft_hmi_overview/)
- [Folha de dados do ESP32-S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [Visão geral da série XIAO](https://wiki.seeedstudio.com/pt-br/xiao_topic_page/)
- [Categoria ePaper na loja Seeed Studio](https://www.seeedstudio.com/catalogsearch/result/?q=epaper)

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
