---
description: Comece aqui — encontre o guia certo para o que você deseja fazer com a reCamera Pro.
title: reCamera Pro
keywords:
  - reCamera
  - reCamera Pro
  - IA na borda
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro
sku: 10003420
last_update:
  date: '2026-12-28'
  author: Seeed Studio
url: https://wiki.seeedstudio.com/pt-br/recamera_pro/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# Comece aqui

A reCamera Pro é uma câmera com IA baseada no SoC Rockchip RV1126B (Cortex-A53 de quatro núcleos a 1,2 GHz, NPU de 3 TOPS), com câmera 4K (SC850SL, 4K a 30 FPS), IMU de 6 eixos, entrada para microfone, alto-falante de 1 W, eMMC de 16 GB, slot para cartão SD e diversas interfaces de expansão (GPIO, UART, CAN, MIPI-DSI). Tudo no dispositivo — visualização ao vivo, detecção por IA, gravação de eventos e treinamento de modelos de som — pode ser operado pela interface web integrada, e uma integração mais profunda está disponível por meio da API HTTP e do SDK nativo.

Esta página ajuda você a encontrar a tarefa desejada: escolha abaixo o que quer fazer ou siga o roteiro padrão de primeiros passos se esta for sua primeira vez.

<!-- TODO(O1, per migration map): add real preview screenshot as the capability entry image (from Live Preview page assets); verify all statements in this intro against the shipping firmware before release. -->

## Roteiro padrão de primeiros passos

É sua primeira vez com a reCamera Pro? Siga estas três etapas em ordem:

1. [Início rápido: veja sua primeira detecção por IA](/pt-br/recamera_pro_getting_started/) — ligue o dispositivo, acesse a interface web e acompanhe uma detecção ao vivo.
2. [Primeira tarefa: detectar e gravar](/pt-br/recamera_pro_first_recording/) — transforme uma detecção em uma gravação de evento e reproduza-a.
3. [Acesse o dispositivo por Wi-Fi](/pt-br/recamera_pro_wifi_access/) — passe da conexão direta para sua rede local.

## O que você deseja fazer?

### 1. Primeiros passos

- [Veja sua primeira detecção por IA](/pt-br/recamera_pro_getting_started/)
- [Detecte e grave seu primeiro evento](/pt-br/recamera_pro_first_recording/)
- [Acesse o dispositivo por Wi-Fi](/pt-br/recamera_pro_wifi_access/)

### 2. Crie seu aplicativo

- [Visualize, capture fotos e grave manualmente](/pt-br/recamera_pro_live_preview/)
- [Ajuste a qualidade da imagem e o desempenho em baixa luminosidade](/pt-br/recamera_pro_image_quality/) — inclui a amostra em baixa luminosidade de 0,3 lux <!-- TODO(O1/B2): link the actual 0.3 lux sample once captured and verified on the image quality page; do not fabricate sample images. -->
- [Assista à transmissão em um reprodutor externo (RTSP)](/pt-br/recamera_pro_rtsp/)
- [Configure OSD e máscaras de privacidade](/pt-br/recamera_pro_osd_masks/)
- [Configure a detecção: classes, limites e programação](/pt-br/recamera_pro_ai_inference/)
- [Configure a gravação de eventos](/pt-br/recamera_pro_record_settings/) e [encontre suas gravações e gerencie o armazenamento](/pt-br/recamera_pro_storage/)
- [Treine seu próprio modelo de som](/pt-br/recamera_pro_acoustic_lab_usage/) e [acione a captura por som](/pt-br/recamera_pro_sound_trigger/)
- [Envie resultados de detecção: MQTT](/pt-br/recamera_pro_mqtt/) · [HTTP / UART](/pt-br/recamera_pro_http_uart/)
- [Acione a captura a partir de um dispositivo externo](/pt-br/recamera_pro_uart_usage/)
- [Alertas acionados por som no Home Assistant](/pt-br/recamera_pro_ha_sound_alert/)
- [Faça sua primeira chamada à API](/pt-br/recamera_pro_api_quick_start/)

### 3. Use seu próprio modelo

- [Escolha uma forma de implantar o modelo](/pt-br/recamera_pro_model_path/)
- [Envie e configure um modelo RKNN](/pt-br/recamera_pro_rknn_upload/)
- [Converta modelos ONNX com o SenseCraft](/pt-br/recamera_pro_sensecraft/)
- [Converta modelos com o RKNN-Toolkit2](/pt-br/recamera_pro_rknn_model_conversion/)
- [Valide o desempenho do modelo no dispositivo](/pt-br/recamera_pro_model_validate/)

