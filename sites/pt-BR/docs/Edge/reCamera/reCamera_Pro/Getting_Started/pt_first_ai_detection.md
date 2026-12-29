---
description: Ligue a reCamera Pro, acesse a interface web, inicie a visualização ao vivo e confirme seu primeiro resultado de detecção por IA — o caminho mais rápido da abertura da caixa até uma câmera com IA funcionando.
title: 'Início rápido: veja sua primeira detecção por IA'
keywords:
  - reCamera
  - reCamera Pro
  - IA na borda
  - início rápido
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_getting_started
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_getting_started/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Início rápido: veja sua primeira detecção por IA

Este guia leva você da abertura da caixa da reCamera Pro até a visualização de vídeo ao vivo com resultados de detecção por IA, em cerca de 10 minutos:

1. [Conecte o hardware](#1-conecte-o-hardware)
2. [Acesse a interface web](#2-acesse-a-interface-web)
3. [Inicie a visualização ao vivo](#3-inicie-a-visualização-ao-vivo)
4. [Confirme que a detecção por IA está funcionando](#4-confirme-que-a-detecção-por-IA-está-funcionando)

{/* TODO(verify): add a "detection success" screenshot showing the live preview with a bounding box overlaid on a person, and confirm which model ships preloaded on current firmware and which firmware versions this first-login flow applies to. */}

## Vídeo do guia

Assista a este vídeo de início rápido para ter uma visão geral de todo o processo de configuração antes de começar:

<iframe width="800" height="450" src="https://www.youtube.com/embed/cQpdKcCFZys" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 1. Conecte o hardware

Antes de começar, certifique-se de ter:

- **Fonte de alimentação**: o cabo de alimentação CC (especificação: **12 V, 1 A** no mínimo; a fonte de alimentação de fábrica é de 12 V, 3 A).
- **Cabo de dados**: um cabo USB Tipo C compatível com **transferência de dados** (não um cabo apenas para carregamento), para a conexão direta inicial ao computador.

Etapas de conexão:

1. Conecte o cabo de alimentação de 12 V CC à entrada de alimentação do dispositivo. Conecte uma extremidade do cabo USB Tipo C à reCamera Pro e a outra ao computador (o exemplo abaixo mostra um computador com Windows).
2. Observe o indicador de status: quando o **LED verde estiver aceso continuamente**, o dispositivo terá concluído a inicialização.

![Diagrama da luz de status do sistema e da conexão dos cabos](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_hardware_line.png)

### Referência do indicador de status

O LED verde mostra o status do sistema; o LED vermelho é o indicador de alimentação.

| Estado do LED verde | Significado |
| --- | --- |
| Pulsando | O dispositivo está ligando |
| Aceso continuamente | O dispositivo está funcionando normalmente |
| Apagado | Estado anormal — o processo principal não está em execução |
| Piscando a cada 100 ms | Atualização OTA em andamento |
| Piscada curta | Foi detectado um cartão SD com sistema de arquivos inconsistente |

## 2. Acesse a interface web

A reCamera Pro tem uma interface web integrada — não é necessário instalar software cliente. Com o cabo USB conectado, seu computador acessa o dispositivo diretamente pelo endereço padrão.

:::note
Certifique-se de que o cabo USB Tipo C esteja conectado corretamente e que o LED verde esteja aceso continuamente antes de fazer login.
:::

1. Abra um navegador no computador (recomenda-se Chrome ou Edge).
2. Acesse o endereço IP padrão: `http://192.168.42.1`.
3. **Primeiro acesso**: a senha inicial é `recamera`. Você deverá definir uma nova senha — digite-a e, em seguida, faça login com o nome de usuário `admin` e sua nova senha.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/img_v3_0213c_17e852c5-c73f-4a05-8ede-e02e2c7be6dg.png" />

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_a6gnjmMqnt.png" />

4. Após o login, você acessará a interface principal (por padrão, a página **Real-time Preview**).

![Diagrama do login na interface web e da interface principal](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/web_login.png)

:::tip Não consegue acessar 192.168.42.1 no Windows?
Se a página não carregar, geralmente é porque o adaptador de rede virtual do Windows não obteve um endereço IP automaticamente. Consulte [Solução de problemas por sintoma](/pt-br/recamera_pro_qa/#solução-de-problemas-por-sintoma) para ver o passo a passo de correção do adaptador.
:::

:::info Quer usar uma conexão sem fio?
A conexão USB é necessária apenas para a configuração inicial. Para gerenciar o dispositivo pela rede local, siga as instruções em [Acesse o dispositivo por Wi-Fi](/pt-br/recamera_pro_wifi_access/).
:::

## 3. Inicie a visualização ao vivo

Na página **Real-time Preview**, clique em **Start** para iniciar a reprodução. Você deverá ver o vídeo ao vivo da câmera no navegador — use-o para apontar a câmera, ajustar a lente e confirmar a qualidade da imagem.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/2026-07-08 181849.png" />

A página de visualização também permite tirar fotos, gravar manualmente e alternar entre o fluxo principal e o fluxo secundário. Detalhes: [Visualização, captura e gravação manual](/pt-br/recamera_pro_live_preview/).

## 4. Confirme que a detecção por IA está funcionando

A visualização ao vivo, por si só, apenas comprova que o fluxo de vídeo funciona. Para confirmar o funcionamento da **detecção por IA**, execute a tarefa de inferência e observe seus resultados:

1. Abra **AI Inference** na barra de navegação à esquerda.
2. Em **Inference Configuration**, certifique-se de que **Inference Enable** esteja ativado, selecione o modelo a ser executado (um modelo de detecção vem pré-carregado no dispositivo) e clique em **Save Configuration**.
3. Verifique se **Inference Status** mostra **Running** e se o FPS em tempo real é diferente de zero.
4. Observe a área **Real-time Inference Monitoring**: quando um alvo aparece no campo de visão, os resultados de detecção são exibidos continuamente como registros com os campos `class_name`, `score`, `bbox` e `detection_count`.

**Como verificar**: fique em frente à câmera (ou mostre um celular ou uma imagem de uma pessoa). Em um ou dois segundos, você deverá ver entradas como `class_name: person` com um `score` de confiança — e uma caixa delimitadora desenhada na visualização. Se os resultados aparecerem, sua primeira detecção por IA estará confirmada.

A referência completa de configuração de inferência (seleção de modelo, categorias de detecção, limites de confiança/IOU, frequência de inferência e controles de monitoramento) está na [página de configuração de inferência por IA](/pt-br/recamera_pro_ai_inference/).

{/* TODO(verify): confirm the exact preloaded model name shown in Running Model on current shipping firmware, and capture a screenshot of Real-time Inference Monitoring with a person detection. */}

## Próximos passos

- [Primeira tarefa: detectar e gravar](/pt-br/recamera_pro_first_recording/) — transforme uma detecção em uma gravação de evento e reproduza-a.
- [Acesse o dispositivo por Wi-Fi](/pt-br/recamera_pro_wifi_access/) — desconecte o cabo USB e gerencie o dispositivo sem fio.
- [Lista de verificação pré-implantação](/pt-br/recamera_pro_deploy_checklist/) — antes de instalar o dispositivo em campo.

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
