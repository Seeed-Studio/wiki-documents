---
description: Perguntas frequentes sobre a série reCamera 2002 — restauração de fábrica, atualização de firmware, driver USB NCM, Wi-Fi, IP estático, Node-RED, conversão de modelos, SDK, substituição de lente, alimentação PoE, acessórios, RTSP e problemas de detecção da câmera.
title: Perguntas frequentes sobre a série reCamera 2002
sidebar_label: Perguntas frequentes
keywords:
  - Borda
  - reCamera
  - reCamera 2002
  - Perguntas frequentes
  - Perguntas e respostas
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_basic_qa
sku: 102991897,102991896,102991894,102991895,101991223,102991898,101991224,102991899
sidebar_position: 7
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/pt-br/recamera_basic_qa/
---

# Perguntas frequentes sobre a série reCamera 2002

Perguntas frequentes sobre a série reCamera 2002. Se sua pergunta não estiver aqui, consulte [Coletar logs e entrar em contato com o suporte](#coletar-logs--e-entrar-em-contato-com-o-suporte) no final desta página.

## 1. Como faço para redefinir o dispositivo?

Consulte as instruções de restauração de fábrica: https://wiki.seeedstudio.com/pt-br/recamera_getting_started/#restauração-de-fábrica

## 2. Como faço para atualizar o firmware?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_os_version_control/

## 3. O que devo fazer se o driver NCM não for reconhecido?

Primeiro, verifique se o firmware foi atualizado para a versão mais recente. Se ainda não funcionar, consulte https://wiki.seeedstudio.com/pt-br/recamera_network_connection/#configuração-de-rede-USB

## 4. Por que não consigo me conectar ao Wi-Fi?

Primeiro, confirme se a versão da reCamera que você comprou é compatível com Wi-Fi. Por exemplo, "2002w" é a versão com Wi-Fi — o "w" significa Wi-Fi. A versão 2002 comum e a versão HQ PoE não têm funcionalidade Wi-Fi. Se ainda não conseguir se conectar ao Wi-Fi, entre em contato com nosso suporte técnico pelo e-mail **techsupport@seeed.io**, anexando capturas de tela.

## 5. Como faço para configurar um IP estático?

Consulte https://wiki.seeedstudio.com/pt-br/configure_static_ip_on_recamera/

## 6. O que devo fazer se o Node-RED travar?

Tente redefinir o dispositivo: https://wiki.seeedstudio.com/pt-br/recamera_getting_started/#restauração-de-fábrica

Se a redefinição não ajudar, verifique se o fluxo do Node-RED é complexo demais. Devido às limitações de desempenho do dispositivo, um fluxo de trabalho excessivamente complexo também pode causar o travamento do Node-RED.

## 7. Como faço para converter um modelo?

Consulte https://wiki.seeedstudio.com/pt-br/recamera_model_export_online/

## 8. Onde posso obter o SDK?

Ele está neste repositório: https://github.com/Seeed-Studio/reCamera-OS

## 9. Onde estão os arquivos 3D / arquivos CAD?

Todos estão neste repositório: https://github.com/xr686/OSHW-reCamera-Series

## 10. Posso substituir a lente?

Somente a versão reCamera HQ PoE permite a substituição da lente. A lente usa uma montagem M12 padrão.

## 11. Qual é a especificação de alimentação PoE?

48V, 0.12A.

## 12. Posso comprar acessórios separadamente?

Sim. Atualmente, você encontra todos os acessórios da série reCamera aqui: https://wiki.seeedstudio.com/pt-br/recamera/

## 13. Como uso o RTSP?

Use o nó RTSP no Node-RED e baixe o reprodutor de mídia VLC no computador. Insira o endereço RTSP junto com o nome de usuário e a senha para visualizar a transmissão RTSP ao vivo.

## 14. O nó da câmera exibe "Not Found Camera Device"

A série reCamera 2002 tem um design modular: as três placas de circuito impresso são conectadas inteiramente por conectores BTB (placa a placa). Se o dispositivo sofrer um impacto externo ou vibração intensa, um conector BTB pode se soltar. Você pode remover a tampa frontal da lente e verificar se os conectores BTB estão soltos; se estiverem, pressione-os firmemente de volta no lugar. Se o problema persistir, entre em contato conosco para obter atendimento pós-venda.

## Coletar logs e entrar em contato com o suporte

Se nenhuma das respostas acima resolver seu problema, colete os logs do dispositivo e envie-os à nossa equipe de suporte técnico.

Acesse o dispositivo via SSH (substitua `<device-ip>` pelo endereço IP da sua reCamera; a senha padrão é `recamera`):

```bash
# Pack the available system logs into one archive
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; logread > /tmp/logread.log 2>/dev/null; tar -czf /tmp/recamera-2002-logs.tar.gz -C /var/log . /tmp/dmesg.log /tmp/logread.log 2>/dev/null"

# Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/recamera-2002-logs.tar.gz .
```

:::note
Os locais exatos dos logs variam conforme a versão do reCamera OS. O comando acima combina as fontes genéricas de logs — `dmesg`, `logread` (se disponível) e `/var/log` — e ignora as que não estiverem presentes.
:::

Envie o arquivo de logs por e-mail para **techsupport@seeed.io**, juntamente com:

- Uma descrição do problema: o que você fez, o que aconteceu e o que esperava que acontecesse.
- O modelo do hardware (por exemplo, reCamera 2002w / HQ PoE) e a versão do firmware (reCamera OS).
