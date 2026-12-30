---
description: Perguntas frequentes sobre a reCamera Pro — reinicialização do sistema, atualização de firmware, driver USB NCM, Wi-Fi, download do SDK, substituição da lente, configuração de IP estático, conversão de modelos, arquivos 3D/CAD e transmissão RTSP.
title: Perguntas frequentes sobre a reCamera Pro
sidebar_label: Perguntas e respostas
keywords:
  - reCamera
  - reCamera Pro
  - Perguntas frequentes
  - Perguntas e respostas
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
aliases:
  - /recamera_pro_faqs
  - /recamera_pro_collect_logs
  - /recamera_pro_api_faq
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_qa/
---

# Perguntas frequentes sobre a reCamera Pro

Perguntas frequentes sobre a reCamera Pro. Se sua pergunta não estiver aqui, consulte [Coletar logs e entrar em contato com o suporte](#coletar-logs--entrar-em-contato-com-o-suporte) no final desta página.

## Perguntas frequentes

### 1. Como reinicio o dispositivo?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_pro_firmware_update/#restart-the-system

### 2. Como atualizo o firmware?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_pro_firmware_update/#update-the-firmware

### 3. O que devo fazer se o driver NCM não for reconhecido?

Primeiro, verifique se o firmware foi atualizado para a versão mais recente. Se ainda não funcionar, consulte https://wiki.seeedstudio.com/pt-br/recamera_network_connection/#usb-net-setup

### 4. Por que não consigo me conectar ao Wi-Fi?

Verifique se a versão do firmware já é a mais recente. Se o problema persistir, entre em contato conosco para obter atendimento pós-venda.

### 5. Onde posso obter o SDK?

O link do SDK está aqui: https://wiki.seeedstudio.com/pt-br/recamera_pro_bsp_download/

### 6. Posso substituir a lente?

Sim. A reCamera Pro foi projetada com uma lente substituível. O painel frontal da lente é magnético — remova a tampa frontal e gire a lente para substituí-la.

### 7. Como configuro um IP estático?

<details>
<summary>Mostrar a solução</summary>

1. Abra um navegador e digite o endereço IP atual da câmera na barra de endereços. (Se não souber o endereço, conecte a câmera ao computador com um cabo USB e digite `192.168.42.1`.) Pressione Enter e faça login — o nome de usuário é `admin` e a senha é aquela definida no primeiro acesso.
2. Acesse **Device Info** → **Network Settings** → **Wired Network Settings**.
3. Encontre **IP Assignment** e altere de **Automatic** para **Manual**.
4. Preencha os três campos abaixo:
   - **IP address**: um endereço na mesma sub-rede do roteador que não esteja sendo usado por outro dispositivo. Por exemplo, se o endereço do roteador for `192.168.1.1`, use `192.168.1.200` (mantenha os três primeiros segmentos iguais aos do roteador e escolha um último segmento incomum, como 200).
   - **Subnet mask**: `255.255.255.0`
   - **Gateway**: o endereço do roteador, por exemplo, `192.168.1.1`.
5. Deixe o DNS no modo automático. Se preferir preenchê-lo manualmente, use `223.5.5.5` como DNS primário e `8.8.8.8` como DNS secundário.
6. Clique em **Save**. Depois, acesse a câmera no navegador usando o novo IP que acabou de configurar — se a página abrir, a configuração foi bem-sucedida.

:::warning
⚠️ Um cuidado importante: os três primeiros segmentos do IP devem corresponder aos do roteador; caso contrário, a câmera ficará inacessível. Se isso acontecer, não se preocupe — conecte a câmera ao computador com um cabo USB e acesse `192.168.42.1` para reverter a alteração.
:::

</details>

### 8. Como converto um modelo?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_pro_sensecraft/

### 9. Onde estão os arquivos 3D / arquivos CAD?

Ainda estamos organizando os arquivos relacionados.

### 10. Como uso o RTSP?

Na interface WebUI, encontre a área de configurações de vídeo/exibição e abra **Streaming Settings**. Selecione o protocolo de transmissão necessário (por exemplo, RTSP) e configure o endereço da transmissão, o nome de usuário e a senha da conta. Após a configuração, você pode usar o reprodutor de mídia VLC para receber a transmissão de vídeo.

## Solução de problemas por sintoma

Esta página agrupa problemas comuns da reCamera Pro de acordo com **o que você observa**, para que você possa ir diretamente à solução. Se nenhum deles corresponder ao seu caso, [colete os logs](#coletar-logs-para-o-suporte) e compartilhe-os com o suporte.

| Sintoma | Seção |
| --- | --- |
| A WebUI exibe erros de Wi-Fi repetidamente / não é possível visualizar | [1. Erros de Wi-Fi e ausência de visualização](#1-erros-de-wi-fi-e-ausência-de-visualização) |
| O envio de um modelo FP16 trava a WebUI | [2. O envio de modelo FP16 trava a WebUI](#2-envio-de-modelo-fp16-trava-a-webui) |
| O Windows não consegue acessar `192.168.42.1` via USB | [3. Falha na conexão USB no Windows](#3-falha-na-conexão-usb-no-windows) |
| O macOS não consegue acessar `192.168.42.1` via USB | [4. Falha na conexão USB no macOS](#4-falha-na-conexão-usb-no-macos) |
| Acesso à Internet perdido após conectar o USB | [5. O computador host perde a Internet via USB](#5-computador-host-perde-a-internet-via-usb) |
| O dispositivo precisa de uma redefinição completa | [6. Restauração de fábrica](#6-restauração-de-fábrica) |

### 1. Erros de Wi-Fi e ausência de visualização

**Sintoma**: a WebUI exibe repetidamente erros de conexão Wi-Fi e não consegue mostrar a visualização ao vivo.

**Solução**:

- Verifique se o dispositivo está recebendo alimentação adequada — alimentação instável é a causa mais comum.
- Se estiver usando a interface Type-C para alimentação, verifique se o adaptador é compatível com o **protocolo PD**.
- Para uma operação confiável, use o cabo de alimentação CC fornecido de fábrica (12 V, 3 A).
- Após corrigir a alimentação, verifique a conexão Wi-Fi em **Device Info → Network Settings** e confirme se o LED verde está aceso continuamente antes de abrir a visualização novamente.

### 2. O envio de modelo FP16 trava a WebUI

**Sintoma**: no firmware **V1.1.1 e versões anteriores**, o envio de um modelo com precisão FP16 faz com que o processo principal do sistema trave e a WebUI pare de responder.

:::note Terminologia
Este problema se aplica à quantização de modelos **FP16** (ponto flutuante de 16 bits). Algumas documentações antigas usavam a abreviação "FB16" — ambas se referem ao mesmo formato de quantização.
:::

**Solução** — use o método disponível:

<details>
<summary>Mostrar a solução</summary>

#### Opção A: Restauração de fábrica

Pressione e **mantenha pressionado o botão na lateral do dispositivo por 15 segundos** para restaurar as configurações de fábrica. O dispositivo será reiniciado com uma configuração limpa e o modelo problemático será removido. Consulte [Atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/) para conhecer o procedimento completo de redefinição.

#### Opção B: Editar o arquivo de configuração via SSH

1. Conecte-se ao dispositivo via USB e faça login via SSH.
2. Abra `/userdata/config/rkipc.ini` para edição.
3. Na seção `[rc_model.0]`, altere o campo `model` para `yolox_s.rknn`.
4. Salve e reinicie o dispositivo.

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

</details>

### 3. Falha na conexão USB no Windows

**Sintoma**: após conectar o cabo Type-C, `http://192.168.42.1` não carrega no navegador no Windows.

**Solução**: geralmente, o adaptador de rede virtual do Windows não obteve um endereço IP automaticamente.

<details>
<summary>Mostrar a solução</summary>

1. Abra **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings**.
2. Encontre o adaptador com um nome semelhante a `Remote NDIS based Internet Sharing Device` ou relacionado à reCamera (desconecte e reconecte o cabo para ver qual adaptador desaparece e reaparece — essa é a interface da reCamera Pro).
3. Clique com o botão direito → **Properties**.
4. Clique duas vezes em **Internet Protocol Version 4 (TCP/IPv4)**.
5. Selecione **Obtain an IP address automatically** e **Obtain DNS server address automatically**.
6. Clique em OK e tente acessar `http://192.168.42.1` novamente.

<video
  src="https://raw.githubusercontent.com/6zsz6/seeed_wiki_video/main/reCamera-Pro-network_config.mp4"
  controls
  width="100%"
  preload="metadata">
  Seu navegador não oferece suporte à reprodução deste vídeo.
</video>

</details>

### 4. Falha na conexão USB no macOS

**Sintoma**: após conectar a reCamera Pro ao Mac via USB, `http://192.168.42.1` não carrega no navegador.

**Solução**: geralmente, o macOS não atribuiu um endereço IP utilizável ao serviço de rede USB da reCamera Pro. Atribua um endereço manual na sub-rede `192.168.42.x`.

<details>
<summary>Mostrar a solução</summary>

1. Conecte a reCamera Pro ao Mac com um cabo USB-C compatível com transferência de dados. Se o macOS perguntar se deseja permitir a conexão do acessório, desbloqueie o Mac e clique em **Allow**.
2. Abra **Apple menu → System Settings → Network**. Em versões mais antigas do macOS, abra **System Preferences → Network**.
3. Selecione **reCamera Pro** na lista de serviços de rede. Se o nome for diferente, desconecte e reconecte o cabo USB para identificar o serviço que aparece quando a câmera está conectada.
4. Em versões mais recentes do macOS, clique em **Details → TCP/IP**. Se **Configure IPv4** já estiver visível no painel Network, altere a configuração ali. Defina **Configure IPv4** como **Using DHCP with manual address** e digite `192.168.42.2` em **IP Address**. Clique em **OK** ou **Apply**.
5. Abra `http://192.168.42.1` no navegador — digite explicitamente o prefixo `http://`, pois, caso contrário, o navegador poderá alterar a solicitação para `https://` e falhar. A página de login do sistema da reCamera Pro confirma que a conexão USB está funcionando.

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**Se a página de login ainda não abrir:**

- **Verifique primeiro a conectividade.** No Terminal, execute `ping 192.168.42.1`. Se o ping funcionar, mas a página não carregar, o problema está no navegador; se o ping falhar, o problema está na configuração de rede.
- **O serviço de rede da reCamera Pro não aparece.** Reconecte a câmera diretamente ao Mac e tente outra porta USB ou um cabo de dados que você saiba que funciona. Mantenha **Option** pressionada ao abrir o menu Apple, escolha **System Information** e verifique **Hardware → USB** para saber se o macOS detecta a câmera.
- **O serviço mostra "Not Connected" ou um IP autoatribuído (`169.254.x.x`).** No painel **TCP/IP**, clique em **Renew DHCP Lease** ou desative e reative o serviço de rede da reCamera Pro.

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

</details>

### 5. O computador host perde a Internet via USB

**Sintoma**: após conectar a reCamera ao computador via USB, o computador host não consegue acessar a Internet.

Isso acontece porque o adaptador de rede USB tem prioridade na tabela de roteamento do sistema operacional. Consulte o [diagrama de solução de problemas de conexão de rede](https://wiki.seeedstudio.com/pt-br/recamera_network_connection/#erro-de-rede-do-computador) para obter a solução.

### 6. Restauração de fábrica

Se nenhuma das situações acima se aplicar e o dispositivo continuar apresentando problemas, restaure as configurações de fábrica:

- **Hardware**: mantenha o botão lateral pressionado por **~15 segundos** até ouvir um sinal sonoro. Aguarde até que o LED verde permaneça aceso continuamente.
- **WebUI**: **Device Info → System Settings → Factory Reset**.

Consulte [Atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/) para saber o que é preservado e o que é apagado.

### Outros problemas

- Problemas de RTSP, gravação ou armazenamento → [Configuração de gravação de eventos](/pt-br/recamera_pro_record_settings/) e [Localizar gravações e armazenamento](/pt-br/recamera_pro_storage/).
- Problemas de conversão de modelos ou inferência → [Configuração de inferência de IA](/pt-br/recamera_pro_ai_inference/); para modelos personalizados, consulte [Escolher um caminho de implantação de modelo](/pt-br/recamera_pro_model_path/).
- Falhas em chamadas de API → [Solução de problemas de API](#solucionar-problemas-de-chamadas-de-API) (marcador provisório B4 / T3).
- Qualquer outro problema → [colete os logs](#coletar-logs-para-suporte) e envie por e-mail o pacote de logs, uma descrição do problema (o que você fez / o que aconteceu / o que esperava) e as versões de hardware e firmware para **techsupport@seeed.io**.

{/* TODO(verify): adicionar referências cruzadas para problemas de RTSP, gravação, armazenamento e solução de problemas de API com base em chamados reais de suporte quando T3 (api_troubleshooting.md) estiver disponível. */}

## Solucionar problemas de chamadas de API

### Login

#### O login retorna iStatus=-1. O que devo fazer?

A senha está incorreta. Verifique se o nome de usuário e a senha estão corretos. O nome de usuário padrão é `admin`.

#### O login retorna iStatus=-3. O que devo fazer?

Tentativas repetidas de login malsucedidas acionaram um bloqueio baseado em IP. Aguarde `sWaittime` segundos até o bloqueio expirar e tente novamente.

#### O login é bem-sucedido, mas as APIs subsequentes retornam 401. O que devo fazer?

O token está ausente ou expirou. Verifique se o cabeçalho da solicitação inclui `Cookie: token=<JWT_TOKEN>` e se o token não ultrapassou seu prazo de validade de 24 horas. Se tiver expirado, faça login novamente.

#### Por quanto tempo o token é válido?

Por padrão, o token é válido por 24 horas (`Max-Age=86400`). Após a expiração, faça login novamente para obter um novo token.

### Rede

#### O dispositivo fica inacessível após alterar as configurações de rede. O que devo fazer?

Alterar o endereço IP, o gateway ou os parâmetros de Wi-Fi pode fazer com que o endereço do dispositivo mude. Acesse o dispositivo pelo novo endereço ou recupere o acesso por meio de uma conexão de rede direta.

#### Qual é a diferença entre /network/wlan e /network/wifi?

`/network/wlan` é usado para configurar o IPv4 sem fio (endereço, gateway, máscara, DNS). `/network/wifi` é usado para obter informações da conexão Wi-Fi atual, conectar e desconectar.

#### O que devo inserir em sSsid ao conectar ao Wi-Fi?

`sSsid` é o identificador exclusivo da rede Wi-Fi. Primeiro, chame `/network/wifi-list` e use o valor de `sBssid` da lista para conectar.

### HTTPS

#### O navegador avisa sobre um certificado não confiável ao acessar via HTTPS. O que devo fazer?

O dispositivo usa um certificado autoassinado. Para testes locais, você pode prosseguir apesar do aviso. Para implantação em produção, instale um certificado confiável.

#### Não consigo acessar o dispositivo via HTTP após ativar HTTPS. O que devo fazer?

Após ativar HTTPS, use `https://<DEVICE_IP>` para todos os acessos subsequentes.

### Caminhos de API

#### Por que alguns caminhos começam com /api/v1/ e outros com /cgi-bin/?

A maioria dos endpoints exige o caminho base CGI `/cgi-bin/entry.cgi`. Os endpoints de porta serial (`/api/v1/device/serial-port`), arquivo básico (`/api/v1/file`) e retransmissão de armazenamento (`/storage/relay/...`) são caminhos diretos que ignoram a camada CGI.

#### Por que um endpoint retorna 404?

A versão atual do firmware pode não implementar esse endpoint, ou o caminho pode ter sido construído incorretamente. Verifique se o caminho precisa de `/cgi-bin/entry.cgi` e confira a versão do firmware.

### Armazenamento e captura

#### Por que minha URL /storage/relay/... parou de funcionar?

Os diretórios de retransmissão são temporários e expiram após um período de inatividade (300 segundos por padrão). Solicite `RELAY` novamente via `POST /record/storage/control` para renovar o prazo e verifique `iRelayTimeoutRemain` em `dRelayStatus`. O slot deve estar no estado `CONFIGURED` ou superior.

#### O início da captura retornou sucesso, mas o arquivo está ausente. O que devo verificar?

A captura é assíncrona. Consulte `GET /record/capture/status` periodicamente e acompanhe `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Certifique-se de que `sOutput` seja um caminho absoluto dentro de `/mnt` e que o slot de armazenamento esteja em `READY`.

#### A atualização de firmware retorna o código 10003. O que devo fazer?

Um download de firmware já está em andamento. Consulte `GET /system/firmware-download-progress`, aguarde a conclusão ou cancele-o com `POST /system/firmware-download-cancel`.

### Exportação de logs

#### Como exportar logs para o suporte

Se as etapas acima não resolverem o problema, colete os logs do dispositivo e envie-os ao suporte técnico:

1. Certifique-se de que o SSH esteja ativado no dispositivo (configurações de conexão da interface web ou `POST /system/ssh` com `{"bRunning": true}`) e compacte os logs no dispositivo:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Transfira o arquivo compactado para o computador:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Anote a versão do firmware e o modelo do dispositivo:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Envie o arquivo compactado de logs, uma descrição do problema (o que você fez / o que aconteceu / o que esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**. Consulte [Coletar logs para o suporte](#coletar-logs-para-suporte) para conhecer outras maneiras de coletar logs, incluindo o download em System Log na interface web.

Para obter a lista completa de códigos de status de resposta, consulte [Códigos de erro da API](/pt-br/recamera_pro_api_error_codes/). Para informações gerais sobre o uso da API, comece pela [Introdução à API](/pt-br/recamera_pro_api_introduction/).

## Coletar logs para o suporte

Quando [Solucionar problemas por sintoma](#solucionar-problemas-por-sintoma) não resolver um problema, a próxima etapa é coletar logs e informações do dispositivo. O suporte solicitará:

1. **Versão do firmware e informações básicas do dispositivo** — o que está em execução no dispositivo.
2. **Logs do sistema** — o que o dispositivo estava fazendo quando o problema ocorreu.
3. **Etapas para reproduzir** — como provocar o problema de forma consistente.

{/* TODO(verify): confirmar se o dispositivo ou a WebUI oferece um recurso de "exportação de pacote de suporte" com um clique no firmware atual e documentá-lo aqui, se disponível. */}

### 1. Versão do firmware e informações básicas do dispositivo

Abra **Device Info** na barra de navegação à esquerda:

- **Basic Information** — informações sobre as versões de hardware e software e uso dos recursos do sistema.
- **System Settings** — versão atual do firmware.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

Anote os itens a seguir e inclua-os na sua solicitação de suporte:

| Item | Onde encontrar |
| --- | --- |
| Versão do firmware | Device Info → System Settings |
| Modelo de hardware / SKU | Basic Information |
| Versões de software | Basic Information |
| Uso dos recursos do sistema (CPU, memória, armazenamento) | Basic Information |

### 2. Logs do sistema

Abra **Terminal** na barra de navegação à esquerda e acesse a área **System Log**.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/20260708190224_6_2.png" />

Nessa área, você pode:

- Visualizar a saída do log do sistema em tempo real.
- Filtrar logs por nível de log ou palavras-chave.
- Limpar a exibição atual.
- **Baixar os arquivos de log** — é disso que o suporte precisa.

#### O que registrar nos logs

- Reproduza o problema enquanto o log do sistema é exibido em tempo real.
- Baixe o log **imediatamente após** a ocorrência do problema, para que os registros relevantes ainda estejam no buffer.
- Se o problema for intermitente, baixe os logs após cada ocorrência e anote a data e a hora de cada evento.

### 3. Console do terminal (opcional, para usuários avançados)

O **Terminal console** dentro de Terminal permite acessar o shell do sistema reCamera Pro diretamente pela interface web, sem uma ferramenta SSH separada.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

Credenciais padrão do console do terminal:

```
Username: root
Password: recamera
```

:::caution
O console do terminal oferece acesso completo ao sistema. Execute apenas comandos que você compreenda e não modifique arquivos do sistema, a menos que receba instruções do suporte.

{/* TODO(verify): confirmar se a senha padrão do terminal ainda é `recamera` no firmware atual e se a alteração da senha de administrador da WebUI também altera a senha root do terminal. */}
:::

Se você tiver [ativado o SSH](/pt-br/recamera_pro_device_info/) em Connection Settings, também poderá se conectar via SSH para coletar logs — útil se a própria WebUI não estiver respondendo.

### 4. Etapas para reproduzir

O suporte perguntará como provocar o problema. Anote:

- O que você estava fazendo quando o problema apareceu (por exemplo, enviando um modelo, iniciando uma gravação ou conectando ao Wi-Fi).
- O que você esperava que acontecesse e o que realmente aconteceu.
- Se o problema é reproduzível, intermitente ou ocorreu uma única vez.
- A versão do firmware e quaisquer alterações recentes (envio de modelo, importação de configuração, atualização de firmware).

### Envio ao suporte

Uma solicitação de suporte completa inclui:

| Item | Origem |
| --- | --- |
| Versão do firmware | Etapa 1 |
| Captura de tela das informações básicas do dispositivo | Etapa 1 |
| Arquivo de log do sistema baixado | Etapa 2 |
| Etapas para reproduzir | Etapa 4 |

Anexe esses itens ao abrir um chamado. Quanto mais completas forem as informações iniciais, mais rápida será a resolução.

## Coletar logs e entrar em contato com o suporte

Se nenhuma das respostas acima resolver seu problema, colete os logs do dispositivo e entre em contato com nossa equipe de suporte técnico.

A maneira recomendada é pela WebUI: abra **Terminal** → **System Log** e baixe os arquivos de log imediatamente após a ocorrência do problema. Consulte [Coletar logs para o suporte](#coletar-logs-para-suporte) para obter o passo a passo completo, incluindo onde encontrar a versão do firmware e as informações do dispositivo.

Você também pode coletar logs via SSH (substitua `<device-ip>` pelo endereço IP do dispositivo; o SSH deve estar ativado em Connection Settings):

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Envie os arquivos de log por e-mail para **techsupport@seeed.io**, juntamente com:

- Uma descrição do problema: o que você fez, o que aconteceu e o que esperava que acontecesse.
- O modelo do seu hardware e a versão do firmware.

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
