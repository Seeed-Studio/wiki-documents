---
description: Diagnostique e corrija falhas comuns da API Web da reCamera Pro — erros de login, expiração de token, alterações de rede, certificados HTTPS e problemas de caminho da API.
title: Solução de problemas em chamadas de API
keywords:
  - IA na borda
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_faq
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/25/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_api_faq/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# Solução de problemas em chamadas de API

## Login

### O login retorna iStatus=-1. O que devo fazer?

A senha está incorreta. Verifique se o nome de usuário e a senha estão corretos. O nome de usuário padrão é `admin`.

### O login retorna iStatus=-3. O que devo fazer?

Tentativas de login malsucedidas repetidas acionaram um bloqueio baseado em IP. Aguarde `sWaittime` segundos para que o bloqueio expire e tente novamente.

### O login é bem-sucedido, mas as chamadas de API subsequentes retornam 401. O que devo fazer?

O token está ausente ou expirou. Certifique-se de que o cabeçalho da solicitação inclua `Cookie: token=<JWT_TOKEN>` e de que o token não tenha excedido seu prazo de validade de 24 horas. Se tiver expirado, faça login novamente.

### Por quanto tempo o token é válido?

Por padrão, o token é válido por 24 horas (`Max-Age=86400`). Após a expiração, faça login novamente para obter um novo.

## Rede

### O dispositivo fica inacessível após a alteração das configurações de rede. O que devo fazer?

Alterar o endereço IP, o gateway ou os parâmetros de Wi-Fi pode fazer com que o endereço do dispositivo mude. Acesse o dispositivo pelo novo endereço ou recupere o acesso por meio de uma conexão de rede direta.

### Qual é a diferença entre /network/wlan e /network/wifi?

`/network/wlan` é usado para a configuração IPv4 sem fio (endereço, gateway, máscara, DNS). `/network/wifi` é usado para informações sobre a conexão Wi-Fi atual, conexão e desconexão.

### O que devo inserir em sSsid ao me conectar ao Wi-Fi?

`sSsid` é o identificador exclusivo da rede Wi-Fi. Primeiro, chame `/network/wifi-list` e, em seguida, use o valor de `sBssid` da lista para se conectar.

## HTTPS

### O navegador avisa sobre um certificado não confiável ao acessar via HTTPS. O que devo fazer?

O dispositivo usa um certificado autoassinado. Para testes locais, você pode prosseguir apesar do aviso. Para implantação em produção, instale um certificado confiável.

### Não consigo acessar o dispositivo via HTTP após ativar o HTTPS. O que devo fazer?

Após ativar o HTTPS, use `https://<DEVICE_IP>` para todos os acessos subsequentes.

## Caminhos da API

### Por que alguns caminhos começam com /api/v1/ e outros com /cgi-bin/?

A maioria dos endpoints exige o caminho base CGI `/cgi-bin/entry.cgi`. Os endpoints de porta serial (`/api/v1/device/serial-port`), arquivo básico (`/api/v1/file`) e retransmissão de armazenamento (`/storage/relay/...`) são caminhos diretos que ignoram a camada CGI.

### Por que um endpoint retorna 404?

A versão atual do firmware pode não implementar esse endpoint, ou o caminho pode ter sido construído incorretamente. Verifique se o caminho precisa de `/cgi-bin/entry.cgi` e confira a versão do firmware.

## Armazenamento e captura

### Minha URL /storage/relay/... parou de funcionar. Por quê?

Os diretórios de retransmissão são temporários e expiram após um período de inatividade (300 segundos por padrão). Solicite `RELAY` novamente via `POST /record/storage/control` para renovar o tempo limite e verifique `iRelayTimeoutRemain` em `dRelayStatus`. O slot deve estar no estado `CONFIGURED` ou superior.

### O início da captura retornou sucesso, mas o arquivo está ausente. O que devo verificar?

A captura é assíncrona. Consulte `GET /record/capture/status` periodicamente e acompanhe `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Certifique-se de que `sOutput` seja um caminho absoluto dentro de `/mnt` e que o slot de armazenamento esteja em `READY`.

### A atualização de firmware retorna o código 10003. O que devo fazer?

Um download de firmware já está em andamento. Consulte `GET /system/firmware-download-progress`, aguarde a conclusão ou cancele-o com `POST /system/firmware-download-cancel`.

## Exportação de logs

### Como exportar logs para o suporte

Se as etapas acima não resolverem o problema, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja ativado no dispositivo (nas configurações de conexão da interface Web ou por meio de `POST /system/ssh` com `{"bRunning": true}`) e, em seguida, compacte os logs no dispositivo:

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

Envie o arquivo compactado de logs, uma descrição do problema (o que você fez / o que aconteceu / o que esperava) e o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_collect_logs/) para conhecer outras maneiras de coletar logs, incluindo o download do log do sistema pela interface Web.

Para obter a lista completa de códigos de status de resposta, consulte [Códigos de erro da API](/pt-br/recamera_pro_api_error_codes/). Para informações gerais sobre o uso da API, comece pela [Introdução à API](/pt-br/recamera_pro_api_introduction/).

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
