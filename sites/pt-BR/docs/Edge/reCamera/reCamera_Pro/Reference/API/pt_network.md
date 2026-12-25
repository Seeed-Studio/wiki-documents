---
description: Apresenta as APIs básicas de rede.
title: Rede
keywords:
  - IA na borda
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_network
sku: 10003420
sidebar_position: 6
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_network/
---

# Rede

## Visão geral dos endpoints

| Método | Caminho | Finalidade |
|---|---|---|
| GET | `/network/lan` | Obter a configuração da rede com fio |
| PUT | `/network/lan` | Definir a configuração da rede com fio |
| GET | `/network/wlan` | Obter a configuração IPv4 da rede sem fio |
| PUT | `/network/wlan` | Definir a configuração IPv4 da rede sem fio |
| GET | `/network/wifi` | Obter informações da conexão Wi-Fi atual |
| GET | `/network/wifi-status` | Consultar o estado de ativação do Wi-Fi |
| POST | `/network/wifi-status?power=on/off` | Ativar ou desativar o Wi-Fi |
| GET | `/network/wifi-list` | Buscar redes Wi-Fi próximas |
| POST | `/network/wifi` | Conectar ao Wi-Fi |
| DELETE | `/network/wifi` | Desconectar ou esquecer uma rede Wi-Fi |
| POST | `/network/wifi-internet` | Verificar o acesso à Internet pelo Wi-Fi |
| GET | `/web/setting` | Consultar as configurações da API HTTP |
| POST | `/web/setting` | Definir as configurações da API HTTP |
| GET | `/ftp/setting` | Consultar as configurações do serviço FTP |
| POST | `/ftp/setting` | Definir as configurações do serviço FTP |

## Configuração de LAN e WLAN

### Obter configuração

```text
GET /network/lan
GET /network/wlan
```

Resposta:

```json
{
  "dIpv4": {
    "sV4Address": "192.168.7.200",
    "sV4Gateway": "192.168.6.2",
    "sV4Method": "static",
    "sV4Netmask": "255.255.254.0"
  },
  "dLink": {
    "bEnableMethod": true,
    "iPower": 1,
    "sAddress": "40:FD:F3:25:1A:8E",
    "sDNS1": "202.96.134.133",
    "sDNS2": "223.5.5.5",
    "sInterface": "wlan0",
    "sNicSpeed": "100baseT/Full"
  }
}
```

| Campo | Descrição |
|---|---|
| `dIpv4.sV4Address` | Endereço IPv4 |
| `dIpv4.sV4Gateway` | Gateway IPv4 |
| `dIpv4.sV4Method` | Método de atribuição de IP, `dhcp` ou `static` (manual) |
| `dIpv4.sV4Netmask` | Máscara de sub-rede IPv4 |
| `dLink.sDNS1` / `dLink.sDNS2` | Servidores DNS |
| `dLink.sAddress` | Endereço MAC |
| `dLink.sInterface` | Nome da interface de rede, por exemplo, `eth0` ou `wlan0` |
| `dLink.iPower` | Estado de ativação da interface |
| `dLink.sNicSpeed` | Velocidade da conexão, por exemplo, `100baseT/Full` |
| `dLink.bEnableMethod` | Indica se a configuração manual está habilitada |

### Definir configuração

```text
PUT /network/lan
PUT /network/wlan
```

POST também é aceito para esses endpoints.

Corpo da requisição:

```json
{
  "dIpv4": {
    "sV4Address": "192.168.1.123",
    "sV4Gateway": "192.168.1.1",
    "sV4Method": "dhcp",
    "sV4Netmask": "255.255.255.0"
  },
  "dLink": {
    "sDNS1": "8.8.8.8",
    "sDNS2": "8.8.4.4",
    "bEnableMethod": true
  }
}
```

Resposta:

```json
{
  "code": 0,
  "message": "SUCCESS TO SET IP",
  "sExpectedIp": "192.168.8.123",
  "sDnsPending": true
}
```

| Campo | Descrição |
|---|---|
| `sExpectedIp` | Endereço IP esperado ao mudar para DHCP; não está presente na configuração manual (estática) |
| `sDnsPending` | `true` significa que o DNS ainda não foi atribuído; aguarde e consulte novamente |

## Informações atuais do Wi-Fi

```text
GET /network/wifi
```

A estrutura da resposta é a mesma da configuração de LAN/WLAN.

## Ativação do Wi-Fi

### Consultar o estado de ativação do Wi-Fi

```text
GET /network/wifi-status
```

Resposta:

```json
{
  "iPower": 1,
  "iId": 1,
  "sType": "wifi"
}
```

| Campo | Descrição |
|---|---|
| `iPower` | Estado de ativação do Wi-Fi, `1` ativado, `0` desativado |
| `iId` | ID da interface |
| `sType` | Tipo de interface |

### Ativar ou desativar o Wi-Fi

```text
POST /network/wifi-status?power=on
POST /network/wifi-status?power=off
```

| Parâmetro | Valor | Descrição |
|---|---|---|
| `power` | `on`, `off` | Ativar ou desativar o Wi-Fi |

## Busca e conexão Wi-Fi

### Buscar redes Wi-Fi

```text
GET /network/wifi-list
```

Resposta:

```json
[
  {
    "sBssid": "58:b4:bb:93:b8:e3",
    "sSsid": "SEEED-MKT",
    "iFrequency": 5180,
    "iRssi": -44,
    "sFlags": "[WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]",
    "sConnected": true,
    "sReserved": true
  }
]
```

