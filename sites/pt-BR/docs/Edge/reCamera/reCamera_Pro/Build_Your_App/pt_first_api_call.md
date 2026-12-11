---
description: Guia rápido em três etapas para fazer sua primeira chamada à API da reCamera Pro — faça login, obtenha um token e faça uma chamada à API.
title: Sua primeira chamada à API
keywords:
  - reCamera
  - reCamera Pro
  - API
  - início rápido
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_quick_start
sku: 10003420
sidebar_position: 14
last_update:
  date: 09/21/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_quick_start/
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
---

# Início rápido

Esta página orienta você desde o início até a conclusão do login e a realização da sua primeira chamada à API.

## Pré-requisitos

* O dispositivo está ligado e conectado à sua rede
* Você conhece o endereço IP do dispositivo (este guia usa `192.168.7.200` como exemplo)
* Você conhece o nome de usuário e a senha de login (o nome de usuário padrão é `admin`)

## Etapa 1: Verificar a acessibilidade do dispositivo

Abra esta URL em um navegador:

```text
https://192.168.7.200
```

Se o dispositivo estiver com HTTPS habilitado e usar um certificado autoassinado, o navegador avisará que o certificado não é confiável. Para testes locais, você pode prosseguir apesar do aviso.

## Etapa 2: Fazer login para obter um token

O endpoint de login não exige autenticação. Envie uma solicitação de login ao dispositivo:

```text
POST https://192.168.7.200/cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

:::note
A senha de login é transmitida em texto simples. Se o HTTPS estiver habilitado, a senha será protegida por TLS durante a transmissão.
:::

Em caso de sucesso, a resposta é:

```json
{
  "iStatus": 0,
  "iAuth": 1,
  "sWaittime": 0
}
```

| Campo | Descrição |
|---|---|
| `iStatus` | `0` = senha correta, `-1` = senha incorreta, `-3` = bloqueado temporariamente após falhas repetidas |
| `iAuth` | `1` = login bem-sucedido, `0` = falha no login, `2` = alteração de senha necessária |
| `sWaittime` | Tempo de espera em segundos quando bloqueado |

Os cabeçalhos da resposta também conterão:

```text
Set-Cookie: token=<JWT_TOKEN>; Max-Age=86400; Path=/
```

Esse `token` é a credencial de autenticação para todas as solicitações subsequentes à API.

## Etapa 3: Fazer uma chamada à API com o token

Obtenha as informações do dispositivo:

```text
GET https://192.168.7.200/cgi-bin/entry.cgi/system/device-info
Cookie: token=<JWT_TOKEN>
```

Resposta:

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10",
  "sSensorModel": "SC850SL",
  "sBasePlateModel": "Base Board-V1.0,Expand Board-V1.0"
}
```

Se a solicitação não incluir um token ou se o token tiver expirado, o dispositivo retornará:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## Validade do token

Por padrão, o token é válido por 24 horas (`Max-Age=86400`). Após a expiração, faça login novamente para obter um novo token.

## Próximos passos

* Consulte [Autenticação](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_authentication) para obter a referência completa sobre login e alteração de senha
* Consulte [Convenções comuns](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_common_conventions) para conhecer os formatos de resposta e as regras de nomenclatura dos campos
* Consulte [Referência da API](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_reference) para obter descrições dos endpoints organizadas por função

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diversos tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
