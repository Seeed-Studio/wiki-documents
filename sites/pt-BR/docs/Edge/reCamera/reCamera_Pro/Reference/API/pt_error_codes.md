---
description: Apresenta os códigos de erro retornados pela API.
title: Códigos de erro
keywords:
  - IA na borda
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_error_codes
sku: 10003420
sidebar_position: 4
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_error_codes/
---

# Códigos de erro

## Segmentos de códigos de erro

Os códigos de erro são segmentados por módulo funcional:

| Prefixo | Módulo |
|---|---|
| `100xx` | Dispositivo e sistema |
| `200xx` | Visualização ao vivo |
| `300xx` | Gravação |
| `400xx` | Inferência de IA |
| `500xx` | Terminal e logs |

## Dispositivo e sistema (100xx)

| Código | Descrição |
|---:|---|
| `10001` | Senha muito fraca |
| `10002` | Token expirado |
| `10003` | Já há um download de firmware em andamento |
| `10004` | Número de porta fora do intervalo permitido |
| `10005` | Número de porta já em uso |

## Códigos de status HTTP

| Status HTTP | Descrição |
|---:|---|
| `200` | Solicitação bem-sucedida |
| `401` | Não autenticado ou token inválido |
| `404` | Endpoint não encontrado |
| `405` | Método não permitido |
| `500` | Erro interno do servidor |

## Erros de autenticação

Quando uma solicitação não contém um token ou o token expirou, o dispositivo retorna:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

Solução: Faça login novamente para obter um novo token e inclua `Cookie: token=<JWT_TOKEN>` nas solicitações subsequentes.

## Endpoints atendidos pelo Nginx

Os endpoints de retransmissão de arquivos e armazenamento (`/api/v1/file`, `/storage/relay/...`) são atendidos internamente pelo Nginx e não usam os códigos de erro de aplicação acima. Para esses endpoints, verifique o código de status HTTP; as respostas de erro têm um corpo vazio, com detalhes no cabeçalho de resposta `X-Error`.

## Perguntas e respostas

### Um endpoint retornou um código que não está listado aqui. O que devo fazer?

Os módulos de backend podem definir códigos adicionais específicos de cada módulo dentro de seu segmento (por exemplo, `200xx` para visualização ao vivo). Leia o campo `message` para obter uma descrição e verifique se o firmware está atualizado — novos endpoints e códigos são adicionados com as versões do firmware.

### Como exportar logs para o suporte

Se você continuar recebendo erros que não consegue explicar, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Verifique se o SSH está ativado no dispositivo (nas configurações de conexão da interface web ou com `POST /system/ssh` e `{"bRunning": true}`) e, em seguida, compacte os logs no dispositivo:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Transfira o arquivo compactado para o computador:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Registre a versão do firmware e o modelo do dispositivo:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Envie o arquivo compactado de logs, uma descrição do problema (o que você fez / o que aconteceu / o que esperava, incluindo a solicitação e o código ou mensagem de erro exatos), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_qa/#coletar-logs-para-o-suporte) para conhecer outras maneiras de coletar logs.

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diversas formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