| Campo | Descrição |
|---|---|
| `sBssid` | BSSID do Wi-Fi, usado como identificador exclusivo para conexão |
| `sSsid` | Nome da rede Wi-Fi |
| `iFrequency` | Canal de frequência |
| `iRssi` | Intensidade do sinal |
| `sFlags` | Tipo de segurança |
| `sConnected` | Indica se está conectado no momento |
| `sReserved` | Indica se a senha está salva |

### Conectar ao Wi-Fi

```text
POST /network/wifi
```

Corpo da requisição:

```json
{
  "sSsid": "58:b4:bb:93:b8:e3",
  "sPassword": "your_wifi_password"
}
```

| Campo | Descrição |
|---|---|
| `sSsid` | Identificador exclusivo do Wi-Fi; use o valor de `sBssid` de `/network/wifi-list` |
| `sPassword` | Senha do Wi-Fi |

Resposta:

```json
{
  "code": 0,
  "message": ""
}
```

### Desconectar ou esquecer uma rede Wi-Fi

```text
DELETE /network/wifi?disconnect=<ssid>
DELETE /network/wifi?Ignore=<ssid>
```

| Parâmetro | Descrição |
|---|---|
| `disconnect` | Desconectar da rede Wi-Fi especificada |
| `Ignore` | Esquecer a rede Wi-Fi especificada |

Resposta:

```json
{
  "code": 0,
  "message": "",
  "status": 0
}
```

| `status` | Descrição |
|---:|---|
| `0` | Sucesso |
| `-1` | Tempo limite esgotado |
| `-2` | Senha incorreta |

## Conectividade com a Internet via Wi-Fi

Verifique se o dispositivo consegue acessar a Internet pela conexão Wi-Fi atual:

```text
POST /network/wifi-internet
```

Resposta:

```json
{
  "code": 0,
  "iAgeSec": 0,
  "sDetail": "223.5.5.5:53",
  "sState": "reachable"
}
```

| Campo | Descrição |
|---|---|
| `iAgeSec` | Tempo decorrido desde o resultado da verificação de conectividade, em segundos |
| `sDetail` | Detalhes da verificação, por exemplo, o servidor DNS usado |
| `sState` | Estado da conectividade, por exemplo, `reachable` |

## Configurações da API HTTP

### Consultar configurações

```text
GET /web/setting
```

Resposta:

```json
{
  "sEnable": true,
  "sApiKey": "M8RZVF3hXrVDk*%2%LlN*^7nuCRHPiIT"
}
```

| Campo | Descrição |
|---|---|
| `sEnable` | Indica se a API HTTP está habilitada |
| `sApiKey` | Chave da API |

### Definir configurações

```text
POST /web/setting
```

Corpo da requisição:

```json
{
  "sEnable": true,
  "sApiKey": "your_api_key"
}
```

## Configurações do serviço FTP

### Consultar configurações

```text
GET /ftp/setting
```

Resposta:

```json
{
  "sEnable": false,
  "sFtpPassword": "Seeed123.",
  "sFtpPort": "21",
  "sFtpUser": "ftpuser"
}
```

| Campo | Descrição |
|---|---|
| `sEnable` | Indica se o serviço FTP está habilitado |
| `sFtpPort` | Porta FTP |
| `sFtpUser` | Nome de usuário FTP |
| `sFtpPassword` | Senha FTP |

### Definir configurações

```text
POST /ftp/setting
```

Corpo da requisição:

```json
{
  "sEnable": true,
  "sFtpPort": "21",
  "sFtpUser": "ftpuser",
  "sFtpPassword": "StrongPassword123!"
}
```


## Multicast

```text
GET /network/muticast
```

:::note
Este endpoint está listado na tabela de APIs do dispositivo. Se o firmware atual não oferecer suporte a ele, o dispositivo poderá retornar uma resposta 404 ou de API não encontrada.
:::

Códigos de erro:

| Código | Descrição |
|---:|---|
| `10001` | Senha FTP muito fraca |
| `10004` | Porta FTP fora do intervalo permitido |
| `10005` | Porta FTP já em uso |

## Perguntas e respostas

### Não consigo acessar o dispositivo após alterar as configurações de rede. O que devo fazer?

O endereço IP pode ter mudado. Ao mudar para DHCP, verifique `sExpectedIp` na resposta e aguarde até que `sDnsPending` seja resolvido. Em seguida, consulte `GET /network/lan` ou `GET /network/wifi` pelo novo endereço. Se não conseguir localizar o dispositivo, recupere o acesso por uma conexão de rede direta ou pelo endereço padrão do ponto de acesso `192.168.42.1`.

### O Wi-Fi conecta, mas não há acesso à Internet. Como posso verificar?

Chame `POST /network/wifi-internet` e examine `sState`. Se não for `reachable`, verifique o roteador de acesso à Internet, as configurações de DNS (`dLink.sDNS1` / `sDNS2`) e a intensidade do sinal (`iRssi` de `/network/wifi-list`).

### Como exportar registros para o suporte

Se um problema de rede persistir, colete os registros do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja habilitado (nas configurações de conexão da interface web ou por meio de `POST /system/ssh` com `{"bRunning": true}`) e compacte os registros no dispositivo:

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

Envie o arquivo compactado de registros, uma descrição do problema (o que você fez / o que aconteceu / o que esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar registros para o suporte](/pt-br/recamera_pro_collect_logs/) para conhecer outras maneiras de coletar registros.

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diversas formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>