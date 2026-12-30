---
description: Esta página aborda as regras comuns aplicáveis a todas as interfaces, incluindo formatos de resposta, convenções de nomenclatura de campos e métodos de concatenação de URLs. Recomendamos que você leia esta página primeiro. Assim, ao consultar interfaces específicas posteriormente, você não precisará voltar a esta página com frequência.
title: Convenções comuns
keywords:
  - IA na borda
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_common_conventions
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_common_conventions/
---

# Convenções comuns

## Formato de resposta

### Endpoints de leitura

Os endpoints de leitura (GET) normalmente retornam o objeto de dados de negócio diretamente, sem um campo `code`. Por exemplo:

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10"
}
```

### Endpoints de operação

Os endpoints de operação (POST, PUT, DELETE) retornam um objeto contendo `code` e `message`:

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` indica sucesso. Um `code` diferente de zero indica um erro, e `message` fornece uma descrição.

### Endpoints atendidos pelo Nginx

Os endpoints de retransmissão de arquivos e armazenamento (`/api/v1/file`, `/storage/relay/...`) são atendidos internamente pelo Nginx. Eles **não** seguem a convenção `code`/`message` nem as regras de nomenclatura de campos por tipo. Para esses endpoints, verifique o código de status HTTP; as respostas de erro têm um corpo vazio, com detalhes no cabeçalho de resposta `X-Error`.

### Resposta de erro

Quando uma solicitação falha, o dispositivo retorna:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## Nomenclatura de campos

Os nomes dos campos JSON usam camelCase. A primeira letra indica o tipo de dado:

| Prefixo | Tipo | Exemplo |
|---|---|---|
| `i` | Inteiro | `iCpuUsage` |
| `f` | Ponto flutuante | `fTemperature` |
| `s` | Cadeia de caracteres | `sSerialNumber` |
| `b` | Booleano | `bRunning` |
| `l` | Lista | `lDetection` |
| `d` | Objeto | `dIpv4` |

## Construção de URLs

### Endpoints CGI

A maioria dos endpoints exige o caminho base CGI:

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<API_PATH>
```

### Endpoints de caminho direto

Alguns endpoints ignoram a camada CGI e são acessados diretamente:

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## Autenticação

Com poucas exceções (`/system/key`, `/system/login`, `/system/check`), todos os endpoints exigem o token no cabeçalho da solicitação:

```text
Cookie: token=<JWT_TOKEN>
```

Consulte [Autenticação](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_authentication) para saber como obter um token.

## Códigos de erro

Os códigos de erro são segmentados por módulo funcional:

| Prefixo | Módulo |
|---|---|
| `100xx` | Dispositivo e sistema |
| `200xx` | Visualização ao vivo |
| `300xx` | Gravação |
| `400xx` | Inferência de IA |
| `500xx` | Terminal e registros |

Códigos de erro comuns:

| Código | Descrição |
|---:|---|
| `10001` | Senha muito fraca |
| `10002` | Token expirado |
| `10003` | Já existe um download de firmware em andamento |
| `10004` | Número de porta fora do intervalo permitido |
| `10005` | Número de porta já em uso |

Consulte [Códigos de erro](https://wiki.seeedstudio.com/pt-br/recamera_pro_api_error_codes) para ver a lista completa.

## Perguntas e respostas

### Por que um endpoint de arquivo não retorna um campo de código?

Os endpoints de retransmissão de arquivos e armazenamento são atendidos pelo Nginx e usam códigos de status HTTP em vez da convenção `code`/`message`. Verifique o status HTTP e o cabeçalho de resposta `X-Error` para obter detalhes do erro.

### O que significa a primeira letra do nome de um campo?

Ela indica o tipo de valor: `i` inteiro, `f` ponto flutuante, `s` cadeia de caracteres, `b` booleano, `l` lista, `d` objeto (dicionário). Os nomes dos campos usam camelCase, por exemplo, `iCpuUsage`, `sSerialNumber`, `dIpv4`.

### Como exportar registros para o suporte

Se uma API apresentar um comportamento inesperado, colete os registros do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja habilitado no dispositivo (nas configurações de conexão da interface web ou por meio de `POST /system/ssh` com `{"bRunning": true}`) e, em seguida, compacte os registros no dispositivo:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Transfira o arquivo compactado para o seu computador:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Anote a versão do firmware e o modelo do dispositivo:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Envie o arquivo compactado de registros, uma descrição do problema (o que você fez / o que aconteceu / o que você esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar registros para o suporte](/pt-br/recamera_pro_qa/#coletar-registros-para-o-suporte) para conhecer outras maneiras de coletar registros.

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
