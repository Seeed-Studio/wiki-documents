---
description: Acesse a linha de comando da reCamera Pro pelo terminal da WebUI, SSH ou console serial DEBUG UART e saiba quando usar cada um.
title: Terminal, SSH e UART de depuração
keywords:
  - reCamera
  - reCamera Pro
  - terminal
  - SSH
  - UART
  - depuração
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_terminal
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_terminal/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Terminal, SSH e UART de depuração

A reCamera Pro oferece três maneiras de acessar uma linha de comando, cada uma útil em situações diferentes:

| Método | Requer rede | Quando usar |
| --- | --- | --- |
| Console do terminal da WebUI | Sim | Verificações rápidas pelo navegador, sem ferramentas adicionais |
| SSH | Sim | Scripts, transferência de arquivos e sessões longas de desenvolvimento |
| Console serial DEBUG UART | Não | O dispositivo não inicializa, a rede está configurada incorretamente ou você precisa dos logs de inicialização |

## Console do terminal da WebUI

O console do terminal permite acessar diretamente o terminal do sistema da reCamera Pro pela interface Web, sem uma ferramenta SSH adicional.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

Faça login com a seguinte conta padrão:

```bash
Username: root
Password: recamera
```

A mesma página da interface Web também oferece uma visualização dos logs do sistema para inspeção em tempo real, filtragem e download — consulte [Coletar logs](/pt-br/recamera_pro_qa/#coletar-logs-para-suporte).

## SSH

Quando o dispositivo está acessível na rede, o SSH é o método de acesso mais conveniente para desenvolvimento: ele oferece suporte à transferência de arquivos (`scp`), ao encaminhamento de portas e a sessões de longa duração. Em um computador na mesma rede (endereço padrão da Ethernet virtual USB `192.168.42.1`):

```bash
ssh root@192.168.42.1
```

{/* TODO(verify): confirm the SSH default credentials on stock Buildroot firmware (whether root login uses the same password as the WebUI terminal console) and whether SSH is enabled out of the box */}

## Console serial DEBUG UART

A DEBUG UART é dedicada à depuração. Ela funciona sem nenhuma configuração de rede e exibe a saída durante a inicialização, sendo a opção de recuperação quando o dispositivo não inicializa ou o endereço IP é desconhecido.

A taxa de transmissão da porta serial de depuração é **1500000**, e a especificação da interface de hardware é MX1.25. A sequência dos pinos é mostrada abaixo.

![DEBUG_UART_PIN](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_PIN.jpg)

### Conectar a DEBUG UART

1. Prepare um conversor USB para serial. Conecte o TX do conversor ao pino RX do dispositivo e o RX do conversor ao pino TX do dispositivo. Lembre-se de conectar também o GND.
2. Ligue o dispositivo e você verá as informações de depuração do dispositivo no conversor.

![DEBUG_UART_SHOW](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_SHOW.png)

:::note
Configure sua ferramenta serial com uma taxa de transmissão de 1500000. Uma taxa de transmissão incorreta produz uma saída ilegível.
:::

{/* TODO(verify): confirm the DEBUG UART console login account on stock firmware and whether it accepts the same root credentials as the WebUI terminal */}

## Páginas relacionadas

- [Uso da UART](/pt-br/recamera_pro_uart_usage/) — a segunda porta serial na interface de expansão, usada para acionamento pela WebUI e saída de inferência de IA
- [Coletar logs](/pt-br/recamera_pro_qa/#coletar-logs-para-suporte) — reúna logs para solução de problemas e suporte

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diversos tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
