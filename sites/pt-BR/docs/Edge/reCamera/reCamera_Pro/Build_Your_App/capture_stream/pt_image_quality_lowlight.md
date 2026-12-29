---
description: Configure a codificação do fluxo principal e do fluxo secundário, ajuste o brilho, a exposição e a alternância entre dia e noite para obter uma imagem utilizável em condições de pouca luz na reCamera Pro.
title: Qualidade de imagem e pouca luz
keywords:
  - reCamera
  - reCamera Pro
  - qualidade de imagem
  - pouca luz
  - exposição
  - dia e noite
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_image_quality
sku: 10003420
sidebar_position: 2
sidebar_label: 'Ajustar a qualidade de imagem e testar a captura em pouca luz'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_image_quality/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Qualidade de imagem e pouca luz

Use a interface web para ajustar como a reCamera Pro codifica o vídeo e como a imagem aparece, incluindo o comportamento em pouca luz e a alternância entre dia e noite. Todas as configurações estão na página de visualização ao vivo: a janela de pré-visualização fica à esquerda e a área de configuração, à direita.

## Basic Settings: codificação de vídeo

Em **Basic Settings**, configure separadamente os parâmetros de codificação do fluxo principal e do fluxo secundário.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_5SsPulbjjc.jpg" />

| Parâmetro | Descrição |
|---|---|
| Resolution | Resolução de saída de vídeo, por exemplo, 1920×1080 (1080P) |
| Encoding Format | Codec de vídeo, por exemplo, H.264 |
| Frame Rate (FPS) | Taxa de quadros do vídeo, por exemplo, 30 FPS |
| GOP | Intervalo entre quadros-chave — a frequência com que são gerados |
| Bitrate Control Mode | Método de controle da taxa de bits, por exemplo, VBR (taxa de bits variável) |
| Max Bitrate | Taxa de bits máxima do fluxo de vídeo, em Kbps |
| Bitrate Quality | Nível de qualidade da codificação |

Escolha qual fluxo configurar de acordo com seu cenário:

- **Fluxo principal** — pré-visualização em alta definição, armazenamento de vídeo e análise por IA.
- **Fluxo secundário** — pré-visualização com baixa largura de banda, visualização remota ou acesso multicanal.

Após fazer alterações, clique em **Save Video Settings** para aplicá-las. Clique em **Reset** para restaurar ou inserir novamente os parâmetros.

A página também oferece os controles **Audio Settings** e **Audio Storage Settings**, para que você possa ativar ou desativar a captura e o armazenamento de áudio conforme necessário.

## Display Settings: orientação e dia/noite

Em **Display Settings**, ajuste como a câmera renderiza a imagem.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_B1NHc7CXGa.jpg" />

| Parâmetro | Descrição |
|---|---|
| Flip | Espelha ou inverte a imagem para corresponder à orientação de instalação |
| Rotate | Ângulo de rotação, por exemplo, 0° |
| Video Standard | Padrão de vídeo, por exemplo, PAL (50HZ) |

A alternância entre dia e noite é configurada na mesma página:

| Parâmetro | Descrição |
|---|---|
| Switch Mode | Como ocorre a alternância entre os modos diurno e noturno, por exemplo, automaticamente |
| Switch Threshold Sensitivity | Sensibilidade ao nível de luz que aciona a alternância |
| Switch Hysteresis Time | Tempo de espera antes de alternar novamente, para evitar mudanças frequentes |

## Ajuste de imagem para pouca luz

Na área de ajuste básico de imagem, você pode selecionar um perfil e ajustar:

- Brightness
- Contrast
- Saturation
- Sharpness
- Hue
- Exposure Mode
- Gain Mode

Dicas práticas para pouca luz:

1. Configure **Exposure Mode** para que a câmera possa aumentar o tempo de exposição em cenas pouco iluminadas; observe o desfoque de movimento em objetos em movimento.
2. Aumente **Gain** apenas o necessário — um ganho alto adiciona ruído, o que também prejudica a precisão da detecção por IA.
3. Use a alternância **automática** entre dia e noite com um limite moderado e tempo de histerese suficiente para instalações que funcionam 24 horas por dia, 7 dias por semana.
4. Verifique novamente a imagem com a iluminação real do seu ambiente (interno, externo, contraluz, noturno), em vez de avaliá-la na cena de teste padrão.

{/* TODO(verify): add a 0.3 lux sample frame (no fill light) captured on production firmware, and confirm recommended exposure/gain values and minimum firmware version for low-light scenes */}

Após fazer alterações, clique em **Save Display Settings** / **Save Configuration** para aplicá-las.

## Páginas relacionadas

- [Pré-visualização, captura e gravação manual](/pt-br/recamera_pro_live_preview/)
- [Configurar a detecção: classes, limites e taxa](/pt-br/recamera_pro_ai_inference/)
- [Assistir ao fluxo em um reprodutor externo (RTSP)](/pt-br/recamera_pro_rtsp/)

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
