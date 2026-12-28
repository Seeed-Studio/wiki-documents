---
description: Perguntas frequentes sobre a reCamera Pro — reinicialização do sistema, atualização de firmware, driver USB NCM, Wi-Fi, download do SDK, substituição da lente, configuração de IP estático, conversão de modelos, arquivos 3D/CAD e transmissão RTSP.
title: Perguntas frequentes sobre a reCamera Pro
sidebar_label: Perguntas frequentes
keywords:
  - reCamera
  - reCamera Pro
  - Perguntas frequentes
  - Perguntas e respostas
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
sku: 10003420
sidebar_position: 8
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_qa/
---

# Perguntas frequentes sobre a reCamera Pro

Perguntas frequentes sobre a reCamera Pro. Se sua pergunta não estiver aqui, consulte [Coletar logs e entrar em contato com o suporte](#coletar-logs--e-entrar-em-contato-com-o-suporte) no final desta página.

## 1. Como reinicio o dispositivo?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_pro_firmware_update/#restart-the-system

## 2. Como atualizo o firmware?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_pro_firmware_update/#update-the-firmware

## 3. O que devo fazer se o driver NCM não for reconhecido?

Primeiro, verifique se o firmware foi atualizado para a versão mais recente. Se ainda não funcionar, consulte https://wiki.seeedstudio.com/pt-br/recamera_network_connection/#usb-net-setup

## 4. Por que não consigo me conectar ao Wi-Fi?

Verifique se a versão do firmware já é a mais recente. Se o problema persistir, entre em contato conosco para obter atendimento pós-venda.

## 5. Onde posso obter o SDK?

O link do SDK está aqui: https://wiki.seeedstudio.com/pt-br/recamera_pro_bsp_download/

## 6. Posso substituir a lente?

Sim. A reCamera Pro possui uma lente substituível. O painel frontal da lente é magnético — remova a tampa frontal e gire a lente para substituí-la.

## 7. Como configuro um IP estático?

1. Abra um navegador e digite o endereço IP atual da câmera na barra de endereços. (Se não souber o endereço, conecte a câmera ao computador com um cabo USB e digite `192.168.42.1`.) Pressione Enter e faça login — o nome de usuário é `admin` e a senha é aquela que você definiu no primeiro acesso.
2. Acesse **Device Info** → **Network Settings** → **Wired Network Settings**.
3. Encontre **IP Assignment** e altere de **Automatic** para **Manual**.
4. Preencha os três campos abaixo:
   - **IP address**: um endereço na mesma sub-rede do roteador que não esteja sendo usado por outro dispositivo. Por exemplo, se o endereço do roteador for `192.168.1.1`, use `192.168.1.200` (mantenha os três primeiros segmentos iguais aos do roteador e escolha um último segmento incomum, como 200).
   - **Subnet mask**: `255.255.255.0`
   - **Gateway**: o endereço do roteador, por exemplo, `192.168.1.1`.
5. Deixe o DNS no modo automático. Se preferir preenchê-lo manualmente, use `223.5.5.5` como DNS primário e `8.8.8.8` como DNS secundário.
6. Clique em **Save**. Depois, acesse a câmera no navegador usando o novo IP que você acabou de definir — se a página abrir, a configuração foi bem-sucedida.

:::warning
⚠️ Atenção: os três primeiros segmentos do IP devem corresponder aos do roteador, caso contrário, a câmera ficará inacessível. Se isso acontecer, não se preocupe — conecte a câmera ao computador com um cabo USB e acesse `192.168.42.1` para reverter a alteração.
:::

## 8. Como converto um modelo?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_pro_sensecraft/

## 9. Onde estão os arquivos 3D / arquivos CAD?

Ainda estamos organizando os arquivos relacionados.

## 10. Como uso o RTSP?

Na interface web, encontre a área de configurações de vídeo/exibição e abra **Streaming Settings**. Selecione o protocolo de transmissão necessário (por exemplo, RTSP) e configure o endereço da transmissão, o nome de usuário e a senha da conta. Após a configuração, você poderá usar o VLC media player para receber a transmissão de vídeo.

## Coletar logs e entrar em contato com o suporte

Se nenhuma das respostas acima resolver seu problema, colete os logs do dispositivo e entre em contato com nossa equipe de suporte técnico.

A maneira recomendada é pela interface web: abra **Terminal** → **System Log** e baixe os arquivos de log imediatamente após a ocorrência do problema. Consulte [Coletar logs para o suporte](/pt-br/recamera_pro_collect_logs/) para obter o passo a passo completo, incluindo onde encontrar a versão do firmware e as informações do dispositivo.

Você também pode coletar logs via SSH (substitua `<device-ip>` pelo endereço IP do dispositivo; o SSH deve estar habilitado em Connection Settings):

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Envie os arquivos de log por e-mail para **techsupport@seeed.io**, juntamente com:

- Uma descrição do problema: o que você fez, o que aconteceu e o que esperava que acontecesse.
- O modelo do hardware e a versão do firmware.
