---
description: Sobreponha o nome do canal, a data/hora e o número de série ao vídeo (OSD) e oculte áreas sensíveis com máscaras de privacidade na reCamera Pro.
title: Sobreposições OSD e máscaras de privacidade
keywords:
  - reCamera
  - reCamera Pro
  - OSD
  - máscara de privacidade
  - mascaramento de imagem
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_osd_masks
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_osd_masks/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Sobreposições OSD e máscaras de privacidade

Ambos os recursos são configurados na página de visualização ao vivo da interface web: **OSD Settings** adiciona sobreposições de texto ao vídeo, e **Image Masking** oculta áreas sensíveis.

## Configurações de OSD

O **OSD (exibição na tela)** sobrepõe informações como o nome do canal, a data e a hora e o número de série do dispositivo à transmissão de vídeo — útil para vigilância, revisão de gravações e identificação de dispositivos.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_bdTuIGi3cp.jpg" />

| Item de configuração | Descrição |
|---|---|
| Font Size | Tamanho do texto do OSD |
| Font Color | Cor do texto do OSD |
| Color Mode | Modo de cor do OSD, com opção de cor personalizada |
| Channel Name Overlay | Exibe o nome do canal na tela |
| Channel Name | Nome personalizado do canal, por exemplo, Câmera 01 |
| Channel Name Coordinates | Local onde o nome do canal aparece na tela |
| Date and Time Overlay | Exibe a data e a hora na tela |
| Date Format | Formato de exibição da data |
| Time Format | Formato de exibição da hora, por exemplo, 24 horas |
| Show Weekday | Define se o dia da semana será exibido |
| Date and Time Coordinates | Local onde a data/hora aparece na tela |
| Serial Number Overlay | Define se o número de série do dispositivo será exibido |

As posições do OSD usam coordenadas relativas, para que você possa posicionar o texto em qualquer lugar permitido pelo layout — ou simplesmente **arrastar o texto** até a posição desejada na pré-visualização.

Após a configuração, clique em **Save Settings** para aplicar os parâmetros do OSD.

## Mascaramento de imagem (máscaras de privacidade)

**Image Masking** configura áreas de máscara de privacidade que ocultam partes sensíveis da cena, para que informações privadas nunca apareçam em visualizações ao vivo, gravações ou transmissões.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_wj02u6saTl.jpg" />

Você pode adicionar máscaras manualmente ou deixar que a interface web as desenhe automaticamente. Depois de adicioná-las, salve as configurações — o efeito aparece imediatamente na pré-visualização.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_NtmxY1TDqE.png" />

Cenários típicos:

- Mascaramento de informações sensíveis em áreas de escritório
- Mascaramento de áreas privadas, como residências, números de portas e telas
- Atendimento aos requisitos de privacidade de vídeo em espaços públicos ou compartilhados

## Verifique o resultado

Após salvar, verifique os dois destinos possíveis da imagem:

1. **Visualização ao vivo** — confirme se o texto do OSD está legível e se as máscaras cobrem completamente as áreas desejadas na resolução atual.
2. **Gravações e transmissões** — tire uma foto, faça uma gravação curta e, se estiver habilitada, assista à transmissão RTSP para confirmar que as sobreposições/máscaras estão incorporadas à saída, e não apenas exibidas no navegador.

{/* TODO(verify): confirm whether privacy masks and OSD apply identically to snapshots, event recordings, and RTSP output on production firmware, and whether masks affect AI detection in masked areas */}

## Páginas relacionadas

- [Visualização, captura e gravação manual](/pt-br/recamera_pro_live_preview/)
- [Qualidade de imagem e pouca luz](/pt-br/recamera_pro_image_quality/)
- [Configurar detecção: classes, limites e taxa](/pt-br/recamera_pro_ai_inference/)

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
