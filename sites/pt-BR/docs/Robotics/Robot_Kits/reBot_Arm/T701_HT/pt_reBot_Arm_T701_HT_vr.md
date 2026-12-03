---
title: Teleoperação por VR do reBot Arm T701 HT
sidebar_label: Teleoperação por VR
description: Controle o reBot Arm T701 HT com controles de VR por USB ou WiFi, verifique os dados dos controles e use o rastreamento da pose do efetuador final e o controle da garra.
keywords:
  - reBot
  - T701 HT
  - VR
  - Quest
  - Pico
  - Teleoperação de dois braços
  - WebXR
slug: /rebot_t701_ht_vr
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
aliases:
  - /rebot_t701_ht_quest
translation:
  skip: [zh-CN]
last_update:
  date: 11/26/2026
  author: liujunjie
createdAt: '2026-11-19'
url: https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_vr/
updatedAt: '2026-11-23'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Teleoperação por VR do reBot Arm T701 HT

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

Use os controles de VR esquerdo e direito para controlar os braços correspondentes do T701 HT, incluindo o rastreamento da pose do efetuador final e o controle da garra. O navegador do headset lê os dados dos controles por meio do WebXR e os envia ao computador via WebSocket. O servidor de transmissão os encaminha ao controlador dos dois braços via UDP.

:::note[Compatibilidade de dispositivos]

Esta demonstração foi testada e seu funcionamento confirmado nos headsets Quest e Pico 4. Ambos usam um navegador de headset compatível com WebXR para se conectar pelo fluxo WebXR → WebSocket → UDP. As instruções abaixo usam o Quest como exemplo e abrangem conexões USB e WiFi.

:::

:::warning[Requisitos de área de jogo e orientação do Pico]

Ao usar o Pico, você deve permanecer dentro da área de jogo de VR configurada no headset e ficar voltado para a mesma direção de quando o headset foi ligado. Ficar fora dessa área ou voltado para outra direção causará o mapeamento incorreto das articulações. Verifique sua posição e a direção para a qual está voltado antes de iniciar a teleoperação.

:::

<section className="section-card">

## Ambiente e conexões

