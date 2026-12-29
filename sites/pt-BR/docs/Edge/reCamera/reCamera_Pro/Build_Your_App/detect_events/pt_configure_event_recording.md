---
description: Configure a gravação acionada por eventos na reCamera Pro usando detecção por IA, temporizadores programados, GPIO, porta serial, HTTPS, loop ou eventos sonoros.
title: Configurar a gravação de eventos
keywords:
  - reCamera
  - reCamera Pro
  - gravação
  - acionamento por evento
  - GPIO
  - acionamento por IA
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_record_settings
sku: 10003420
sidebar_position: 2
sidebar_label: 'Gravar eventos em uma área selecionada ou conforme uma programação'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_record_settings/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Configurar a gravação de eventos

A reCamera Pro oferece gravação de vídeo acionada por regras. Na interface web, clique em **Recording Settings** no menu à esquerda e depois em **Recording Configuration**.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_gejZVIuI5B.png" />

A página tem quatro módulos:

- **Recording Configuration** — regras de acionamento, formato de vídeo e programação de gravação
- **Storage Management** — espaço de armazenamento do dispositivo
- **File Preview** — arquivos de vídeo gravados
- **Schedule Management** — períodos de vigência das regras de gravação

## Formato de gravação

| Parâmetro | Descrição |
|---|---|
| Formato de gravação | MP4 (vídeo), dados de imagem JPG ou dados de imagem originais RAW |

Quando MP4 é selecionado, cada gravação tem duração fixa de 1 minuto.

## Métodos de acionamento

Na página de configuração de gravação, cada método de acionamento tem os botões **Configure** e **Apply**. Clique em **Configure** para definir os parâmetros e depois em **Apply** para ativá-lo. O status na parte superior mostra o método de acionamento ativo no momento, por exemplo, "Current: Sound Event Trigger".

### Acionamento por inferência de IA

Aciona automaticamente a gravação quando os resultados de reconhecimento do modelo de IA correspondem às suas condições.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_TmHQB024iW.png" />

| Item de configuração | Descrição |
|---|---|
| Tarefa de inferência | Selecione a tarefa de inferência de IA para acionar a gravação |
| Faixa de confiança | Faixa de limiares de confiança para os resultados de reconhecimento por IA |
| Filtro de categoria | Categorias de interesse para acionar a gravação (por exemplo, pessoa, veículo, capacete de segurança) |
| Área de acionamento | Região poligonal da tela para acionamento; por padrão, abrange todo o quadro |

{/* TODO(verify): confirm whether multiple trigger methods can be active simultaneously or are mutually exclusive */}

### Acionamento programado

Aciona a gravação em intervalos de tempo fixos.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_uzhd2b91Fx.png" />

| Item de configuração | Descrição |
|---|---|
| Intervalo de acionamento | Intervalo de tempo em segundos |

:::note
**Scheduled Trigger** aciona a gravação em intervalos fixos. **Schedule Management** (abaixo) controla *quando* qualquer acionamento pode ocorrer. São recursos independentes.
:::

### Acionamento por GPIO

Aciona a gravação por meio de sinais de hardware externos.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_tLth7eTsfP.png" />

| Item de configuração | Descrição |
|---|---|
| Nome do pino GPIO | Selecione o pino GPIO |
| Estado do pino | Estado padrão do pino, por exemplo, flutuante |
| Sinal de acionamento | Nível de acionamento, por exemplo, nível alto |
| Duração da filtragem de oscilações | Tempo de filtragem de oscilações em milissegundos |

Adequado para integração com sensores externos, botões, contatos magnéticos de porta, sensores PIR ou relés.

### Acionamento por porta serial

Aciona a gravação por meio de comandos seriais.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_RS8p10rmUL.png" />

| Item de configuração | Descrição |
|---|---|
| Nome da porta serial | Porta serial a ser monitorada, por exemplo, ttyS4 |
| Comando de acionamento | Comando serial para acionar a gravação |

Adequado para integração com controladores externos, MCUs ou equipamentos industriais.

### Acionamento por HTTPS

Aciona a gravação por meio de solicitações de rede. A página exibe o endereço de acionamento HTTPS que sistemas externos podem acessar.

Adequado para integração com plataformas de terceiros, sistemas de alarme ou scripts de automação.

{/* TODO(verify): document the exact HTTPS trigger URL format, authentication method, and request body schema */}

### Acionamento em loop

Gravação contínua ou cíclica para monitoramento durante todo o dia ou aquisição contínua de dados.

### Acionamento por evento sonoro

Aciona a gravação com base em eventos de áudio reconhecidos pelo modelo de som.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_7a3c7kZ2np.png" />

| Item de configuração | Descrição |
|---|---|
| Filtro de categoria de som | Categorias de som para acionar a gravação |
| Janela de atividade contínua | Duração necessária da atividade contínua (ms) |
| Faixa de confiança | Limiar de confiança para reconhecimento de som |

Para treinar modelos de som personalizados, consulte [Treinar um modelo de som](/pt-br/recamera_pro_acoustic_lab_usage/).

## Gerenciamento de programação

Defina os períodos de vigência das regras de gravação usando uma programação semanal (grade de dias × horas). Clique ou arraste as células para selecionar os períodos.

| Atalho | Descrição |
|---|---|
| Dias úteis (9h – 18h) | Horário de trabalho diurno |
| Noite (18h – 6h) | Gravação noturna |
| Dia inteiro (24 horas) | Gravação durante todo o dia |
| Limpar | Limpar os períodos selecionados |

## Páginas relacionadas

- [Encontrar gravações e armazenamento](/pt-br/recamera_pro_storage/)
- [Treinar um modelo de som](/pt-br/recamera_pro_acoustic_lab_usage/)
- [Acionar a captura por som](/pt-br/recamera_pro_sound_trigger/)
- [Acionar a captura por dispositivos externos](/pt-br/recamera_pro_uart_usage/)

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
