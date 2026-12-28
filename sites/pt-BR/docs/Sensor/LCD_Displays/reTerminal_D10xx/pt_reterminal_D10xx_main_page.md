---
description: "Visão geral dos terminais HMI multimídia da série reTerminal D, liderada pelo reTerminal D1001 (ESP32-P4 + ESP32-C6, tela sensível ao toque MIPI-DSI de 8 polegadas e 800x1280, câmera e áudio com dois microfones)."
title: Série reTerminal D
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.webp
slug: /reterminal_d10xx_main_page
sidebar_position: 1
last_update:
  date: 03/06/2026
  author: Jackson.Li
createdAt: '2026-03-06'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/pt-br/reterminal_d10xx_main_page/
---

# Visão geral da série reTerminal D

## Introdução

A série reTerminal D representa a mais recente família de terminais inteligentes da Seeed Studio. Com base no sucesso da série E, a série D oferece desempenho aprimorado e novas tecnologias de exibição para aplicações profissionais e industriais. Equipados com o chip ESP32-P4 de alto desempenho, esses dispositivos foram projetados para cenários de AIoT que exigem gráficos avançados, processamento de vídeo e interação multidimensional.

## reTerminal D1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_d1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>Wiki do reTerminal D1001</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>Adquira agora</font></span></strong>
  </a>
</div><br />

O reTerminal D1001 possui uma tela capacitiva sensível ao toque de 8 polegadas e alta resolução, controlada pelo processador RISC-V de dois núcleos ESP32-P4. Ele integra uma câmera de 2 MP, dois microfones e conectividade Wi-Fi 6, tornando-o um terminal potente e eficiente em termos de energia para controle de casas inteligentes, HMI industrial e aplicações de IA na borda.

:::note Revisão de hardware V2.0
As novas remessas do reTerminal D1001 usam a **revisão de hardware V2.0**, que atualiza o processador principal para o **ESP32-P4NRW32X (revisão do chip v3.2)** e adiciona um **medidor de carga da bateria BQ27220** com um resistor shunt de 10 mΩ e um NTC da bateria. A plataforma sem fio ESP32-C6, a tela sensível ao toque de 8 polegadas, a câmera e a arquitetura de áudio permanecem inalteradas. Os firmwares V1.0 e V2.0 **não são intercambiáveis** — consulte [Identifique sua revisão de hardware](https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_d1001/#identifique-sua-revisão-de-hardware-v10-vs-v20) e [Revisão de hardware V2.0](https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_d1001/#revisão-de-hardware-v20) no guia de primeiros passos.
:::

### Principais recursos

- **Processamento potente**: processador RISC-V de dois núcleos ESP32-P4 (400 MHz); ESP32-P4NRW32X (V2.0, revisão do chip v3.2) / ESP32-P4NRW32 (V1.0), ambos com 32 MB de PSRAM.
- **Tela sensível ao toque de 8 polegadas**: resolução de 800×1280 com interface MIPI-DSI e suporte às orientações retrato e paisagem.
- **Visão e áudio integrados**: câmera MIPI-CSI de 2 MP, dois microfones e alto-falante integrado.
- **Conectividade sem fio**: Wi-Fi 6 (2,4 GHz) e Bluetooth 5 (LE) integrados por meio do ESP32-C6.
- **Design industrial**: gabinete robusto com interfaces de expansão flexíveis (GPIO, I2C, UART).
- **Revisão de hardware V2.0**: ESP32-P4NRW32X (revisão do chip v3.2) com medidor de carga da bateria BQ27220; requer uma compilação separada do firmware V2.0.

## Aplicações

A série reTerminal D oferece suporte a várias plataformas e frameworks de desenvolvimento, proporcionando um ambiente versátil para seus projetos.

- [Primeiros passos com o reTerminal D1001](https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_d1001)

  Um guia completo para configurar o ambiente de desenvolvimento ESP-IDF e executar o firmware de demonstração de fábrica.

## Recursos

- [Esquema e PCB da placa principal do reTerminal D1001 V1.0](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH_&_PCB_251128.zip)
- [Folha de dados do ESP32-P4](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ESP32P4-Datasheet-V0.4.pdf)
- [Folha de dados do módulo de câmera (SC2356)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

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
