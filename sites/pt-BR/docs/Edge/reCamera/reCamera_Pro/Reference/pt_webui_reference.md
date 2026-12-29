---
description: Um índice detalhado dos campos da interface Web integrada da reCamera Pro — cada página, suas principais configurações e onde encontrar o guia completo.
title: Referência da interface Web
keywords:
  - reCamera
  - reCamera Pro
  - interface Web
  - visualização ao vivo
  - inferência de IA
  - configurações de gravação
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_webui_reference
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_webui_reference/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Referência da interface Web

A reCamera Pro vem com uma interface Web integrada. Conecte o dispositivo à sua rede, abra seu endereço IP em um navegador e faça login (credenciais padrão: `root` / `recamera` — altere-as antes da implantação; consulte [Rede, horário e acesso](/pt-br/recamera_pro_device_info/)).

Esta página é um índice detalhado dos campos: para cada módulo da interface Web, ela lista as principais configurações disponíveis e fornece links para o guia de tarefas que explica quando e como usá-las.

## Mapa dos módulos

| Módulo da interface Web | Função | Guia completo |
| --- | --- | --- |
| Live Preview | Vídeo em tempo real, captura de fotos, gravação de vídeo, alternância entre fluxo principal e secundário | [Visualização, captura e gravação](/pt-br/recamera_pro_live_preview/) |
| Basic / Display Settings | Resolução, codificação, FPS, GOP, taxa de bits; inversão/rotação, alternância entre dia e noite, ajuste de imagem | [Qualidade de imagem e pouca luz](/pt-br/recamera_pro_image_quality/) |
| OSD Settings | Sobreposições de nome do canal, data/hora e número de série | [OSD e máscaras de privacidade](/pt-br/recamera_pro_osd_masks/) |
| Image Masking | Mascaramento de privacidade de áreas sensíveis | [OSD e máscaras de privacidade](/pt-br/recamera_pro_osd_masks/) |
| Streaming Settings | Transmissão RTSP para plataformas de terceiros e NVRs | [Transmitir vídeo via RTSP](/pt-br/recamera_pro_rtsp/) |
| AI Inference | Gerenciamento, envio e configuração de modelos, controle de inferência, monitoramento e saída | [Configurar detecção](/pt-br/recamera_pro_ai_inference/) |
| Record Settings | Regras de acionamento (IA / agendado / GPIO / serial / HTTPS / loop / som), armazenamento, visualização de arquivos | [Configurar gravação de eventos](/pt-br/recamera_pro_record_settings/) |
| Device Info | Informações do sistema, horário, rede (WiFi), configurações de conexão (SSH/HTTP/taxa de transmissão), firmware, exportação/importação de configurações | [Rede, horário e acesso](/pt-br/recamera_pro_device_info/) |
| Terminal | Registros do sistema em tempo real e console de terminal no navegador | [Terminal, SSH e UART de depuração](/pt-br/recamera_pro_terminal/) |

## Live Preview

O lado esquerdo da página mostra a visualização de vídeo em tempo real; o lado direito mostra os painéis de configuração.

- **Start/Stop Playback** — reproduz o vídeo atual da câmera no navegador
- **Main Stream / Sub-Stream** — fluxo principal para visualização em alta definição, armazenamento e análise de IA; fluxo secundário para visualização com baixa largura de banda ou em vários canais
- **Take Photo / Record Video** — captura uma imagem estática ou um clipe de vídeo do fluxo atual
- **Volume / Connection status** — volume de reprodução e estado da conexão em tempo real; um aviso de falha aparece quando o dispositivo é desconectado ou o fluxo apresenta anormalidades

## Basic Settings (codificação de vídeo)

Configurado separadamente para o fluxo principal e o secundário; clique em **Save Video Settings** para aplicar e em **Reset** para restaurar.

| Parâmetro | Descrição |
| --- | --- |
| Resolution | Resolução de saída do vídeo, por exemplo, 1920×1080 (1080P) |
| Encoding Format | Codec de vídeo, por exemplo, H.264 |
| Frame Rate (FPS) | Taxa de quadros do vídeo, por exemplo, 30 FPS |
| GOP | Intervalo entre quadros-chave |
| Bitrate Control Mode | Por exemplo, VBR (taxa de bits variável) |
| Max Bitrate | Taxa de bits máxima em Kbps |
| Bitrate Quality | Nível de qualidade da codificação |

A captura e o armazenamento de áudio podem ser ativados ou desativados aqui (**Audio Settings** / **Audio Storage Settings**).

## Display Settings

| Grupo | Parâmetros |
| --- | --- |
| Orientation | Flip, Rotate (por exemplo, 0°), Video Standard (por exemplo, PAL 50Hz) |
| Day/Night | Switch Mode (por exemplo, automático), Switch Threshold Sensitivity, Switch Hysteresis Time |
| Ajuste de imagem | Brightness, Contrast, Saturation, Sharpness, Hue, Exposure Mode, Gain Mode (baseado em perfil) |

## OSD Settings

Sobreposições exibidas no fluxo de vídeo. As coordenadas são posições relativas e também podem ser ajustadas arrastando os elementos diretamente.

