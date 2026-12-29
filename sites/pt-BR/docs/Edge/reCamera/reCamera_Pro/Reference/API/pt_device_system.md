---
description: Apresenta as APIs básicas dos equipamentos e sistemas.
title: Dispositivo e sistema
keywords:
  - IA na borda
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_device-and-system
sku: 10003420
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_device-and-system/
---

# Dispositivo e sistema

## Visão geral dos endpoints

| Método | Caminho | Finalidade |
|---|---|---|
| GET | `/system/device-info` | Obter o número de série do dispositivo, a versão do firmware e os modelos da placa do sensor e da placa base |
| GET | `/system/resource-info` | Obter o uso de CPU, NPU, memória e armazenamento |
| GET | `/system/time` | Obter a hora do sistema, o fuso horário e a configuração de NTP |
| PUT | `/system/time` | Definir a hora do sistema |
| GET | `/system/battery` | Obter o status da bateria |
| GET | `/system/check` | Verificar se é o primeiro acesso |
| GET | `/system/ssh` | Consultar o status de execução do SSH |
| POST | `/system/ssh` | Iniciar ou parar o SSH |
| GET | `/system/secure` | Consultar o status do HTTPS |
| POST | `/system/secure` | Ativar ou desativar o HTTPS |
| GET | `/system/adb` | Consultar o status do ADB |
| POST | `/system/adb` | Ativar ou desativar o ADB |
| POST | `/system/firmware-upgrade` | Iniciar uma atualização de firmware (envio local ou download pela rede) |
| GET | `/system/firmware-download-progress` | Consultar o progresso do download de firmware pela rede |
| POST | `/system/firmware-download-cancel` | Cancelar um download de firmware em andamento |
| GET | `/system/update-status` | Consultar se a atualização de firmware foi bem-sucedida |
| POST | `/system/recovery` | Reiniciar no modo de recuperação (somente atualização OTA) |
| GET | `/api/v1/device/serial-port` | Obter a configuração da porta serial (caminho direto, sem CGI) |
| POST | `/api/v1/device/serial-port` | Definir a configuração da porta serial (caminho direto, sem CGI) |
| GET | `/config/export` | Exportar a configuração do dispositivo |
| POST | `/config/upload` | Importar a configuração do dispositivo |
| POST | `/system/reboot` | Reiniciar o dispositivo |
| POST | `/system/factory-reset` | Restaurar as configurações de fábrica |

## Obter informações do dispositivo

