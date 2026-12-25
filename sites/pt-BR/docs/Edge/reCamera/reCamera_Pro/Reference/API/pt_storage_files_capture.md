---
description: Referência para o gerenciamento de slots de armazenamento da reCamera Pro, acesso a arquivos pelo mecanismo de retransmissão e pela API básica de arquivos, e endpoints HTTP de captura manual (foto/vídeo).
title: Armazenamento, arquivos e captura
keywords:
  - IA na borda
  - reCamera Pro
  - API
  - armazenamento
  - captura
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_storage-files-capture
sku: 10003420
sidebar_position: 7
last_update:
  date: 12/25/2026
  author: Rick
createdAt: '2026-12-25'
updatedAt: '2026-12-25'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_storage-files-capture/
---

# Armazenamento, arquivos e captura

Esta página aborda três grupos relacionados de endpoints:

- **APIs de armazenamento** — selecione e configure o slot de armazenamento (cartão SD / partição interna), consulte os estados dos slots e execute operações de armazenamento, como formatação, liberação de espaço, ejeção, remoção de arquivos e retransmissão.
- **APIs de arquivos** — liste e baixe arquivos de gravação pelo diretório temporário de retransmissão ou obtenha/exclua arquivos individuais pela API básica de arquivos.
- **Captura HTTP** — capture manualmente clipes de vídeo ou fotos, independentemente do sistema de gravação baseado em regras.

Salvo indicação em contrário, os endpoints usam o caminho base CGI `http://<DEVICE_IP>/cgi-bin/entry.cgi` e exigem o cookie de token (consulte [Autenticação](/pt-br/recamera_pro_api_authentication/)).

## Visão geral dos endpoints

| Método | Caminho | Finalidade |
|---|---|---|
| GET | `/record/storage/config` | Consultar a configuração do slot de armazenamento de destino |
| POST | `/record/storage/config` | Selecionar/configurar o slot de armazenamento a ser habilitado |
| GET | `/record/storage/status` | Consultar o estado de todos os slots de armazenamento |
| POST | `/record/storage/control` | Executar operações de armazenamento (formatar, liberar espaço, ejetar, remover arquivos, configurar, retransmitir) |
| GET | `/storage/relay/<relay_uuid>` | Listar arquivos em um diretório de retransmissão (caminho direto, indexação automática do Nginx) |
| GET | `/storage/relay/<relay_uuid>/<file_path>` | Baixar um arquivo por retransmissão (caminho direto) |
| GET | `/api/v1/file?path=...` | Obter um único arquivo (caminho direto) |
| DELETE | `/api/v1/file?path=...` | Excluir um único arquivo (caminho direto) |
| GET | `/record/capture/status` | Consultar o status da captura manual |
| POST | `/record/capture/start` | Iniciar uma captura manual (MP4 / JPG / RAW) |
| POST | `/record/capture/stop` | Interromper a captura de vídeo ativa |

## Configuração de armazenamento

### Consultar configuração

```text
GET /record/storage/config
```

Resposta:

