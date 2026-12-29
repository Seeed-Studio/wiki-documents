---
description: Configure como a reCamera Pro funciona na sua rede durante a operação diária — horário do sistema, acesso SSH/HTTP, taxa de transmissão serial e senha de administrador.
title: Rede, horário e controle de acesso
keywords:
  - reCamera
  - reCamera Pro
  - configurações de rede
  - SSH
  - configurações de horário
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_device_info
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_device_info/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Rede, horário e controle de acesso

A área **Device Info** da interface web reúne as configurações que determinam como uma reCamera Pro instalada funciona na sua rede: seu relógio, quais serviços de acesso remoto estão disponíveis e quem pode fazer login. A conexão inicial ao Wi-Fi é abordada em [Acessar o dispositivo via Wi-Fi](/pt-br/recamera_pro_wifi_access/); esta página trata da **configuração de longo prazo** depois que o dispositivo está conectado à sua rede.

Device Info também informa as versões de hardware e software e o uso de recursos — consulte [Informações básicas](#informações-básicas) no final da página, além de [Backup e restauração](/pt-br/recamera_pro_backup_restore/) e [Atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/) para os demais itens de System Settings.

## Configurações de horário

O horário do sistema determina os agendamentos de gravação, os carimbos de data e hora dos arquivos e as entradas de log. Configure-o em **Device Info → Time Settings**.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_F3jLNlVu0W.png" />

- Verifique o relógio após cada reinicialização e depois de mover o dispositivo para uma rede sem acesso à Internet.
- Se os agendamentos ou diretórios de gravação apresentarem horários incorretos, verifique primeiro o horário — um relógio incorreto é a causa mais comum.

{/* TODO(verify): document whether the device syncs time via NTP automatically when connected to the Internet, which NTP servers/regions are used, and how time behaves after reboot without network. */}

## Configurações de rede (longo prazo)

**Device Info → Network Settings** mostra o estado do módulo Wi-Fi, a rede conectada e informações detalhadas da rede (clique no ponto de exclamação ao lado da rede conectada para ver os detalhes de IP/MAC).

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_GJspvgAFdl.png" />
<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png" />

Para uma instalação permanente:

- Reserve um IP fixo para o endereço MAC do dispositivo no roteador (reserva DHCP) ou registre o endereço atribuído na sua lista de ativos.
- Mantenha o dispositivo em um segmento de rede no qual apenas os clientes autorizados possam acessar a interface web e os serviços disponíveis.

## Configurações de conexão: SSH, HTTP, serial

**Device Info → Connection Settings** controla como você se conecta ao dispositivo:

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZH9JMcsCen.png" />

| Configuração | Efeito | Orientação para implantação |
| --- | --- | --- |
| Conexão remota SSH | Ativa/desativa o acesso SSH ao sistema | Ative para desenvolvimento e manutenção; desative em dispositivos de produção aos quais você não precisa acessar por shell |
| Configurações HTTP | Configura o serviço HTTP do dispositivo | Restrinja a exposição a redes confiáveis |
| Taxa de transmissão da porta serial | Define a taxa de transmissão da porta serial | Deve corresponder à do controlador externo/MCU com o qual você faz a integração |

:::caution As alterações de acesso entram em vigor imediatamente
Desativar o SSH ou alterar as configurações HTTP pode interromper sua sessão remota atual. Mantenha a interface web (ou a conexão direta por USB em `192.168.42.1`) disponível como alternativa enquanto altera as configurações de conexão.
:::

{/* TODO(verify): confirm exact HTTP settings fields exposed in Connection Settings on current firmware (port, enable switch, TLS) and document them here. */}

## Gerenciamento de senha

A senha de administrador é alterada em **Device Info → System Settings**. O login na interface web usa o nome de usuário `admin`; a senha inicial de um dispositivo novo é `recamera` (você deverá definir uma nova no primeiro login).

- **Altere a senha padrão antes da implantação** — caso contrário, qualquer pessoa que conheça a senha padrão poderá acessar a interface web, e o [terminal web](/pt-br/recamera_pro_terminal/) / login SSH como root (`root` / `recamera` por padrão) compartilham as credenciais do dispositivo.
- A alteração da senha afeta o login na interface web; registre onde a nova senha está armazenada.

{/* TODO(verify): confirm the exact relationship between the Web UI admin password, the root SSH/terminal password, and whether changing one changes the other, on current firmware. */}

## Informações básicas

**Device Info → Basic Information** mostra as versões de hardware e software e o uso dos recursos do sistema em tempo real — as primeiras informações que o suporte solicitará.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

Informe a versão do firmware exibida nesta página ao [atualizar o firmware](/pt-br/recamera_pro_firmware_update/) ou [coletar logs para o suporte](/pt-br/recamera_pro_qa/#coletar-logs-para-o-suporte).

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
