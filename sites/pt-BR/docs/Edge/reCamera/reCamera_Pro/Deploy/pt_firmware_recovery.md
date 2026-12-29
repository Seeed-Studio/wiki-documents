---
description: Verifique a versão do firmware, atualize o firmware da reCamera Pro, reinicie o sistema e recupere um dispositivo com a restauração de fábrica (pelo botão ou pela interface Web).
title: Atualização e recuperação de firmware
keywords:
  - reCamera
  - reCamera Pro
  - atualização de firmware
  - restauração de fábrica
  - recuperação
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_firmware_update
sku: 10003420
sidebar_position: 4
sidebar_label: 'Atualizar o firmware e recuperar o dispositivo'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_firmware_update/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Atualização e recuperação de firmware

Esta página aborda as operações de ciclo de vida em **Device Info → System Settings**: verificar a versão do firmware, atualizar o firmware, reiniciar o sistema e o procedimento de recuperação quando o dispositivo apresenta problemas: a restauração de fábrica.

:::caution Antes de começar
Exporte um [backup da configuração](/pt-br/recamera_pro_backup_restore/) e anote a versão atual do firmware antes de qualquer atualização ou restauração. Mantenha o dispositivo conectado a uma fonte de alimentação estável durante todo o processo — uma atualização interrompida pode impedir a inicialização do dispositivo.
:::

## Verificar a versão atual do firmware

Abra **Device Info → System Settings**: a página mostra a versão atual do firmware do dispositivo (as versões básicas de hardware e software também aparecem em [Informações básicas](/pt-br/recamera_pro_device_info/#informações-básicas)). Registre essa versão na sua lista de ativos — ela é sempre necessária para solicitações de suporte e relatórios de erros.

{/* TODO(verify): add a screenshot of System Settings highlighting the firmware version field, and document where official firmware packages are published (download page / release notes) and how version numbers map to releases. */}

## Atualizar o firmware

Em **Device Info → System Settings**, escolha se deseja atualizar para um novo firmware e siga as instruções na tela. Durante uma atualização remota, o LED verde de status **pisca a cada ~100 ms** — não desligue o dispositivo nesse estado. Quando a atualização for concluída e o dispositivo reiniciar, o LED voltará a ficar verde contínuo.

Após a atualização:

1. Verifique novamente a versão do firmware em System Settings para confirmar que a nova versão está em execução.
2. Verifique se o dispositivo ainda detecta e grava conforme esperado (os itens 5–6 da [lista de verificação pré-implantação](/pt-br/recamera_pro_deploy_checklist/) são um bom teste rápido).
3. Se você importou uma configuração de uma versão anterior, execute novamente as [etapas de verificação da restauração](/pt-br/recamera_pro_backup_restore/#verificar-uma-restauração).

{/* TODO(verify): document the exact update flow on current firmware — whether updates are pulled OTA from the Internet, uploaded as a package, or both; what data is preserved across an update (settings, uploaded models, recordings); and the failure-recovery path if an update is interrupted. */}

## Reiniciar o sistema

System Settings também oferece uma opção de **reinicialização** remota. Use-a após importar configurações, alterar a rede ou para liberar um serviço travado. O dispositivo reinicia e o LED deve voltar a ficar verde contínuo dentro do tempo normal de inicialização.

## Recuperação: restauração de fábrica

Se o dispositivo estiver travado, inacessível com a senha configurada ou apresentando problemas após uma atualização, restaure as configurações de fábrica. Há dois métodos:

### Método 1: botão físico

Pressione e **mantenha o botão lateral pressionado por cerca de 15 segundos** até ouvir um sinal sonoro — o dispositivo entrou no modo de restauração. Aguarde até que o LED verde de status permaneça aceso continuamente e faça login novamente (aplica-se o procedimento de primeiro acesso com a senha inicial, como em um dispositivo novo).

### Método 2: interface Web

Clique em **Device Info → System Settings → Factory Reset**.

![Diagrama de restauração de fábrica](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-Pro_reset_Device.jpg)

:::warning Uma restauração de fábrica retorna o dispositivo ao estado original
As configurações são apagadas — planeje reimportar seu [backup da configuração](/pt-br/recamera_pro_backup_restore/) depois e, em seguida, verifique novamente o acesso à rede, a hora e a detecção.

{/* TODO(verify): state exactly what a factory reset preserves vs wipes on current firmware (recorded media on SD/eMMC, uploaded model files, Wi-Fi credentials, admin password), and whether the button-reset prompt sound/15 s timing is unchanged. */}
:::

## Se o dispositivo não inicializar

- Verifique primeiro a alimentação: o LED verde apagado significa que o processo principal não está em execução; uma breve piscada verde significa que foi detectado um cartão SD com sistema de arquivos inconsistente — recoloque ou reformate o cartão SD.
- Um LED que pulsa e nunca fica aceso continuamente significa que a inicialização está travada — desligue e ligue o dispositivo e tente a restauração de fábrica pelo botão.
- Referência dos estados do LED: [início rápido, indicador de status](/pt-br/recamera_pro_getting_started/#referência-do-indicador-de-status). Outros sintomas: [Solução de problemas por sintoma](/pt-br/recamera_pro_qa/#solucionar-problemas-por-sintoma).

{/* TODO(verify): confirm the last-resort recovery path (e.g. re-flashing factory system image over USB/SD) for a device that does not respond to button reset, and link the official recovery material once identified. */}

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