```json
{
  "dSelectSlotToEnable": {
    "sByDevPath": "/dev/sda1",
    "sByUUID": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

### Definir configuração

```text
POST /record/storage/config
Content-Type: application/json
```

Corpo da solicitação (mesma estrutura da resposta GET). Defina `dSelectSlotToEnable` como `null` para desabilitar o slot atualmente habilitado.

| Campo | Descrição |
|---|---|
| `sByDevPath` | Filtro de caminho do dispositivo para o slot a ser habilitado; uma string vazia ignora este filtro |
| `sByUUID` | Filtro de UUID para o slot a ser habilitado; uma string vazia ignora este filtro |

:::note
- `sByDevPath` e `sByUUID` não podem estar ambos vazios. Para partições internas (`bInternal=true` no status de armazenamento), prefira filtrar pelo caminho do dispositivo, pois o UUID pode mudar após uma atualização da partição do sistema. Para armazenamento removível, prefira filtrar pelo UUID.
- Você pode configurar um slot que não esteja presente no momento; quando um dispositivo correspondente for inserido, o backend o inicializará automaticamente.
- Esta é uma operação de **configuração assíncrona**: o sucesso significa apenas que a configuração foi validada e salva. A habilitação efetiva do slot é determinada por `bEnabled` no status de armazenamento. Consulte `/record/storage/status` periodicamente para acompanhar a mudança (geralmente em até 30 segundos). Uma mudança malsucedida não é revertida automaticamente.
- Habilitar um slot não formata o dispositivo. Se o slot não estiver formatado ou usar um sistema de arquivos não compatível, execute primeiro a operação de formatação (com confirmação do usuário).
:::

## Status de armazenamento

```text
GET /record/storage/status
```

Resposta (resumida; uma entrada por slot em `lSlots`):

```json
{
  "lSlots": [
    {
      "sDevPath": "/dev/sda1",
      "sMountPath": "/mnt/sda1",
      "bRemovable": true,
      "bInternal": false,
      "sLabel": "MyDrive",
      "sUUID": "550e8400-e29b-41d4-a716-446655440000",
      "sType": "ext4",
      "bSelected": true,
      "bEnabled": true,
      "bDirty": false,
      "bSyncing": false,
      "bWriting": false,
      "bRotating": false,
      "eState": 8,
      "sState": "READY",
      "iStatsSizeBytes": 1000000000,
      "iStatsFreeBytes": 500000000,
      "iQuotaMinimumRecommendBytes": 200000000,
      "iQuotaPreservedBytes": 0,
      "iQuotaUsedBytes": 10000000,
      "iQuotaLimitBytes": 100000000,
      "bQuotaRotate": true
    }
  ],
  "sDataDirPath": "DCIM/100RECAM"
}
```

| Campo | Descrição |
|---|---|
| `sDevPath` | Caminho do dispositivo da partição/volume (usado como `sSlotDevPath` nas operações de controle) |
| `sMountPath` | Caminho de montagem; nunca está vazio, mas o ponto de montagem pode não existir enquanto `eState < MOUNTED` |
| `bRemovable` | Indica se a mídia pode ser separada do leitor/unidade |
| `bInternal` | Indica se esta é uma partição interna |
| `sLabel` / `sUUID` / `sType` | Rótulo do volume, UUID e tipo de sistema de arquivos (`null` se indisponível ou não formatado) |
| `bSelected` | O slot está selecionado para habilitação (se `bSelected=true`, mas `bEnabled=false`, a habilitação está em andamento) |
| `bEnabled` | O slot está habilitado |
| `bDirty` | Indicador de sistema de arquivos inconsistente (`null` = não verificado); sugira reparo/formatação em um computador |
| `bSyncing` | Sincronização do índice em andamento (por exemplo, após arquivos terem sido excluídos por outros meios) |
| `bWriting` | Tarefas de gravação ativas (gravação de vídeo, gravação de imagens) |
| `bRotating` | Recuperação de espaço (rotação) em andamento |
| `eState` / `sState` | Enumeração / string do estado do slot, consulte a tabela abaixo |
| `iStatsSizeBytes` / `iStatsFreeBytes` | Total de bytes / bytes livres da partição (impreciso enquanto `eState < MOUNTED`) |
| `iQuotaMinimumRecommendBytes` | Cota mínima recomendada; valores menores podem prejudicar a funcionalidade |
| `iQuotaPreservedBytes` | Espaço reservado para o sistema; a cota além de `size - preserved` pode não ser totalmente utilizável |
| `iQuotaUsedBytes` | Bytes usados dentro da cota (`null` enquanto `eState < CONFIGURED`) |
| `iQuotaLimitBytes` | Limite de cota configurado em bytes; `0` = ilimitado |
| `bQuotaRotate` | Indica se a sobrescrita circular (exclusão dos arquivos mais antigos quando cheio) está habilitada |
| `sDataDirPath` | Diretório de dados de gravação relativo ao caminho de montagem (por exemplo, `/mnt/sda1/DCIM/100RECAM`); avise aos usuários que esse diretório pode ser sobrescrito ou excluído ao habilitar um slot |

Estados do slot (`eState` / `sState`):

| Valor | Estado | Significado |
|---:|---|---|
| `-1` | `ERROR` | Erro |
| `1` | `NOT_FORMATTED_OR_FORMAT_UNSUPPORTED` | Não formatado ou sistema de arquivos não compatível |
| `2` | `FORMATTING` | Formatação em andamento |
| `3` | `NOT_MOUNTED` | Formatado, mas não montado |
| `4` | `FILESYSTEM_CHECKING` | Verificação do sistema de arquivos em andamento |
| `5` | `MOUNTED` | Montado |
| `6` | `CONFIGURED` | Configurado (as configurações de cota entram em vigor a partir deste estado) |
| `7` | `INDEXING` | Indexando arquivos |
| `8` | `READY` | Pronto para uso |
| `9` | `SATURATED` | Cota ou espaço físico esgotado; não é possível realizar novas gravações |

:::note
- O status de armazenamento é dinâmico; consulte-o periodicamente.
- Apenas um slot pode ser habilitado por vez; habilitar um novo slot desabilita automaticamente o anterior.
- As configurações de limite de cota e rotação são armazenadas por slot e só entram em vigor em `CONFIGURED` ou em estados posteriores.
- Evite modificar arquivos diretamente no diretório de dados de gravação de um slot habilitado (especialmente em massa); use a API de controle de armazenamento para exclusões.
- No firmware atual, cartões SD exFAT são informados como não formatados/não compatíveis devido a uma limitação do kernel; a formatação os converte para FAT32 (vFAT).
:::

## Controle de armazenamento

```text
POST /record/storage/control
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "sTask": "SYNC",
  "sAction": "FREE_UP",
  "sSlotDevPath": "/dev/sda1",
  "dSlotConfig": {
    "iQuotaLimitBytes": 1073741824,
    "bQuotaRotate": true
  },
  "lFilesOrDirectoriesToRemove": [
    "DCIM/20251016/event.mp4"
  ]
}
```

| Campo | Descrição |
|---|---|
| `sTask` | Modo de tarefa opcional: `SYNC` (padrão), `ASYNC_SUBMIT`, `ASYNC_STATUS`, `ASYNC_CANCEL` |
| `sAction` | Operação: `FORMAT`, `FREE_UP`, `EJECT`, `REMOVE_FILES_OR_DIRECTORIES`, `CONFIG`, `RELAY`, `RELAY_STATUS`, `UNRELAY` |
| `sSlotDevPath` | Caminho do dispositivo do slot de destino (obrigatório para todas as ações) |
| `sTaskUID` | Filtro opcional para `ASYNC_STATUS` / `ASYNC_CANCEL` |
| `dSlotConfig` | Obrigatório apenas para `CONFIG` síncrono: limite de cota em bytes (`-1` = ilimitado) e opção de rotação |
| `lFilesOrDirectoriesToRemove` | Obrigatório apenas para `REMOVE_FILES_OR_DIRECTORIES` com `SYNC` / `ASYNC_SUBMIT`: caminhos relativos dos arquivos/diretórios a remover |

Regras do modo de tarefa:

- Os modos `ASYNC_*` são compatíveis apenas com `FORMAT`, `FREE_UP`, `EJECT` e `REMOVE_FILES_OR_DIRECTORIES`.
- `CONFIG`, `RELAY`, `RELAY_STATUS` e `UNRELAY` são apenas síncronos.
- `RELAY` exige que o estado do slot seja `CONFIGURED` ou posterior.
- Apenas uma tarefa assíncrona é executada globalmente; a fila comporta até 6 tarefas pendentes, e 3 tarefas concluídas são mantidas por `{sAction, sSlotDevPath}`.
- `FORMAT` e `EJECT` só podem ser cancelados enquanto estiverem na fila; `FREE_UP` e `REMOVE_FILES_OR_DIRECTORIES` também podem ser cancelados durante a execução. Um cancelamento aceito informa primeiro `CANCEL_REQUESTED`; o estado final `CANCELED` aparece em uma consulta posterior de `ASYNC_STATUS`.

### Resposta síncrona (RELAY / RELAY_STATUS)

```json
{
  "dRelayStatus": {
    "iRelayTimeoutRemain": 25,
    "iRelayTimeout": 300,
    "sRelayDirectory": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

| Campo | Descrição |
|---|---|
| `iRelayTimeoutRemain` | Segundos restantes até a expiração da retransmissão |
| `iRelayTimeout` | Tempo limite total da retransmissão em segundos (padrão: 300) |
| `sRelayDirectory` | Nome do diretório de retransmissão (o `<relay_uuid>` usado nas URLs dos arquivos) |

### Resposta de envio assíncrono

```json
{
  "sUID": "0-12345678901234567890",
  "iCreatedTimestamp": 1776353445000,
  "iUpdatedTimestamp": 1776353445000,
  "sAction": "FREE_UP",
  "sDevPath": "/dev/sda1",
  "sStatus": "QUEUED",
  "bDone": false,
  "bCancelable": true,
  "iProgressPercent": 0,
  "dResult": {}
}
```

Valores de `sStatus`: `QUEUED`, `RUNNING`, `SUCCEEDED`, `FAILED`, `CANCEL_REQUESTED`, `CANCELED`. `bDone=true` para estados finais (`SUCCEEDED`, `FAILED`, `CANCELED`).

### Resposta de status assíncrono

`ASYNC_STATUS` retorna `lTasks`, um array de objetos de tarefa com os mesmos campos acima, além de:

| Campo | Descrição |
|---|---|
| `dResult` | Detalhes específicos da ação, por exemplo, para operações de arquivo: `sFileOpsType` (`FREE_UP`/`REMOVE`), `iRequestedCount`, `iProcessedCount`, `iSuccessCount`, `iFailedCount`, `iCode`, `sMessage` |
| `iQueuePosition` | `0` = em execução, `1..N` = na fila, `null` = concluída |

Se nenhuma tarefa corresponder, `lTasks` será omitido e a resposta poderá ser apenas `{ "code": 0 }`. Da mesma forma, `ASYNC_CANCEL` retorna `lCancelledTasks`.

## Acesso a arquivos via retransmissão

O mecanismo de retransmissão expõe um diretório temporário (link simbólico) de um slot de armazenamento habilitado por meio do Nginx. Esses caminhos **não** passam pelo CGI, e as respostas seguem as convenções do Nginx (verifique os códigos de status HTTP, não `code`/`message`).

1. Solicite `RELAY` pelo controle de armazenamento; o UUID é retornado em `dRelayStatus.sRelayDirectory` (também visível em `RelayStatus` no status do armazenamento).
2. Acesse os arquivos em `/storage/relay/<relay_uuid>`.
3. A retransmissão expira após um período de inatividade (300 segundos por padrão; o tempo restante/total é informado em `dRelayStatus`). Solicitar `RELAY` novamente reinicia o prazo; `UNRELAY` encerra a retransmissão explicitamente.

### Listar arquivos

```text
GET /storage/relay/<relay_uuid>
GET /storage/relay/<relay_uuid>/<subdirectory>
```

Resposta (JSON de indexação automática do Nginx):

```json
[
  {
    "name": "2025-10-16",
    "type": "directory",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  },
  {
    "name": "2025-10-16 11-23-21 12345.mp4",
    "type": "file",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  }
]
```

`type` é um dos seguintes valores: `directory`, `file`, `other` (consulte a documentação do módulo de indexação automática do Nginx).

### Baixar um arquivo

```text
GET /storage/relay/<relay_uuid>/<file_path>
```

A resposta é o fluxo binário do arquivo com `Content-Type: video/mp4` (ou `image/jpeg` para imagens). O status é `200`, ou `206` para solicitações de intervalo. Você pode enviar `Range: bytes=0-1023` para obter apenas o início de um vídeo (útil para miniaturas); consulte a documentação de `ngx_http_mp4_module` para obter detalhes.

:::tip Miniaturas de vídeo
As miniaturas geradas previamente seguem o mapeamento `/path/to/video.mp4` → `/path/to/.thumb/video.mp4.thumb.jpg`. Solicitar a miniatura primeiro reduz significativamente o tempo de carregamento. Uma miniatura pode não existir, portanto, sempre implemente uma alternativa que use o próprio vídeo.
:::

## API básica de arquivos

Endpoints de caminho direto para obter ou excluir um único arquivo. A autenticação usa o cookie de token JWT. Os erros retornam um corpo vazio com detalhes no cabeçalho de resposta `X-Error`.

### Obter um arquivo

```text
GET /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

| Parâmetro | Tipo | Descrição |
|---|---|---|
| `path` | string | Obrigatório. Caminho absoluto que começa com `/mnt` (restrição de segurança) |

Cabeçalho opcional: `Range: bytes=start-end` para conteúdo parcial.

Cabeçalhos de resposta comuns:

- `Content-Type` inferido a partir da extensão: `.jpg/.jpeg` → `image/jpeg`, `.png` → `image/png`, `.gif` → `image/gif`, `.mp4` → `video/mp4`, `.json` → `application/json`, `.txt` → `text/plain`, outras → `application/octet-stream`
- `Accept-Ranges: bytes`, `Content-Length` e `Content-Range` (em respostas `206`)

### Excluir um arquivo

```text
DELETE /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

Retorna HTTP `204` ou `200` em caso de sucesso. `path` tem a mesma restrição de `/mnt`.

:::caution
Para arquivos dentro do diretório de dados de gravação de um slot de armazenamento habilitado, prefira `REMOVE_FILES_OR_DIRECTORIES` pela API de controle de armazenamento para manter a consistência do índice de armazenamento.
:::

## Captura HTTP

Os endpoints de captura manual passam pelo CGI e são implementados no IPC. Eles permitem a captura de fotos e vídeos independentemente do sistema de gravação baseado em regras. Todas as operações de captura são **assíncronas**: uma resposta bem-sucedida significa apenas que o evento de captura foi criado (ou que a solicitação de parada foi aceita); acompanhe o progresso pelo endpoint de status.

### Consultar o status da captura

```text
GET /record/capture/status
```

Resposta:

```json
{
  "dLastCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "WRITING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  },
  "bReadyToStartNew": true,
  "bStopRequested": false
}
```

| Campo | Descrição |
|---|---|
| `dLastCapture` | Captura ativa, se estiver em andamento; caso contrário, a última captura concluída; `null` se não houver nenhuma |
| `dLastCapture.sID` | ID exclusivo do evento de captura |
| `dLastCapture.sOutputDirectory` | Caminho do diretório de saída |
| `dLastCapture.sFormat` | Formato de captura: `MP4`, `JPG` ou `RAW` |
| `dLastCapture.iVideoLengthSeconds` | Presente apenas para capturas de vídeo com duração finita |
| `dLastCapture.sStatus` | Status do evento de gravação: `PENDING`, `WRITING`, `COMPLETED`, `FAILED`, `INTERRUPTED`, `CANCELED`, `UNKNOWN` |
| `dLastCapture.iTimestamp` | Timestamp Unix em milissegundos |
| `dLastCapture.sFileName` | Nome do arquivo gerado |
| `bReadyToStartNew` | Indica se uma nova captura pode ser iniciada (`false` enquanto uma captura estiver ativa) |
| `bStopRequested` | Indica se há uma solicitação de parada pendente |

### Iniciar uma captura

```text
POST /record/capture/start
Content-Type: application/json
```

Corpo da solicitação:

```json
{
  "sOutput": "/mnt/sdcard/DCIM/20260114",
  "sFormat": "MP4",
  "iVideoLengthSeconds": 60
}
```

| Campo | Descrição |
|---|---|
| `sOutput` | Caminho absoluto obrigatório e não vazio dentro de `/mnt`. Um diretório ou um caminho completo de arquivo |
| `sFormat` | `MP4` (vídeo), `JPG` (imagem) ou `RAW` (imagem) |
| `iVideoLengthSeconds` | Duração opcional do vídeo em segundos; omita para gravação contínua (interrompa manualmente) |

Resposta:

```json
{
  "dCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "PENDING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  }
}
```

Regras para o caminho de saída:

- Se `sOutput` for um diretório, o arquivo será nomeado automaticamente como `Capture YYYY-MM-DD HH.MM.SS XXXX.XXX`. Os diretórios ausentes são criados; os arquivos existentes são sobrescritos.
- Se `sOutput` terminar com uma extensão correspondente ao formato de captura (por exemplo, `.mp4` para `MP4`), ele será tratado como um caminho de arquivo; os diretórios superiores serão criados se necessário, e um arquivo existente será sobrescrito. Caso contrário, o caminho será tratado como um diretório.
- É altamente desaconselhável armazenar capturas dentro do diretório de dados de gravação baseada em regras.
- Com `iVideoLengthSeconds` definido, a gravação para automaticamente ao atingir essa duração (a espera pelo próximo quadro I conta para a duração). Durações muito curtas podem produzir vídeos em branco.

### Parar uma captura

```text
POST /record/capture/stop
```

- Válido apenas para capturas de vídeo (`MP4`); também encerra antecipadamente uma captura com duração limitada.
- Só é bem-sucedido quando há uma captura ativa e nenhuma solicitação de parada pendente.
- Assíncrono: consulte `/record/capture/status` periodicamente até que a captura informe um estado final.

## Perguntas e respostas

### Por que a URL de retransmissão retorna 404 ou para de funcionar?

O diretório de retransmissão é temporário e expira após um período de inatividade (300 segundos por padrão). Solicite `RELAY` novamente por `/record/storage/control` para renovar o prazo e verifique `iRelayTimeoutRemain` em `dRelayStatus`. Verifique também se o estado do slot é `CONFIGURED` ou superior.

### A captura foi iniciada com sucesso, mas nenhum arquivo aparece. O que devo verificar?

A captura é assíncrona. Consulte `GET /record/capture/status` periodicamente e verifique `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Verifique se `sOutput` é um caminho absoluto dentro de `/mnt` e se o slot de armazenamento está em `READY` com cota disponível. Valores muito baixos de `iVideoLengthSeconds` podem produzir vídeos em branco.

### Por que /api/v1/file retorna um corpo de erro vazio?

A API básica de arquivos é fornecida pelo Nginx: os erros têm um corpo vazio com detalhes no cabeçalho de resposta `X-Error`. Verifique o código de status HTTP e esse cabeçalho. O `path` deve ser um caminho absoluto que comece com `/mnt`.

### Como exportar logs para o suporte

Se as operações de armazenamento ou captura continuarem falhando, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja habilitado no dispositivo (nas configurações de conexão da interface web ou por `POST /system/ssh` com `{"bRunning": true}`) e, em seguida, compacte os logs no dispositivo:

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

Envie o arquivo compactado de logs, uma descrição do problema (o que você fez / o que aconteceu / o que você esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_collect_logs/) para conhecer outras maneiras de coletar logs.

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
