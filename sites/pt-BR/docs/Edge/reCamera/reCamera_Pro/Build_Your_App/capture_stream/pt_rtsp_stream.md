---
description: Ative a saída RTSP na reCamera Pro e assista à transmissão de vídeo em reprodutores externos, como o VLC, ou integre-a a NVRs e sistemas de gerenciamento de vídeo.
title: Assista à transmissão em um reprodutor externo (RTSP)
keywords:
  - reCamera
  - reCamera Pro
  - RTSP
  - transmissão
  - VLC
  - NVR
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_rtsp
sku: 10003420
sidebar_position: 4
sidebar_label: 'Visualize a transmissão RTSP em um reprodutor externo'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_rtsp/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Assista à transmissão em um reprodutor externo (RTSP)

A página **Streaming Settings** da interface web configura como a reCamera Pro transmite seus fluxos de vídeo, permitindo que você assista à transmissão em um reprodutor de terceiros (VLC, ffplay etc.) ou integre a câmera a NVRs, sistemas de gerenciamento de vídeo ou seus próprios aplicativos.

## 1. Ative a transmissão no dispositivo

1. Faça login na interface web e abra a página de visualização ao vivo.
2. Acesse **Streaming Settings** à direita.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZrIYeGVxqa.png" />

3. Configure os seguintes itens:

| Parâmetro | Descrição |
|---|---|
| Stream Setting Switch | Ativa ou desativa a transmissão do fluxo atual |
| Main Stream / Sub-Stream | Seleciona o fluxo a ser configurado |
| Streaming Protocol | Protocolo de transmissão, por exemplo, RTSP |
| Authentication Type | Autenticação necessária para acessar a transmissão, por exemplo, sem autenticação |

4. Clique em **Apply Settings** para salvar.

O fluxo principal e o fluxo secundário são configurados separadamente. Assim, você pode, por exemplo, enviar o fluxo principal em alta definição para um gravador e o fluxo secundário com baixa taxa de bits para visualizadores remotos.

## 2. Obtenha o endereço da transmissão

{/* TODO(verify): document exactly where the RTSP URL (including port and stream path) is shown in the Web UI, and the default port/path for main stream and sub-stream */}

O endereço da transmissão é baseado no IP do dispositivo — `rtsp://<reCamera_IP>:<port>/<stream path>`. Após aplicar sua configuração, consulte a página Streaming Settings para obter o endereço exato de cada fluxo.

## 3. Reproduza em um reprodutor externo

**VLC**: Media → Open Network Stream → cole o endereço RTSP → Play.

**ffplay** (do FFmpeg):

```bash
ffplay rtsp://<reCamera_IP>:<port>/<stream path>
```

Se você ativou um tipo de autenticação diferente de "sem autenticação", forneça as credenciais solicitadas pelo reprodutor.
{/* TODO(verify): confirm how credentials are passed in the RTSP URL / player dialog for each supported authentication type */}

**NVR / VMS**: adicione a câmera como um dispositivo RTSP usando o mesmo endereço; selecione o fluxo secundário se o NVR gerenciar muitos canais.

## Solução de problemas

- **Sem imagem no reprodutor** — confirme se o Stream Setting Switch está ativado para o fluxo que você está reproduzindo e se o reprodutor está na mesma rede que o dispositivo.
- **Reprodução com interrupções via Wi-Fi** — mude para o fluxo secundário ou reduza a taxa de bits do fluxo principal em [Configurações básicas](/pt-br/recamera_pro_image_quality/).
- **A transmissão funciona na pré-visualização do navegador, mas não externamente** — verifique o Authentication Type e os controles de acesso à rede (consulte [Rede, horário e controle de acesso](/pt-br/recamera_pro_device_info/)).

## Páginas relacionadas

- [Qualidade de imagem e pouca luz](/pt-br/recamera_pro_image_quality/) (parâmetros de codificação por fluxo)
- [Configure a gravação de eventos](/pt-br/recamera_pro_record_settings/)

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
