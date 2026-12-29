---
description: Apresenta como fazer login no dispositivo via API.
title: Autenticação
keywords:
  - IA de borda
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_authentication
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_authentication/
---

# Autenticação

A reCamera usa autenticação por token JWT. Após um login bem-sucedido, o dispositivo retorna um token pelo cabeçalho de resposta `Set-Cookie`. As solicitações subsequentes devem incluir esse token.

## Visão geral dos endpoints

| Método | Caminho | Finalidade | Requer login |
|---|---|---|---|
| GET | `/system/key` | Obter a chave pública RSA (usada para criptografar a senha de login e para alterar a senha) | Não |
| POST | `/system/login` | Fazer login e obter um token | Não |
| POST | `/system/logout` | Encerrar a sessão e invalidar a sessão atual | Sim |
| GET | `/system/check` | Verificar se é o primeiro login | Não |
| PUT | `/system/password` | Alterar a senha de administrador | Sim |

## Login

### Solicitação

```text
POST /cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

| Campo | Descrição |
|---|---|
| `sUserName` | Nome de usuário para login; o padrão é `admin` |
| `sPassword` | Senha de login |

:::note
A chave pública RSA retornada por `/system/key` é usada para criptografar a senha de login e as senhas enviadas durante a alteração de senha. Use HTTPS sempre que possível para que as credenciais também sejam protegidas por TLS durante a transmissão.
:::

### Resposta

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
| `iStatus` | `0` = senha correta, `-1` = senha incorreta, `-3` = temporariamente bloqueado |
| `iAuth` | `1` = login bem-sucedido, `0` = falha no login, `2` = alteração de senha necessária |
| `sWaittime` | Tempo de espera em segundos quando bloqueado |
| `iLoginAttempts` | Número atual de tentativas consecutivas de login malsucedidas; o login é restringido após 5 tentativas malsucedidas |

### Obtenção do token

Após um login bem-sucedido, os cabeçalhos de resposta contêm `Set-Cookie`:

```text
Set-Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...; Max-Age=86400; Path=/
```

O tempo de validade do token é determinado por `Max-Age`, cujo padrão é 86400 segundos (24 horas).

### Uso do token

Todas as solicitações autenticadas devem incluir o token no cabeçalho Cookie:

```text
Cookie: token=<JWT_TOKEN>
```

Por exemplo, para obter informações do dispositivo:

```text
GET /cgi-bin/entry.cgi/system/device-info
Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...
```

Se o token estiver ausente ou expirado, o dispositivo retornará:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

### Bloqueio de login

O dispositivo impõe um limite de tentativas malsucedidas por IP. Após senhas incorretas repetidas, `iLoginAttempts` é incrementado. Quando o limite de 5 tentativas é atingido, o dispositivo retorna `iStatus=-3` com um valor de `sWaittime`. É necessário aguardar o fim do bloqueio antes de tentar novamente.

## Encerramento de sessão

```text
POST /cgi-bin/entry.cgi/system/logout
Cookie: token=<JWT_TOKEN>
```

Resposta:

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` indica sucesso; qualquer outro valor indica falha. Após encerrar a sessão, o token atual não deve mais ser usado; faça login novamente para obter um novo.

## Verificar o primeiro login

```text
GET /cgi-bin/entry.cgi/system/check
```

Resposta:

```json
{
  "bFirst": false
}
```

`bFirst=true` indica que o dispositivo está no fluxo de primeiro login e que a senha padrão deve ser alterada.

## Alterar senha

Para alterar a senha, é necessário primeiro obter uma chave pública RSA e, em seguida, criptografar as senhas antiga e nova antes de enviá-las.

### Obter chave pública

```text
GET /cgi-bin/entry.cgi/system/key
```

Resposta:

```json
{
  "sPublicKey": "-----BEGIN RSA PUBLIC KEY-----\nMIIBCgKCAQEA...\n-----END RSA PUBLIC KEY-----"
}
```

| Campo | Descrição |
|---|---|
| `sPublicKey` | Chave pública RSA, usada para criptografar senhas durante a alteração de senha |

### Criptografia de senha

Calcule o hash SHA256 da senha como uma string hexadecimal, criptografe-o com a chave pública usando o preenchimento RSA PKCS1v15 e, por fim, codifique o resultado em Base64.

### Enviar alteração

```text
PUT /cgi-bin/entry.cgi/system/password
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "sUserName": "admin",
  "sOldPassword": "<encrypted_old_password>",
  "sNewPassword": "<encrypted_new_password>"
}
```

| Campo | Descrição |
|---|---|
| `sUserName` | Nome de usuário |
| `sOldPassword` | Senha antiga criptografada |
| `sNewPassword` | Nova senha criptografada |

Resposta de sucesso:

```json
{
  "code": 0,
  "message": "success"
}
```

Códigos de erro:

| Código | Descrição |
|---:|---|
| `10001` | A nova senha é muito fraca |
| `10002` | Token expirado, faça login novamente |

Após alterar a senha, o token atual pode se tornar inválido. Faça login novamente para obter um novo token.

## Perguntas e respostas

### O login retorna iStatus=-3, o que devo fazer?

Tentativas repetidas de login malsucedidas acionaram um bloqueio por IP (5 tentativas malsucedidas). Aguarde `sWaittime` segundos e tente novamente com a senha correta.

### Preciso encerrar a sessão explicitamente?

Para clientes compartilhados ou temporários, chame `POST /system/logout` ao terminar para invalidar o token da sessão. O token também expira automaticamente após seu `Max-Age` (24 horas por padrão).

### Como exportar logs para o suporte

Se um problema de autenticação persistir, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja ativado no dispositivo (nas configurações de conexão da interface web ou por `POST /system/ssh` com `{"bRunning": true}`) e, em seguida, compacte os logs no dispositivo:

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

Envie o arquivo compactado de logs, uma descrição do problema (o que você fez / o que aconteceu / o que esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_qa/#coletar-logs-para-o-suporte) para conhecer outras maneiras de coletar logs.

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diversas formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>