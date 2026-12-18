---
title: Teleoperação por VR do reBot Arm T701 HT
sidebar_label: Teleoperação por VR
description: Controle o reBot Arm T701 HT com controles de VR por USB ou WiFi, verifique os dados dos controles e use o rastreamento de pose do efetuador final e o controle da garra.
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
  date: 12/17/2026
  author: liujunjie
createdAt: '2026-11-19'
url: https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_vr/
updatedAt: '2026-12-17'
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

Use os controles de VR esquerdo e direito para controlar os braços correspondentes do T701 HT, incluindo o rastreamento de pose do efetuador final e o controle da garra. O navegador do headset lê os dados dos controles por meio do WebXR e os envia ao computador via WebSocket. O servidor de transmissão então os encaminha ao controlador dos dois braços via UDP.

:::note[Compatibilidade de dispositivos]

Esta demonstração foi testada e teve seu funcionamento confirmado nos headsets Quest e Pico 4. Ambos usam um navegador de headset compatível com WebXR para se conectar pelo fluxo WebXR → WebSocket → UDP. As instruções abaixo usam o Quest como exemplo e abrangem conexões USB e WiFi.

:::

:::warning[Requisitos de área de jogo e orientação do Pico]

Ao usar o Pico, você deve permanecer dentro da área de jogo de VR configurada no headset e ficar voltado para a mesma direção de quando o headset foi ligado. Ficar fora dessa área ou voltado para outra direção causará o mapeamento incorreto das articulações. Verifique sua posição e a direção para a qual está voltado antes de iniciar a teleoperação.

:::

<section className="section-card">

## Ambiente e conexões

