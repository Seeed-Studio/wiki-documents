---
description: Esta página apresenta uma visão geral da API, com informações sobre o endereço base, o protocolo e o método de autenticação. Comece por esta página para obter uma compreensão abrangente.
title: Introdução
keywords:
  - IA na borda
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_introduction
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_introduction/
---

# Introdução

A reCamera RV1126B fornece um conjunto de APIs Web baseadas em HTTP que permitem obter informações do dispositivo, configurar parâmetros do sistema, gerenciar redes, controlar áudio e vídeo, executar inferência de IA, gerenciar arquivos e atualizar o firmware.

## Informações básicas

| Item | Descrição |
|---|---|
| IP do dispositivo | Padrão `192.168.42.1`; o endereço real depende da sua rede |
| Protocolo | HTTP ou HTTPS |
| Caminho base | `/cgi-bin/entry.cgi` |
| Tipo de conteúdo | `application/json` |
| Autenticação | Token JWT via cookie |

## Estrutura da URL

Todos os endpoints da API CGI seguem esta estrutura:

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>/<sub_resource>
```

Por exemplo, para obter informações do dispositivo:

```text
http://192.168.42.1/cgi-bin/entry.cgi/system/device-info
```

Alguns endpoints não passam pelo caminho base CGI e são acessados diretamente, como as APIs de porta serial, arquivos e retransmissão de armazenamento:

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## Visão geral da documentação

| Documento | Conteúdo |
|---|---|
| Início rápido | Faça login e realize sua primeira chamada à API do zero |
| Autenticação | Fluxo de login, uso de token e alteração de senha |
| Convenções comuns | Formato de resposta, nomenclatura de campos e códigos de erro |
| Referência da API | Descrições detalhadas dos endpoints organizadas por função |
| Códigos de erro | Referência de códigos de erro |
| Perguntas frequentes | Perguntas frequentes |

## Perguntas e respostas

### Quais endpoints precisam do caminho base CGI?

A maioria dos endpoints usa `http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>`. Os endpoints de porta serial (`/api/v1/device/serial-port`), arquivo básico (`/api/v1/file`) e retransmissão de armazenamento (`/storage/relay/...`) são caminhos diretos sem o prefixo CGI. Todos eles ainda exigem o cookie de token, a menos que estejam explicitamente marcados como não autenticados.

### Por onde começar se nunca fiz uma chamada à API?

Siga [Sua primeira chamada à API](/pt-br/recamera_pro_api_quick_start/) para fazer login e enviar sua primeira solicitação. Em seguida, leia [Autenticação](/pt-br/recamera_pro_api_authentication) e [Convenções comuns](/pt-br/recamera_pro_api_common_conventions).

### Como exportar logs para o suporte

Se uma chamada à API falhar e você não conseguir determinar o motivo, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja habilitado no dispositivo (nas configurações de conexão da interface Web ou com `POST /system/ssh` e `{"bRunning": true}`) e, em seguida, compacte os logs no dispositivo:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Transfira o arquivo compactado para o seu computador:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Registre a versão do firmware e o modelo do dispositivo:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Envie o arquivo compactado de logs, uma descrição do problema (o que você fez / o que aconteceu / o que você esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_collect_logs/) para conhecer outras maneiras de coletar logs.

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diversas formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
