---
description: Implante um modelo de som treinado e configure acionadores de eventos sonoros na reCamera Pro para capturar fotos ou gravações automaticamente.
title: Acionar captura por som
keywords:
  - reCamera
  - reCamera Pro
  - acionamento por som
  - laboratório acústico
  - gravação
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_sound_trigger
sku: 10003420
sidebar_position: 2
sidebar_label: 'Acionar uma captura ou gravação com som'
last_update:
  date: 12/28/2026
  author: sizhaozhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_sound_trigger/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Acionar captura por som

Após treinar um modelo de som (consulte [Treinar um modelo de som](/pt-br/recamera_pro_acoustic_lab_usage/)), implante-o e configure acionadores de eventos sonoros para capturar fotos ou gravações automaticamente quando sons específicos forem detectados.

## Implantar o modelo

1. No Acoustic Lab, encontre a opção **Deploy** na parte inferior da interface.
2. Na lista **MODELS**, selecione o modelo treinado e implante-o.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Model_Deploy.png" /></div>

## Configurar o acionador de eventos sonoros

1. Retorne à interface principal da interface web → **Record Settings** → **Recording Configuration**.
2. Encontre a opção **Sound Event Trigger** e clique em **Configure**.
3. Selecione as categorias de som que devem acionar a gravação.
4. Clique em **Confirm** para aplicar.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Choice_Trigger.png" /></div>

### Itens de configuração

| Item de configuração | Descrição |
|---|---|
| Filtro de categorias de som | Categorias de som que acionam a gravação |
| Janela de atividade contínua | Duração necessária da atividade contínua (ms) |
| Faixa de confiança | Limite de confiança para reconhecimento de som |

{/* TODO(verify): confirm default confidence threshold and whether continuous activity window is required or optional */}

## Casos de uso típicos

- Detecção de sons anormais (vidro quebrando, alarme, falha em máquinas)
- Acionamento por comando de voz (por exemplo, "ajuda", "pare")
- Reconhecimento de sons do estado de equipamentos
- Monitoramento ambiental

## Páginas relacionadas

- [Treinar um modelo de som](/pt-br/recamera_pro_acoustic_lab_usage/)
- [Configurar gravação de eventos](/pt-br/recamera_pro_record_settings/)
- [Encontrar gravações e armazenamento](/pt-br/recamera_pro_storage/)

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
