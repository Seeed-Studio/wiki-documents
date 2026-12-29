---
description: Envie resultados de detecção por IA da reCamera Pro para um broker MQTT para integração com painéis, plataformas de automação ou aplicativos personalizados.
title: Enviar resultados de detecção via MQTT
keywords:
  - reCamera
  - reCamera Pro
  - MQTT
  - inferência de IA
  - saída de detecção
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_mqtt
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_mqtt/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Enviar resultados de detecção via MQTT

A reCamera Pro pode enviar resultados de inferência de IA para sistemas externos via MQTT. Isso é útil para integração com painéis (por exemplo, Home Assistant, Node-RED), plataformas de automação ou aplicativos personalizados que assinam eventos de detecção.

## Configurar a saída MQTT

1. Na interface web, acesse **AI Inference** → **Inference Output Configuration**.
2. Selecione o modelo de saída, o tipo de tarefa e **MQTT** como método de saída.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_WaXFL9Pz9G.png" />

{/* TODO(verify): document MQTT broker configuration fields (broker address, port, topic, username/password, TLS), and confirm whether the Web UI exposes these or if they require SSH/API configuration */}

## Formato de saída

O conteúdo da mensagem MQTT normalmente inclui:

| Campo | Descrição |
|---|---|
| timestamp | Data e hora do resultado da inferência |
| task_type | Tipo de tarefa atual |
| class_id | ID da classe detectada |
| class_name | Nome da classe detectada |
| score | Confiança da detecção |
| bbox | Coordenadas da caixa delimitadora |
| detection_count | Número de objetos detectados no quadro atual |

{/* TODO(verify): confirm exact MQTT payload JSON schema and topic naming convention on production firmware */}

## Páginas relacionadas

- [Configurar a detecção](/pt-br/recamera_pro_ai_inference/)
- [Enviar resultados de detecção via HTTP/UART](/pt-br/recamera_pro_http_uart/)
- [Alerta de foto acionado por som no Home Assistant](/pt-br/recamera_pro_ha_sound_alert/)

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
