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
sidebar_position: 1.5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_quick_start/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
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
Se o HTTPS estiver habilitado, a senha será protegida por TLS durante a transmissão. O dispositivo também fornece uma chave pública RSA por meio de `GET /system/key`, usada para criptografar a senha de login e as senhas enviadas durante a alteração de senha — consulte [Autenticação](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_authentication) para obter detalhes.
:::

Em caso de sucesso, a resposta será:

```json
{
  "iStatus": 0,
  "iAuth": 1,
  "sWaittime": 0,
  "iLoginAttempts": 1
}
```

| Campo | Descrição |
|---|---|
| `iStatus` | `0` = senha correta, `-1` = senha incorreta, `-3` = bloqueado temporariamente após falhas repetidas |
| `iAuth` | `1` = login bem-sucedido, `0` = falha no login, `2` = alteração de senha necessária |
| `sWaittime` | Tempo de espera em segundos quando bloqueado |
| `iLoginAttempts` | Número atual de tentativas consecutivas de login malsucedidas; o login é restringido após 5 tentativas malsucedidas |

Os cabeçalhos da resposta também conterão:

```text
Set-Cookie: token=<JWT_TOKEN>; Max-Age=86400; Path=/
```

Este `token` é a credencial de autenticação para todas as solicitações subsequentes à API.

## Etapa 3: Fazer uma chamada à API com o token

Obtenha informações do dispositivo:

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

Se a solicitação não contiver um token ou se o token tiver expirado, o dispositivo retornará:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## Validade do token

Por padrão, o token é válido por 24 horas (`Max-Age=86400`). Após a expiração, faça login novamente para obter um novo token.

## Próximos passos

* Consulte [Autenticação](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_authentication) para obter a referência completa de login, logout e alteração de senha
* Consulte [Convenções comuns](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_common_conventions) para conhecer os formatos de resposta e as regras de nomenclatura dos campos
* Consulte [Dispositivo e sistema](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_device-and-system) e as outras páginas de referência da API para obter descrições dos endpoints organizadas por função

## Perguntas e respostas

### A solicitação de login falha com iStatus=-3. O que devo fazer?

Cinco tentativas consecutivas malsucedidas acionam um bloqueio baseado em IP. Aguarde `sWaittime` segundos antes de tentar novamente.

### Como exportar logs para o suporte

Se sua primeira chamada à API continuar falhando, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja habilitado no dispositivo (nas configurações de conexão da interface web ou por meio de `POST /system/ssh` com `{"bRunning": true}`) e, em seguida, compacte os logs no dispositivo:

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

Envie o arquivo compactado de logs, uma descrição do problema (o que você fez / o que aconteceu / o que você esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_qa/#coletar-logs-para-o-suporte) para conhecer outras maneiras de coletar logs.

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
