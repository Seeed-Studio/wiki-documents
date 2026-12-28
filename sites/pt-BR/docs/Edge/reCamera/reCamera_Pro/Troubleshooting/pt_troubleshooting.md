---
description: Problemas comuns da reCamera Pro e suas soluções — organizados por sintoma. Abrange erros de Wi-Fi, falhas na visualização de vídeo, travamentos com modelos FP16, rede USB e restauração de fábrica.
title: Solução de problemas por sintoma
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - solução de problemas
  - FP16
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_faqs
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/18/2026
  author: Sizhaozhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_faqs/
createdAt: '2026-09-21'
updatedAt: '2026-09-21'
---

# Solução de problemas por sintoma

Esta página agrupa problemas comuns da reCamera Pro pelo **que você observa**, para que você encontre a solução diretamente. Se nenhum deles corresponder ao seu caso, [colete os logs](/pt-br/recamera_pro_collect_logs/) e compartilhe-os com o suporte.

| Sintoma | Seção |
| --- | --- |
| A interface Web exibe erros de Wi-Fi repetidamente / não é possível visualizar | [1. Erros de Wi-Fi e ausência de visualização](#1-erros-de-wi-fi-e-ausência-de-visualização) |
| O envio de um modelo FP16 trava a interface Web | [2. O envio de um modelo FP16 trava a interface Web](#2-envio-de-modelo-fp16-trava-a-interface-web) |
| O Windows não consegue acessar `192.168.42.1` via USB | [3. Falha na conexão USB no Windows](#3-falha-na-conexão-usb-no-windows) |
| O macOS não consegue acessar `192.168.42.1` via USB | [4. Falha na conexão USB no macOS](#4-falha-na-conexão-usb-no-macos) |
| Perda de acesso à Internet após conectar o USB | [5. O computador host perde acesso à Internet via USB](#5-computador-host-perde-acesso-à-internet-via-usb) |
| O dispositivo precisa de uma restauração completa | [6. Restauração de fábrica](#6-restauração-de-fábrica) |

---

## 1. Erros de Wi-Fi e ausência de visualização

**Sintoma**: a interface Web exibe erros de conexão Wi-Fi repetidamente e não consegue mostrar a visualização ao vivo.

**Solução**:

- Verifique se o dispositivo está recebendo alimentação adequada — alimentação instável é a causa mais comum.
- Se estiver usando a interface Type-C para alimentação, verifique se o adaptador é compatível com o **protocolo PD**.
- Para uma operação confiável, use o cabo de alimentação CC fornecido de fábrica (12 V, 3 A).
- Após corrigir a alimentação, verifique a conexão Wi-Fi em **Device Info → Network Settings** e confirme que o LED verde está aceso continuamente antes de abrir a visualização novamente.

## 2. O envio de um modelo FP16 trava a interface Web

**Sintoma**: no firmware **V1.1.1 e anteriores**, o envio de um modelo com precisão FP16 faz com que o processo principal do sistema trave e a interface Web pare de responder.

:::note Terminologia
Este problema se aplica à quantização de modelos **FP16** (ponto flutuante de 16 bits). Algumas documentações antigas usavam a abreviação "FB16" — ambas se referem ao mesmo formato de quantização.
:::

**Solução** — use o método disponível:

### Opção A: Restauração de fábrica

Pressione e **mantenha pressionado o botão na lateral do dispositivo por 15 segundos** para restaurar as configurações de fábrica. O dispositivo será reiniciado com uma configuração limpa e o modelo problemático removido. Consulte [Atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/) para conhecer o procedimento completo de restauração.

### Opção B: Editar o arquivo de configuração via SSH

1. Conecte-se ao dispositivo via USB e faça login via SSH.
2. Abra `/userdata/config/rkipc.ini` para edição.
3. Na seção `[rc_model.0]`, altere o campo `model` para `yolox_s.rknn`.
4. Salve e reinicie o dispositivo.

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

## 3. Falha na conexão USB no Windows

**Sintoma**: após conectar o cabo Type-C, `http://192.168.42.1` não carrega no navegador do Windows.

**Solução**: geralmente, o adaptador de rede virtual do Windows não obteve um endereço IP automaticamente.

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

## 4. Falha na conexão USB no macOS

**Sintoma**: após conectar a reCamera Pro ao Mac via USB, `http://192.168.42.1` não carrega no navegador.

**Solução**: geralmente, o macOS não atribuiu um endereço IP utilizável ao serviço de rede USB da reCamera Pro. Atribua um endereço manual na sub-rede `192.168.42.x`.

1. Conecte a reCamera Pro ao Mac com um cabo USB-C compatível com transferência de dados. Se o macOS perguntar se deseja permitir a conexão do acessório, desbloqueie o Mac e clique em **Allow**.
2. Abra **Apple menu → System Settings → Network**. Em versões mais antigas do macOS, abra **System Preferences → Network**.
3. Selecione **reCamera Pro** na lista de serviços de rede. Se o nome for diferente, desconecte e reconecte o cabo USB para identificar o serviço que aparece quando a câmera está conectada.
4. Em versões mais recentes do macOS, clique em **Details → TCP/IP**. Se **Configure IPv4** já estiver visível no painel Network, altere-o ali. Defina **Configure IPv4** como **Using DHCP with manual address** e insira `192.168.42.2` em **IP Address**. Clique em **OK** ou **Apply**.
5. Abra `http://192.168.42.1` no navegador — digite explicitamente o prefixo `http://`, pois, caso contrário, o navegador poderá alterar a solicitação para `https://` e falhar. A página de login do sistema da reCamera Pro confirma que a conexão USB está funcionando.

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**Se a página de login ainda não abrir:**

- **Verifique primeiro a conectividade.** No Terminal, execute `ping 192.168.42.1`. Se o ping funcionar, mas a página não carregar, o problema está no navegador; se o ping falhar, o problema está na configuração de rede.
- **O serviço de rede da reCamera Pro não aparece.** Reconecte a câmera diretamente ao Mac e tente outra porta USB ou um cabo de dados que você saiba que funciona. Mantenha **Option** pressionada ao abrir o menu Apple, escolha **System Information** e verifique **Hardware → USB** para saber se o macOS detecta a câmera.
- **O serviço mostra "Not Connected" ou um IP autoatribuído (`169.254.x.x`).** No painel **TCP/IP**, clique em **Renew DHCP Lease** ou desative e reative o serviço de rede da reCamera Pro.

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

## 5. O computador host perde acesso à Internet via USB

**Sintoma**: após conectar a reCamera ao computador via USB, o computador host não consegue acessar a Internet.

Isso acontece porque o adaptador de rede USB tem prioridade na tabela de roteamento do sistema operacional. Consulte o [diagrama de solução de problemas de conexão de rede](https://wiki.seeedstudio.com/pt-br/recamera_network_connection/#erro-de-rede-do-computador) para encontrar a solução.

## 6. Restauração de fábrica

Se nenhuma das situações acima se aplicar e o dispositivo continuar apresentando problemas, restaure as configurações de fábrica:

- **Hardware**: mantenha o botão lateral pressionado por **~15 segundos** até ouvir um sinal sonoro. Aguarde até que o LED verde permaneça aceso continuamente.
- **Interface Web**: **Device Info → System Settings → Factory Reset**.

Consulte [Atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/) para saber o que é preservado e o que é apagado.

## Outros problemas

- Problemas de RTSP, gravação ou armazenamento → [Configuração de gravação de eventos](/pt-br/recamera_pro_record_settings/) e [Encontrar gravações e armazenamento](/pt-br/recamera_pro_storage/).
- Problemas de conversão de modelos ou inferência → [Configuração de inferência de IA](/pt-br/recamera_pro_ai_inference/); para modelos personalizados, consulte [Escolher uma forma de implantação de modelo](/pt-br/recamera_pro_model_path/).
- Falhas em chamadas de API → [Solução de problemas de API](/pt-br/recamera_pro_api_faq/) (marcador provisório B4 / T3).
- Qualquer outro problema → [colete os logs](/pt-br/recamera_pro_collect_logs/) e envie por e-mail o pacote de logs, uma descrição do problema (o que você fez / o que aconteceu / o que esperava) e as versões do hardware e do firmware para **techsupport@seeed.io**.

{/* TODO(verify): cross-reference RTSP/recording/storage and API troubleshooting issues from real support tickets once T3 (api_troubleshooting.md) lands. */}

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