Obtenha o SDK e instale suas dependências seguindo as [instruções de instalação do guia de início rápido do T701 HT](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/#instalar-o-SDK). Conclua o mapeamento serial, verifique o retorno das articulações e das garras e defina as posições zero. O braço esquerdo usa CAN1 e o direito usa CAN2.

Prepare um headset de VR e ambos os controles. O modo USB também requer um cabo de dados USB; o modo WiFi requer que o headset e o computador estejam na mesma rede local.

Execute os comandos abaixo a partir da raiz do SDK. Em cada novo terminal, retorne a esse diretório e ative o ambiente `t701-ht`.

```bash
conda activate t701-ht
```

</section>

<section className="section-card">

## Iniciar a transmissão

No primeiro terminal, inicie a interface de transmissão:

```bash
python Quest_controller_stream/quest_stream_tui.py
```

Use as setas para cima/baixo para selecionar um campo, as setas para a esquerda/direita para ajustá-lo, `E` para editar endereços ou portas e Enter para ativar um botão. Os padrões iniciais são WiFi / 8080, e a interface salva suas configurações. Ao alternar entre modos, selecione **Stop Server** primeiro e, em seguida, defina o modo e as portas mostrados na aba correspondente.

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB (com fio)">

#### Conexão e configurações

Ative o modo de desenvolvedor no headset, conecte-o ao computador que executa o SDK com um cabo de dados USB e autorize a depuração USB no headset. Verifique a conexão em outro terminal:

```bash
adb devices
```

O dispositivo deve apresentar o status `device`. Se apresentar `unauthorized`, confirme a autorização no headset. No Ubuntu, se o `adb` não estiver instalado, instale-o com `sudo apt install adb`.

Configure a interface de transmissão da seguinte forma:

| Configuração | Valor |
| --- | --- |
| Mode | USB |
| Force HTTPS | False |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |

#### Iniciar e abrir a página

Selecione **Start Server**. O programa usa `adb reverse` para encaminhar as portas 8080 e 8765 do headset para o computador. Abra esta URL no navegador do headset:

```text
http://localhost:8080/index.html?ws=ws://localhost:8765
```

Defina o campo WebSocket da página como `ws://localhost:8765`. O modo USB usa **HTTP / WS** e não precisa de um certificado HTTPS. Nesse caso, `localhost` acessa o computador por meio do encaminhamento USB.

#### Inicialização pela linha de comando (opcional)

Sem a interface de transmissão, execute este comando a partir da raiz do SDK. Não o execute junto com um servidor iniciado pela interface:

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb auto
```

</TabItem>
<TabItem value="wifi" label="WiFi (sem fio)">

#### Conexão e configurações

Conecte o headset e o computador que executa o SDK à mesma rede local. Esse modo não requer cabo USB, ADB nem autorização de depuração USB.

No computador, encontre seu IP na rede local e verifique o OpenSSL:

```bash
hostname -I
openssl version
```

Use o IP real do computador nessa rede local, não o endereço de um adaptador Docker ou VPN. No Ubuntu, se o OpenSSL não estiver instalado, instale-o com `sudo apt install openssl`.

Configure a interface de transmissão da seguinte forma:

| Configuração | Valor |
| --- | --- |
| Mode | WiFi |
| Force HTTPS | True |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |
| Cert File | .certs/quest-controller.crt |
| Key File | .certs/quest-controller.key |

#### Iniciar e abrir a página

Selecione **Start Server**. O modo WiFi usa **HTTPS / WSS**. Se o certificado e a chave privada não existirem, o programa gerará um certificado autoassinado com o OpenSSL.

Abra a URL WiFi exibida na interface no navegador do headset, verificando se ela usa o IP real do computador na rede local. Por exemplo, se o IP do computador for `192.168.1.100`:

```text
https://192.168.1.100:8080/index.html?ws=wss://192.168.1.100:8765
```

Substitua o IP do exemplo pelo IP real do computador. No primeiro acesso, responda ao aviso de certificado autoassinado no navegador e recarregue a página. Defina o campo WebSocket como `wss://ACTUAL_COMPUTER_IP:8765`, não como `localhost` ou `ws://`.

Os valores `0.0.0.0` de HTTP Host e WS Host são endereços de escuta, não endereços para abrir no headset. Quando o servidor de transmissão e o controlador dos dois braços são executados no mesmo computador, o destino UDP permanece `127.0.0.1:5005`.

#### Inicialização pela linha de comando (opcional)

Sem a interface de transmissão, execute este comando a partir da raiz do SDK. Não o execute junto com um servidor iniciado pela interface. `--adb never` desativa o encaminhamento ADB e ativa automaticamente HTTPS / WSS.

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb never
```

</TabItem>
</Tabs>

Após conectar-se pelo modo selecionado, selecione **Start XR Stream** na página do headset. Verifique os seguintes valores de status:

| Status da página | Valor esperado |
| --- | --- |
| WebSocket | Connected |
| XR | Running |
| Ambos os controles | Tracking |

A página restaura as configurações salvas do WebSocket. Após alternar entre modos, verifique se o protocolo, o IP e a porta do campo correspondem à aba selecionada e salve as configurações.

</section>

<section className="section-card">

## Verificar os dados dos controles

Selecione **Start Verify** na interface de transmissão do computador. Mova ambos os controles e verifique se a contagem de pacotes aumenta e se os dados de pose e dos botões mudam conforme suas ações.

Em seguida, selecione **Stop Verify**. Mantenha o servidor, a conexão USB ou WiFi selecionada e a transmissão XR do headset em execução. A verificação e o controlador dos dois braços usam a mesma porta UDP 5005 e não podem receber dados simultaneamente.

| Tecla do terminal | Função |
| --- | --- |
| `1` / `2` / `3` / `4` | Abre Controls, Left Hand, Right Hand e Logs. |
| `Tab` | Alterna entre páginas. |
| `Q` | Interrompe o servidor de transmissão e fecha a interface. |

</section>

<section className="section-card">

## Iniciar o controle dos dois braços

:::warning[Desobstrua a área de movimento antes de começar]

Interrompa a verificação, `udp_receiver_test.py` e qualquer outro receptor UDP na porta 5005. Após receber os dados dos controles, o programa move o braço esquerdo e depois o direito para suas poses iniciais de VR. Fixe o robô, remova as cargas e desobstrua a área de movimento e o trajeto de retorno. Permaneça junto ao robô e mantenha distância dos pontos de esmagamento das articulações e das garras.

:::

Em um segundo terminal, a partir da raiz do SDK:

```bash
conda activate t701-ht
cd scripts
python t701_ht_vr_dual_cartesian_qp_control.py
```

Este comando controla ambos os braços diretamente, sem um menu de seleção de braço. Os braços esquerdo e direito usam `T701-HT_robot_param/T701-HT_left.yaml` e `T701-HT_right.yaml`, respectivamente.

Aguarde a conclusão dos movimentos iniciais e a exibição da mensagem de início do controle pelo programa. Em seguida, use os seguintes controles:

| Entrada | Comportamento do robô |
| --- | --- |
| Mantenha **Squeeze** pressionado no controle esquerdo ou direito | O braço correspondente acompanha a pose do controle. |
| Solte **Squeeze** | Mantém a posição atual. |
| Use **Trigger** enquanto mantém Squeeze pressionado | Abre ou fecha a garra correspondente. |
| Pressione o botão principal, identificado como A no programa | Retorna suavemente esse braço aos ângulos iniciais das articulações para esta execução. |
| Pressione `Ctrl+C` no terminal de controle | Retorna os braços à posição zero no modo MIT e para os motores. Aguarde a conclusão do desligamento. |

Após o encerramento do controlador, pressione `Q` na interface de transmissão para parar o servidor e sair.

</section>

<section className="section-card">

## Solução de problemas

| Sintoma | Verificação e ação |
| --- | --- |
| A página USB não abre | Confirme a autorização de depuração USB, o status `device` do dispositivo em `adb devices` e se o servidor de transmissão está em execução. Use `http://localhost:8080`. |
| A página WiFi não abre | Confirme se o headset e o computador estão na mesma rede local. Use `https://ACTUAL_COMPUTER_IP:8080`, responda ao aviso de certificado e verifique se o computador permite conexões nas portas 8080 e 8765. |
| O WebSocket alterna entre Connecting e Reconnecting | O USB usa `ws://localhost:8765` com Force HTTPS desativado; o WiFi usa `wss://ACTUAL_COMPUTER_IP:8765`. Verifique se a página restaurou as configurações do outro modo. |
| Não é possível vincular a porta UDP 5005 | Interrompa a verificação, `udp_receiver_test.py` ou outro receptor que esteja usando a porta. |
| Nenhum pacote dos controles é recebido em até 10 segundos após a inicialização | Selecione Start XR Stream no headset, verifique se o WebSocket está conectado e defina o destino UDP como `127.0.0.1:5005`. O programa é encerrado antes de inicializar os braços. |
| O modo de conexão muda após redefinir as configurações | Reset Defaults ou a exclusão da configuração salva restaura WiFi / 8080. Defina novamente o modo e as portas na aba selecionada; a alternância entre modos não redefine as portas automaticamente. |

</section>

<section className="section-card">

## Interface gráfica para desktop (opcional)

A interface gráfica para desktop é `Quest_controller_stream/quest_stream_ui.py`. Ela requer a dependência opcional `PyQt5` e usa uma configuração separada em `.quest_stream_ui.json`. Os mesmos requisitos de protocolo e endereço USB e WiFi se aplicam; configure-os separadamente na interface gráfica para desktop.

</section>

</div>
