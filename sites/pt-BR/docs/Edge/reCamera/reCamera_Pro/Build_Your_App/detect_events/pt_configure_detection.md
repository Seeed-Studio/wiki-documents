---
description: Escolha qual modelo de IA executar, configure classes de detecção, defina limites de confiança e IOU, controle a frequência de inferência e monitore a saída em tempo real na reCamera Pro.
title: 'Configurar detecção: classes, limites e frequência'
keywords:
  - reCamera
  - reCamera Pro
  - inferência de IA
  - detecção
  - confiança
  - IOU
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_ai_inference
sku: 10003420
sidebar_position: 1
sidebar_label: 'Configurar classes de detecção e confiança'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_ai_inference/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Configurar detecção: classes, limites e frequência

A reCamera Pro tem uma página integrada de gerenciamento de inferência de IA na interface web. Você pode gerenciar, enviar e converter modelos, configurar parâmetros de inferência e monitorar resultados em tempo real — tudo sem usar a linha de comando.

Após fazer login, clique em **AI Inference** no menu à esquerda.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_YJH8NuV7ED.png" />

## Visão geral dos recursos

A página AI Inference contém estes módulos:

- **Model Management** — visualizar, configurar, excluir ou enviar arquivos de modelo
- **SenseCraft Model Conversion** — converter modelos ONNX para RKNN
- **Inference Configuration** — selecionar o modelo em execução, ativar ou desativar a inferência e definir sua frequência
- **Real-time Inference Monitoring** — visualizar a saída do modelo durante a execução
- **Inference Output Configuration** — enviar resultados a sistemas externos via HTTP, MQTT ou UART

## Gerenciamento de modelos

A área Model Management lista os modelos integrados ou enviados ao dispositivo. Campos comuns:

| Campo | Descrição |
|---|---|
| Model File | Nome do arquivo no dispositivo |
| Model Name | Nome de exibição |
| Framework | Framework de execução, por exemplo, RKNN |
| Algorithm | Tipo de algoritmo, por exemplo, YOLO, nanodet |
| Type | Tipo de tarefa, por exemplo, detecção |
| Version | Versão do modelo |
| Size | Tamanho do arquivo |
| Operations | Configurar ou excluir |

A reCamera Pro oferece suporte a modelos de detecção integrados e modelos personalizados enviados pelo usuário. Para detecção de objetos, você pode escolher modelos para detecção de pessoas, capacetes de segurança, segurança em obras, veículos etc.

### Enviar um modelo

Clique em **Upload Model** para enviar arquivos de modelo locais. A janela de envio permite arrastar e soltar arquivos ou selecioná-los manualmente.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_NzrWUUba84.png" />

Atualmente, a página permite enviar arquivos de modelo RKNN. Após o envio, o modelo aparece em Model Management, onde você pode configurar seu nome, categorias e parâmetros de pós-processamento.

### Configurar um modelo

Cada modelo tem uma página **Configure** para informações básicas, categorias de detecção e parâmetros de pós-processamento.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_fakpGBUpzn.png" />

| Item de configuração | Descrição |
|---|---|
| Model Name | Nome de exibição |
| Framework | Framework de execução, por exemplo, RKNN |
| Version | Versão do modelo |
| Type | Tipo de tarefa, por exemplo, detecção de objetos |
| Algorithm | Algoritmo, por exemplo, YOLOv5 |
| Author | Informações do autor |
| Description | Descrição do modelo |
| Detection Categories | Nomes das categorias de saída do modelo |
| Post-processing Configuration | IOU, confiança, max_obj |

As categorias de detecção podem ser adicionadas manualmente ou importadas em lote de um arquivo TXT. Após configurar as categorias, os resultados da inferência são exibidos e enviados usando os nomes de categoria definidos.

Os **parâmetros de pós-processamento** controlam como os resultados de detecção são filtrados:

| Parâmetro | Descrição |
|---|---|
| IOU | Limite de interseção sobre união para supressão de não máximos das caixas delimitadoras |
| Confidence | Limite de confiança da detecção de objetos |
| max_obj | Número máximo de objetos na saída por quadro |

Menor confiança = mais detecções (mais falsos positivos). Maior IOU = menos caixas duplicadas. Ajuste esses valores para sua cena.

{/* TODO(verify): document recommended confidence/IOU ranges for common scenarios, and confirm max_obj upper limit on production firmware */}

Clique em **Save** para aplicar.

## Configuração de inferência

A área Inference Configuration controla se a inferência de IA está em execução e qual modelo está ativo.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_PaSSqyKuWi.png" />

| Parâmetro | Descrição |
|---|---|
| Inference Enable | Ativar ou desativar a inferência de IA |
| Running Model | Selecionar qual modelo executar |
| Inference Frequency (FPS) | Quantidade de quadros por segundo nos quais executar a inferência |
| Inference Status | Indica se a tarefa de inferência está em execução |
| Real-time Inference FPS | Taxa real de quadros da inferência |

Selecione um modelo, defina a frequência de inferência com o controle deslizante e clique em **Save Configuration**. O lado direito mostra o status atual (por exemplo, **Running**) e o FPS real.

{/* TODO(verify): confirm maximum supported inference frequency and behavior when FPS exceeds model throughput */}

## Monitoramento de inferência em tempo real

A página fornece um registro em tempo real da saída de inferência para depurar coordenadas de caixas delimitadoras, IDs de classe, pontuações de confiança e marcas de tempo.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_VulyBOkn3D.png" />

| Campo | Descrição |
|---|---|
| timestamp | Marca de tempo do resultado da inferência |
| task_type | Tipo de tarefa atual |
| class_id | ID da classe detectada |
| class_name | Nome da classe detectada |
| score | Confiança da detecção |
| bbox | Coordenadas da caixa delimitadora |
| detection_count | Número de objetos detectados no quadro atual |

A área de monitoramento permite desativar, pausar e limpar o registro.

## Conectar a detecção à gravação e à saída

Depois de configurar a detecção, você pode usar os resultados da inferência para:

- **Acionar gravações** — consulte [Configurar gravação de eventos](/pt-br/recamera_pro_record_settings/) (AI Inference Trigger)
- **Enviar resultados via MQTT** — consulte [Enviar resultados de detecção via MQTT](/pt-br/recamera_pro_mqtt/)
- **Enviar resultados via HTTP ou UART** — consulte [Enviar resultados de detecção via HTTP/UART](/pt-br/recamera_pro_http_uart/)

## Páginas relacionadas

- [Enviar e configurar um modelo RKNN](/pt-br/recamera_pro_rknn_upload/)
- [Conversão de ONNX para RKNN com SenseCraft](/pt-br/recamera_pro_sensecraft/)
- [Qualidade de imagem e pouca luz](/pt-br/recamera_pro_image_quality/)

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