```text
GET /system/device-info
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

| Campo | Descrição |
|---|---|
| `sSerialNumber` | Número de série do dispositivo |
| `sFirmwareVersion` | Versão do firmware |
| `sSensorModel` | Modelo da placa do sensor |
| `sBasePlateModel` | Modelo da placa base |

## Obter o status dos recursos do sistema

```text
GET /system/resource-info
```

Resposta:

```json
{
  "iCpuUsage": 12,
  "iNpuUsage": 69,
  "sMem": {
    "iMemTotal": 1.94,
    "iMemUsage": 33,
    "iMemUsed": 0.65
  },
  "sStorage": {
    "iStorageTotal": 11.29,
    "iStorageUsage": 37,
    "iStorageUsed": 4.22
  }
}
```

| Campo | Descrição |
|---|---|
| `iCpuUsage` | Porcentagem de uso da CPU |
| `iNpuUsage` | Porcentagem de uso da NPU |
| `sMem.iMemTotal` | Memória total |
| `sMem.iMemUsed` | Memória utilizada |
| `sMem.iMemUsage` | Porcentagem de uso da memória |
| `sStorage.iStorageTotal` | Armazenamento total |
| `sStorage.iStorageUsed` | Armazenamento utilizado |
| `sStorage.iStorageUsage` | Porcentagem de uso do armazenamento |

## Hora do sistema

### Obter a hora do sistema

```text
GET /system/time
```

Resposta:

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123",
    "status": 0
  },
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

| Campo | Descrição |
|---|---|
| `sMethod` | Fonte de hora, `ntp` ou `manual` |
| `dNtpConfig.sAddress` | Endereço do servidor NTP |
| `dNtpConfig.sPort` | Porta NTP |
| `dNtpConfig.status` | Status do NTP, `0` significa sucesso |
| `iTimestamp` | Carimbo de data e hora Unix em segundos |
| `sTimezone` | Cidade do fuso horário |
| `sTz` | Fuso horário, por exemplo, `UTC+8` |

### Definir a hora do sistema

```text
PUT /system/time
```

Corpo da solicitação no modo NTP:

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123"
  },
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

Corpo da solicitação no modo manual:

```json
{
  "sMethod": "manual",
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

Resposta:

```json
{
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

## Status da bateria

```text
GET /system/battery
```

Resposta:

```json
{
  "isAttached": true,
  "displaySteps": 0,
  "totalSteps": 5,
  "isCharging": false
}
```

| Campo | Descrição |
|---|---|
| `isAttached` | Indica se há uma bateria conectada |
| `displaySteps` | Etapas atuais do nível da bateria |
| `totalSteps` | Total de etapas do nível da bateria |
| `isCharging` | Indica se a bateria está carregando |

## Verificar o primeiro acesso

```text
GET /system/check
```

Resposta:

```json
{
  "bFirst": false
}
```

`bFirst=true` indica que o dispositivo está no fluxo de primeiro acesso e que a senha padrão deve ser alterada.

## SSH

### Consultar o status do SSH

```text
GET /system/ssh
```

Resposta:

```json
{
  "bRunning": true
}
```

### Iniciar ou parar o SSH

```text
POST /system/ssh
```

Corpo da solicitação:

```json
{
  "bRunning": true
}
```

| Campo | Descrição |
|---|---|
| `bRunning` | `true` para iniciar o SSH, `false` para parar |

## HTTPS

### Consultar o status do HTTPS

```text
GET /system/secure
```

Resposta:

```json
{
  "sEnable": true
}
```

### Ativar ou desativar o HTTPS

```text
POST /system/secure
```

Corpo da solicitação:

```json
{
  "sEnable": true
}
```

Resposta:

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

Após ativar o HTTPS, use `https://<DEVICE_IP>` para os acessos subsequentes.

## ADB

### Consultar o status do ADB

```text
GET /system/adb
```

Resposta:

```json
{
  "bEnable": true
}
```

### Ativar ou desativar o ADB

```text
POST /system/adb
```

Corpo da solicitação:

```json
{
  "bEnable": true
}
```

Resposta:

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

## Configuração da porta serial

Os endpoints da porta serial **não** passam pelo caminho base CGI. Eles são acessados diretamente e ainda exigem o token JWT no cabeçalho Cookie.

### Obter a configuração da porta serial

```text
GET /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
```

Resposta:

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

| Campo | Descrição |
|---|---|
| `iBaudrate` | Taxa de transmissão. Opções: `9600`, `19200`, `38400`, `57600`, `115200`, `230400`, `460800`, `500000`, `576000`, `921600` |
| `sParity` | Paridade, por exemplo, `N` (nenhuma) |
| `iStopbits` | Bits de parada |
| `iBytesize` | Bits de dados |

### Definir a configuração da porta serial

```text
POST /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

:::note
Para configuração (POST), as taxas de transmissão compatíveis são `115200`, `500000`, `1000000` e `1500000`.
:::

## Gerenciamento de firmware

### Atualização de firmware pela rede

Etapa 1 — solicite uma verificação ou download de firmware pela rede:

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "sReleaseURL": "http://github.com"
}
```

Resposta:

```json
{
  "code": 0,
  "iUpdateAvailable": true,
  "sCurrentVersion": "V1.0.0",
  "sLatestVersion": "V1.1.0",
  "sConfirmToken": "xxxxxxxxxx",
  "sUpdating": true
}
```

| Campo | Descrição |
|---|---|
| `iUpdateAvailable` | Indica se há uma atualização disponível |
| `sCurrentVersion` | Versão atual do firmware |
| `sLatestVersion` | Versão mais recente do firmware |
| `sConfirmToken` | Token de confirmação de curta duração para a próxima etapa |
| `sUpdating` | Indica se há uma atualização em andamento |

Etapa 2 — confirme a atualização remota com o token:

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "sConfirmToken": "xxxxxxxxxx"
}
```

Resposta:

```json
{
  "code": 0,
  "message": "success"
}
```

Se um download já estiver em andamento, o dispositivo retornará o código de erro `10003`.

### Progresso do download

```text
GET /system/firmware-download-progress
```

Resposta:

```json
{
  "iCurrent": 589431.0,
  "iPercent": 1,
  "sStatus": "downloading",
  "iTotal": 49219701.0
}
```

| Campo | Descrição |
|---|---|
| `iCurrent` | Bytes baixados até o momento |
| `iPercent` | Porcentagem de progresso do download |
| `sStatus` | `downloading` ou `idle` |
| `iTotal` | Total de bytes a baixar |

### Cancelar download

```text
POST /system/firmware-download-cancel
```

Resposta:

```json
{
  "code": 0,
  "message": "Download cancelled"
}
```

### Resultado da atualização

```text
GET /system/update-status
```

Resposta:

```json
{
  "sStatus": "success",
  "sCurrentVersion": "V1.0.5"
}
```

| Campo | Descrição |
|---|---|
| `sStatus` | Indica se a atualização foi bem-sucedida |
| `sCurrentVersion` | Versão atual do firmware após a atualização |

### Envio local de firmware (retomável)

Os envios locais usam `upload-type=resumable` e um fluxo em três etapas com divisão em blocos.

Etapa 1 — crie uma sessão de envio:

```text
POST /system/firmware-upgrade?upload-type=resumable
Content-Type: text/plain
Content-Length: 0
```

A resposta contém um cabeçalho `File-Id`, por exemplo, `File-Id: 123`.

Etapa 2 — envie o conteúdo do firmware em blocos (repita com intervalos progressivos até que todo o arquivo seja enviado):

```text
POST /system/firmware-upgrade?id=123
Content-Type: text/plain
Content-Range: bytes 0-524288

