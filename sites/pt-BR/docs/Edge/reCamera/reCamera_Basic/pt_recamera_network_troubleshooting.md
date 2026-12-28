---
description: Instalação do driver USB NCM e solução de problemas de conexão de rede para reCamera
title: Solução de problemas de rede e do driver USB NCM da reCamera
sidebar_label: Solução de problemas de rede
keywords:
  - Borda
  - reCamera
  - rede
  - solução de problemas de rede
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /recamera_network_connection
sidebar_position: 6
last_update:
  date: 12/18/2026
  author: Parker Hu
createdAt: '2024-09-30'
updatedAt: '2025-09-25'
url: https://wiki.seeedstudio.com/pt-br/recamera_network_connection/
---

# Solução de problemas de rede e do driver USB NCM da reCamera

Se o dispositivo conectado por USB não reconhecer a reCamera durante a configuração de rede ou se houver uma falha de conexão após a configuração, consulte este artigo.

É necessário modificar e configurar o ambiente de rede do computador, incluindo a instalação de drivers no Windows, a consulta de adaptadores de rede no Linux e a configuração de prioridades de rede no Mac.

## Configure o ambiente de trabalho

### Configuração de rede USB

Para usar a rede USB, habilitamos UsbNcm e DHCP por padrão no sistema.
O UsbNcm não requer driver no Linux, macOS e nas versões mais recentes do Windows. Você pode acessar diretamente o terminal da reCamera usando `ssh recamera@192.168.42.1` ,`passwd = recamera` .

- [Windows](#jump1)
- [Linux](#jump2)
- [MacOS](#jump3)

### <span id="jump1"> Windows </span>

Certifique-se de que o driver Ncm esteja instalado corretamente no computador, conforme mostrado na imagem. Você pode verificar isso em: Device Manager -> Network adapters.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/002.png" /></div>

Se o computador não tiver esse driver, siga as etapas abaixo para instalar o Ncm.

#### Instale o NCM para Windows

**etapa 1**:
Pressione `win+x` e selecione `Device Manager`.
Encontre o dispositivo não reconhecido em `other devices` e selecione `Update driver`.
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/003.png" /></div>

**etapa 2**:
Selecione `Browse my computer for drivers`

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/004.png" /></div>

**etapa 3:**:
Selecione `Let me pick from a list of available drivers on my computer`  

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/005.png" /></div>

**etapa 4:**:
Selecione `Network adapters` e clique em `next`

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/014.png" /></div>

**etapa 5**:Selecione `Microsoft` -> `UsbNcm Host Device` e clique em Next.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/006.png" /></div>

**etapa 6**:Quando o alerta aparecer, selecione `Yes`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/007.png" /></div>

**etapa 7**:Digite ping 192.168.42.1 em uma janela de terminal.
<br />
A saída a seguir mostra que você se conectou à reCamera com sucesso.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/008.png" /></div>

### <span id="jump2"> Linux </span>

Não é necessária nenhuma configuração adicional, basta conectar um cabo USB. Digite `ifconfig` e você verá o adaptador de rede usb1. Por exemplo: 192.168.42.89. O IP do dispositivo é 192.168.42.1

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/009.png" /></div>

### <span id="jump3"> MacOS </span>

Verifique o adaptador de rede USB em System Settings -> Network. O IP do dispositivo é 192.168.42.1

## Erro de rede do computador

### Windows

Se o computador com Windows 10 apresentar problemas de acesso à rede após usar a rede USB da reCamera:
Pressione `win+x` e clique em Control Panel. Selecione All Control Panel Items -> Network Connections.
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/010.png" /></div>

Clique com o botão direito do mouse em UsbNcm Host Device. Selecione `Properties` -> `TCP/IPv4` -> `Properties` -> `Advanced` -> Desmarque `Automatic metric` -> Digite `255` no campo `Interface metric` -> clique em `ok`
<br />

Sua rede voltará a funcionar.
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/011.png" /></div>

### MAC

Se o computador estiver executando o MacOS, basta definir o adaptador de rede UsbNcm como o último na ordem de prioridade dos adaptadores de rede.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/012.png" /></div>

As configurações específicas são as seguintes:

**etapa 1**: Selecione `System Settings`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/015.png" /></div>

**etapa 2**: Você verá esta ordem, que vamos alterar.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/016.png" /></div>

**etapa 3**: Arraste até o final e clique nele.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/017.png" /></div>

**etapa 4**: Selecione `Set Service Order`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/018.png" /></div>

**etapa 5**: Arraste NCM para baixo de Wi-Fi e clique em `ok`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/019.png" /></div>

**etapa 6**: Por fim, você deverá ver as configurações mostradas

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/020.png" /></div>

## Recursos

[reCamera OS](https://github.com/Seeed-Studio/reCamera-OS)

[reCamera Série](https://github.com/Seeed-Studio/OSHW-reCamera-Series)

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