| Item de configuração | Descrição |
| --- | --- |
| Font Size / Font Color / Color Mode | Aparência do texto OSD, com opção de cor personalizada |
| Channel Name Overlay / Name / Coordinates | Por exemplo, "Câmera 01", posicionado na tela |
| Date and Time Overlay / Date Format / Time Format / Show Weekday / Coordinates | Opções de sobreposição de horário |
| Serial Number Overlay | Exibe ou oculta o número de série do dispositivo |

## Image Masking

Desenhe máscaras de privacidade manual ou automaticamente para ocultar áreas sensíveis (escritórios, residências, números de portas, telas) na visualização, na gravação e nos fluxos. As máscaras entram em vigor imediatamente após serem salvas.

## Streaming Settings

Configurado por fluxo (principal/secundário):

| Parâmetro | Descrição |
| --- | --- |
| Stream Setting Switch | Ativa ou desativa a transmissão do fluxo atual |
| Streaming Protocol | Por exemplo, RTSP |
| Authentication Type | Por exemplo, sem autenticação |
| Apply Settings | Salva e aplica a configuração |

Após a configuração, clientes, plataformas ou NVRs de terceiros podem obter o vídeo pelo endereço do fluxo.

## AI Inference

| Submódulo | Campos principais |
| --- | --- |
| Model Management | Model File, Model Name, Framework (por exemplo, RKNN), Algorithm (por exemplo, YOLO, nanodet), Type (por exemplo, detecção), Version, Size, Operations (Configure / Delete) |
| Upload Model | Arrastar e soltar ou selecionar arquivo; arquivos de modelo RKNN |
| SenseCraft Model Conversion | Ponto de acesso **View SenseCraft Models**; converte ONNX em RKNN (conjunto de dados de quantização opcional) |
| Model Configuration | Model Name, Framework, Version, Type, Algorithm, Author, Description, Detection Categories (manual ou importação de TXT), Post-processing (IOU, Confidence, max_obj) |
| Inference Configuration | Inference Enable, Running Model, Inference Frequency (FPS), Inference Status, Real-time Inference FPS |
| Real-time Monitoring | Campos de registro: timestamp, task_type, class_id, class_name, score, bbox, detection_count; controles para desativar, pausar ou limpar |
| Inference Output | Modelo de saída, tipo de tarefa e método: HTTP, MQTT ou UART |

Detalhes dos campos e fluxo de trabalho: [Configurar detecção](/pt-br/recamera_pro_ai_inference/). Integração de saída: [HTTP/UART](/pt-br/recamera_pro_http_uart/), [MQTT](/pt-br/recamera_pro_mqtt/).

## Record Settings

| Submódulo | Campos principais |
| --- | --- |
| Recording Configuration | Formato de gravação, regras de acionamento, agendamentos |
| Trigger Methods | AI Inference Trigger (categorias, intervalo de confiança, áreas de acionamento), Scheduled Trigger (intervalo), GPIO Trigger (pino, estado, sinal, eliminação de ruído), Serial Trigger (porta, comando), HTTPS Trigger (URL de acionamento), Loop Trigger (contínuo), Sound Event Trigger (modelos do Sound Lab e categorias de som) |
| Schedule Management | Períodos de vigência das regras de gravação |
| Storage Management | Visualização e gerenciamento do espaço de armazenamento do dispositivo |
| File Preview | Navegação pelos arquivos de vídeo gravados |

Passo a passo: [Configurar gravação de eventos](/pt-br/recamera_pro_record_settings/) e [Encontrar gravações e armazenamento](/pt-br/recamera_pro_storage/).

## Device Info

| Submódulo | Campos principais |
| --- | --- |
| Basic Information | Versões de hardware/software, uso de recursos do sistema |
| Time Settings | Horário do sistema |
| Network Settings | Status do WiFi; informações detalhadas de cada rede conectada |
| Connection Settings | Ativação da conexão remota SSH, configurações HTTP, taxa de transmissão da porta serial |
| System Settings | Versão e atualização do firmware, reinicialização, alteração de senha, restauração de fábrica |
| Export/Import Configuration | A exportação baixa um arquivo de configurações (tar); a importação o carrega e aplica após a reinicialização |

Detalhes: [Rede, horário e acesso](/pt-br/recamera_pro_device_info/), [Atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/), [Backup e restauração](/pt-br/recamera_pro_backup_restore/).

## Terminal

- **System Log** — registros de operação em tempo real; filtre por nível ou palavras-chave, limpe ou baixe arquivos de registro para análise e suporte
- **Terminal console** — acesse o shell do dispositivo pelo navegador sem uma ferramenta SSH (padrão `root` / `recamera`)

Detalhes: [Terminal, SSH e UART de depuração](/pt-br/recamera_pro_terminal/); coleta de registros para suporte: [Coletar registros](/pt-br/recamera_pro_qa/#coletar-registros-para-suporte).

<!-- TODO(verify): confirmar as credenciais padrão de login da interface Web e os padrões do firmware fornecido com a versão atual; confirmar os nomes exatos dos módulos na interface do firmware fornecido. -->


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