<firmware binary chunk>
```

Etapa 3 — conclua o envio, fornecendo o ID do arquivo e a soma de verificação MD5 do arquivo completo de firmware:

```text
POST /system/firmware-upgrade?start=123&md5sum=b3312af49a5d59a2533c973695a2267a
Content-Type: text/plain
```

Resposta:

```json
{
  "code": 0,
  "message": "success"
}
```

## Recuperação (somente OTA)

```text
POST /system/recovery
```

Reinicia o dispositivo no modo de recuperação. Este endpoint é reservado para o fluxo de atualização OTA e não retorna corpo de resposta. Não o chame durante a operação normal.

## Gerenciamento de configuração

### Exportar configuração

```text
GET /config/export
```

Resposta:

```json
{
  "size": 35116544,
  "url": "/download/config.tar"
}
```

| Campo | Descrição |
|---|---|
| `size` | Tamanho do arquivo de configuração |
| `url` | Caminho de download; adicione o IP do dispositivo no início para obter uma URL completa |

URL de download:

```text
http://<DEVICE_IP>/download/config.tar
```

### Importar configuração

```text
POST /config/upload
```

A importação da configuração substitui as configurações atuais do dispositivo. Primeiro, exporte a configuração atual como backup.

## Reinicialização

```text
POST /system/reboot
```

Resposta:

```json
{
  "code": 0,
  "message": "success"
}
```

O dispositivo será reiniciado e a conexão atual será perdida. Aguarde até que o dispositivo volte a ficar online antes de continuar.

## Restauração de fábrica

A restauração de fábrica exige confirmação em duas etapas.

Etapa 1:

```text
POST /system/factory-reset
```

Resposta:

```json
{
  "code": 0,
  "sConfirmToken": "adfagghvshf"
}
```

Etapa 2: envie o token de confirmação dentro do prazo de validade:

```text
POST /system/factory-reset
```

Corpo da solicitação:

```json
{
  "sConfirmToken": "adfagghvshf"
}
```

Resposta:

```json
{
  "code": 0,
  "message": "success"
}
```

A restauração de fábrica apaga toda a configuração do dispositivo. Certifique-se de ter um backup antes de prosseguir.

## Perguntas e respostas

### A atualização de firmware retorna o código 10003. O que devo fazer?

Já há um download de firmware em andamento. Consulte `GET /system/firmware-download-progress`; aguarde a conclusão ou cancele-o com `POST /system/firmware-download-cancel` antes de iniciar uma nova atualização.

### Como verifico se uma atualização de firmware foi bem-sucedida?

Após a reinicialização do dispositivo, chame `GET /system/update-status` e verifique `sStatus` e `sCurrentVersion`. Você também pode comparar `sFirmwareVersion` de `GET /system/device-info`.

### Por que /api/v1/device/serial-port retorna 404 sob /cgi-bin/entry.cgi?

Os endpoints da porta serial são caminhos diretos e não devem ter o prefixo `/cgi-bin/entry.cgi`. Chame `http://<DEVICE_IP>/api/v1/device/serial-port` com o cookie Token.

### Como exportar logs para o suporte

Se uma operação do sistema falhar inesperadamente, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja ativado (`POST /system/ssh` com `{"bRunning": true}` ou pela interface web) e, em seguida, compacte os logs no dispositivo:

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

Envie o arquivo de logs, uma descrição do problema (o que você fez / o que aconteceu / o que esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_qa/#coletar-logs-para-o-suporte) para conhecer outras maneiras de coletar logs.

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