Siga o [Guia de início rápido](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/#instalar-o-SDK) para instalar o SDK, verificar o retorno das articulações e das garras e confirmar as posições zero. Conecte o braço esquerdo à CAN1 e o braço direito à CAN2.

Prepare um headset de VR e ambos os controles. O modo USB também requer um cabo USB de dados; o modo WiFi requer que o headset e o computador estejam na mesma LAN.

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

Use as setas para cima/baixo para selecionar um campo, as setas para a esquerda/direita para ajustá-lo, `E` para editar endereços ou portas e Enter para ativar um botão. Os padrões iniciais são WiFi / 8080, e a interface salva suas configurações. Ao alternar entre modos, selecione primeiro **Stop Server** e depois configure o modo e as portas mostrados na aba correspondente.

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB (com fio)">

#### Conexão e configurações

Ative o modo de desenvolvedor no headset, conecte-o ao computador que executa o SDK com um cabo USB de dados e autorize a depuração USB no headset. Verifique a conexão em outro terminal:

```bash
adb devices
```

O dispositivo deve apresentar o status `device`. Se apresentar `unauthorized`, confirme a autorização no headset. No Ubuntu, caso o `adb` não esteja instalado, instale-o com `sudo apt install adb`.

Configure a interface de transmissão da seguinte forma:

| Configuração | Valor |
| --- | --- |
| Mode | USB |
| Force HTTPS | Falso |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |

#### Iniciar e abrir a página

Selecione **Start Server**. O programa usa `adb reverse` para encaminhar as portas 8080 e 8765 do headset ao computador. Abra esta URL no navegador do headset:

```text
http://localhost:8080/index.html?ws=ws://localhost:8765
```

Defina o campo WebSocket da página como `ws://localhost:8765`. O modo USB usa **HTTP / WS** e não precisa de um certificado HTTPS. Aqui, `localhost` acessa o computador por meio do encaminhamento USB.

#### Inicialização pela linha de comando (opcional)

Sem a interface de transmissão, execute este comando a partir da raiz do SDK. Não o execute junto com um servidor iniciado pela interface:

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb auto
```

</TabItem>
<TabItem value="wifi" label="WiFi (sem fio)">

#### Conexão e configurações

Conecte o headset e o computador que executa o SDK à mesma LAN. Esse modo não requer cabo USB, ADB nem autorização de depuração USB.

No computador, descubra seu IP na LAN e verifique o OpenSSL:

```bash
hostname -I
openssl version
```

Use o IP real do computador nessa LAN, não o endereço de um adaptador Docker ou VPN. No Ubuntu, caso o OpenSSL não esteja instalado, instale-o com `sudo apt install openssl`.

Configure a interface de transmissão da seguinte forma:

| Configuração | Valor |
| --- | --- |
| Mode | WiFi |
| Force HTTPS | Verdadeiro |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |
| Cert File | .certs/quest-controller.crt |
| Key File | .certs/quest-controller.key |

#### Iniciar e abrir a página

Selecione **Start Server**. O modo WiFi usa **HTTPS / WSS**. Se o certificado e a chave privada não existirem, o programa gerará um certificado autoassinado com o OpenSSL.

Abra a URL WiFi exibida na interface no navegador do headset, verificando se ela usa o IP real do computador na LAN. Por exemplo, se o IP do computador for `192.168.1.100`:

```text
https://192.168.1.100:8080/index.html?ws=wss://192.168.1.100:8765
```

Substitua o IP de exemplo pelo IP real do computador. No primeiro acesso, responda ao aviso de certificado autoassinado no navegador e recarregue a página. Defina o campo WebSocket como `wss://ACTUAL_COMPUTER_IP:8765`, não como `localhost` ou `ws://`.

Os valores `0.0.0.0` de HTTP Host e WS Host são endereços de escuta, não endereços a serem abertos no headset. Quando o servidor de transmissão e o controlador dos dois braços são executados no mesmo computador, o destino UDP permanece `127.0.0.1:5005`.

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
| WebSocket | Conectado |
| XR | Em execução |
| Ambos os controles | Rastreando |

A página restaura as configurações de WebSocket salvas. Após alternar entre modos, verifique se o protocolo, o IP e a porta do campo correspondem à aba selecionada e salve as configurações.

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

:::warning[Desobstrua a área de movimento antes de iniciar]

Interrompa a verificação e qualquer outro receptor na porta UDP 5005. Assim que ambos os controles enviarem dados válidos, o braço esquerdo se moverá primeiro, seguido pelo direito, sem uma solicitação de seleção de braço. Fixe o robô, remova as cargas e desobstrua os trajetos de movimento e retorno antes de iniciar. Permaneça junto ao robô e mantenha distância dos pontos de esmagamento.

:::

Em um segundo terminal, a partir da raiz do SDK:

```bash
conda activate t701-ht
cd scripts
python t701_ht_vr_dual_cartesian_qp_control.py
```

Aguarde até que ambos os braços atinjam suas poses iniciais e o terminal exiba `开始控制` (controle iniciado).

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
| A página WiFi não abre | Confirme se o headset e o computador estão na mesma LAN. Use `https://ACTUAL_COMPUTER_IP:8080`, responda ao aviso de certificado e verifique se o computador permite conexões nas portas 8080 e 8765. |
| O WebSocket alterna entre conectando e reconectando | USB usa `ws://localhost:8765` com Force HTTPS desativado; WiFi usa `wss://ACTUAL_COMPUTER_IP:8765`. Verifique se a página restaurou as configurações do outro modo. |
| Não é possível vincular a porta UDP 5005 | Interrompa a verificação, `udp_receiver_test.py` ou outro receptor que esteja usando a porta. |
| Nenhum dado válido de ambos os controles em 10 segundos | O programa é encerrado antes de inicializar os braços. Verifique o rastreamento de ambos os controles, selecione Start XR Stream, verifique a conexão WebSocket e confirme se o destino UDP é `127.0.0.1:5005`. |
| Um braço para de acompanhar | Se um controle não enviar atualizações por mais de 250 ms, o programa interromperá o rastreamento desse lado e comandará o braço a manter a posição. Solte Squeeze e aguarde a recuperação do rastreamento antes de pressioná-lo novamente. |
| O modo de conexão muda após redefinir as configurações | Reset Defaults ou a exclusão da configuração salva restaura WiFi / 8080. Configure novamente o modo e as portas na aba selecionada; alternar entre modos não redefine as portas automaticamente. |

</section>

<section className="section-card">

## Interface gráfica para desktop (opcional)

A interface gráfica para desktop é `Quest_controller_stream/quest_stream_ui.py`. Ela requer a dependência opcional `PyQt5` e usa uma configuração `.quest_stream_ui.json` separada. Os mesmos requisitos de protocolo e endereço USB e WiFi se aplicam; configure-os separadamente na interface gráfica para desktop.

</section>

</div>