### 4. Desenvolva seu próprio aplicativo

- [Escolha uma forma de desenvolvimento](/pt-br/recamera_pro_dev_path/)
- [Crie um aplicativo mínimo com o SDK](/pt-br/recamera_pro_sdk_setup/)
- [Terminal, SSH e UART de depuração](/pt-br/recamera_pro_terminal/)
- [Use a habilidade (SDK Python)](/pt-br/recamera_pro_python_sdk_skill/)
- [Fluxos de processamento de câmera / áudio / inferência](/pt-br/recamera_pro_media_dev/)
- Periféricos: [dados da IMU](/pt-br/recamera_pro_imu_usage/) · [tela MIPI-DSI](/pt-br/recamera_pro_mipi_dsi_screen_usage/) · [alto-falante e volume](/pt-br/recamera_pro_speaker_usage/) · [pinos GPIO](/pt-br/recamera_pro_gpio_guide/)
- Exemplos: [detecção de inclinação e agitação](/pt-br/recamera_pro_imu_tilt_shake_detection/) · [ativação visual + reconhecimento de fala](/pt-br/recamera_pro_visual_wake_stt/)
- [Imagem experimental do Debian 13](/pt-br/recamera_pro_debian/)

### 5. Implante e mantenha

- [Lista de verificação pré-implantação](/pt-br/recamera_pro_deploy_checklist/)
- [Rede, horário e controle de acesso](/pt-br/recamera_pro_device_info/)
- [Faça backup e restaure a configuração](/pt-br/recamera_pro_backup_restore/)
- [Atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/)

### 6. Referência

- [Especificações de hardware e diagramas de interface](/pt-br/recamera_pro_hardware_specifications/)
- [Índice de campos e botões da interface web](/pt-br/recamera_pro_webui_reference/)
- [Compatibilidade de modelos e formatos de saída](/pt-br/recamera_pro_model_compatibility/)
- [Downloads e notas de versão](/pt-br/recamera_pro_downloads/)
- [Referência da API](/pt-br/recamera_pro_api_introduction/)

### 7. Solução de problemas

- [Solucione problemas por sintoma](/pt-br/recamera_pro_qa/#solucionar-problemas-por-sintoma)
- [Colete registros para o suporte](/pt-br/recamera_pro_qa/#coletar-registros-para-suporte)
- [Solução de problemas de chamadas à API](/pt-br/recamera_pro_qa/#solucionar-problemas-de-chamadas-à-API)

## Recursos em resumo

<!-- TODO(O1, per migration map "capability status"): build the capability status matrix from the shipping firmware — for each capability (AI detection, event recording, sound training/Acoustic Lab, RTSP streaming, MQTT/HTTP/UART output, external trigger, API), state availability and any known limitations. Sources: Ai_Inference §Feature Overview, Acoustic Lab §Introduction, Live Preview real preview image. Do not invent firmware facts; verify version by version. -->

- **Visão com IA** — detecção de objetos e pessoas no dispositivo, com classes, limites e programações configuráveis.
- **Detecção de som** — Acoustic Lab para treinar modelos de som personalizados; o som pode acionar capturas e alertas.
- **Gravação** — gravação manual e gravação baseada em eventos com gerenciamento de armazenamento.
- **Transmissão** — visualização ao vivo na interface web e saída RTSP para reprodutores externos.
- **Integração** — API HTTP, saída de resultados por MQTT/HTTP/UART, acionamentos externos por GPIO/UART e exemplo com Home Assistant.
- **Desenvolvimento** — SDK nativo, fluxo de trabalho com agente de programação por IA e Debian 13 experimental.

## Próximos passos

- É sua primeira vez aqui? Comece pelo [roteiro padrão de primeiros passos](#roteiro-padrão-de-primeiros-passos) acima.
- Vai usar seu próprio modelo? Acesse [Use seu próprio modelo](/pt-br/recamera_pro_model_path/).
- Vai escrever código? Acesse [Desenvolva seu próprio aplicativo](/pt-br/recamera_pro_dev_path/).
- Algo não está funcionando? Consulte [Solução de problemas](/pt-br/recamera_pro_qa/).
