---
title: Teleoperação por VR do reBot Arm T701 HT
sidebar_label: Teleoperação por VR
description: Controle o reBot Arm T701 HT com controles de VR por USB ou WiFi, verifique os dados dos controles e use o rastreamento de pose dos efetuadores finais e o controle das garras.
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
  date: 12/22/2026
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

Use os controles de VR esquerdo e direito para controlar os braços correspondentes do T701 HT, incluindo o rastreamento de pose dos efetuadores finais e o controle das garras. O navegador do headset lê os dados dos controles por meio do WebXR e os envia ao computador via WebSocket. O servidor de transmissão os encaminha ao controlador dos dois braços via UDP.

:::note[Compatibilidade de dispositivos]

Esta demonstração foi testada e teve seu funcionamento confirmado nos headsets Quest e Pico 4. Ambos usam um navegador de headset compatível com WebXR para se conectar pelo fluxo WebXR → WebSocket → UDP. As instruções abaixo usam o Quest como exemplo e abrangem conexões USB e WiFi.

:::

:::warning[Requisitos de área de jogo e orientação do Pico]

Ao usar o Pico, você deve permanecer dentro da área de jogo de VR configurada no headset e ficar voltado para a mesma direção de quando ele foi ligado. Ficar fora dessa área ou voltado para outra direção causará o mapeamento incorreto das articulações. Verifique sua posição e a direção para a qual está voltado antes de iniciar a teleoperação.

:::

<section className="section-card">

## Ambiente e conexões

Siga o [Guia de início rápido](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/#instalar-o-SDK) para instalar o SDK, verificar o retorno das articulações e das garras e confirmar as posições zero. Conecte o braço esquerdo à CAN1 e o braço direito à CAN2.

Prepare um headset de VR e ambos os controles. O modo USB também exige um cabo USB de dados; no modo WiFi, o headset e o computador devem estar na mesma rede local.

Execute os comandos abaixo a partir da raiz do SDK. Em cada novo terminal, retorne a esse diretório e ative o ambiente `t701-ht`.

```bash
conda activate t701-ht
```

### Verificar a conexão

Escolha USB ou WiFi e conclua as verificações desse modo antes de iniciar a interface de transmissão.

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB (com fio)">

No Ubuntu, instale o ADB com `sudo apt install adb`, se necessário. Ative o modo de desenvolvedor e a depuração USB no headset, conecte-o ao computador com um cabo USB de dados e execute o comando a seguir.

```bash
adb devices
```

Se o status for `unauthorized`, permita a depuração USB no headset e execute `adb devices` novamente. Continue quando o status for `device`.

</TabItem>
<TabItem value="wifi" label="WiFi (sem fio)">

Conecte o headset e o computador à mesma rede local. O modo WiFi não exige cabo USB nem ADB.

No Ubuntu, instale o OpenSSL com `sudo apt install openssl`, se necessário. Em seguida, verifique o endereço IP do computador na rede local e a versão do OpenSSL.

```bash
hostname -I
openssl version
```

Anote o endereço IP do computador na rede local compartilhada com o headset. Ignore endereços de adaptadores virtuais, como interfaces Docker ou VPN.

</TabItem>
</Tabs>

</section>

<section className="section-card">

## Iniciar a transmissão

Inicie a interface de transmissão no mesmo terminal.

```bash
python Quest_controller_stream/quest_stream_tui.py
```

Use as setas para cima/baixo para selecionar um campo, as setas para a esquerda/direita para ajustá-lo, `E` para editar endereços ou portas e Enter para ativar um botão. Os padrões iniciais são WiFi / 8080, e a interface salva suas configurações. Ao trocar de modo, selecione primeiro **Stop Server** e depois defina o modo e as portas mostrados na aba correspondente.

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB (com fio)">

#### Configurações de transmissão

| Configuração | Valor |
| --- | --- |
| Mode | USB |
| Force HTTPS | False |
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

#### Configurações de transmissão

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

Abra a URL WiFi exibida na interface no navegador do headset e verifique se ela usa o IP real do computador na rede local. Por exemplo, se o IP do computador for `192.168.1.100`:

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
| WebSocket | Connected |
| XR | Running |
| Ambos os controles | Tracking |

A página restaura as configurações salvas do WebSocket. Após trocar de modo, verifique se o protocolo, o IP e a porta do campo correspondem à aba selecionada e salve as configurações.

</section>

<section className="section-card">

## Verificar os dados dos controles

Selecione **Start Verify** na interface de transmissão do computador. Mova ambos os controles e verifique se a contagem de pacotes aumenta e se os dados de pose e dos botões mudam conforme suas ações.

Em seguida, selecione **Stop Verify**. Mantenha em execução o servidor, a conexão USB ou WiFi selecionada e a transmissão XR do headset. A verificação e o controlador dos dois braços usam a mesma porta UDP 5005 e não podem receber dados simultaneamente.

| Tecla do terminal | Função |
| --- | --- |
| `1` / `2` / `3` / `4` | Abre Controls, Left Hand, Right Hand e Logs. |
| `Tab` | Alterna entre páginas. |
| `Q` | Interrompe o servidor de transmissão e fecha a interface. |

</section>

<section className="section-card">

## Iniciar o controle dos dois braços

:::warning[Desobstrua a área de movimento antes de iniciar]

Interrompa a verificação e qualquer outro receptor na porta UDP 5005. **A inicialização pode começar assim que o primeiro pacote de controle for decodificado, mesmo sem rastreamento válido em ambos os lados ou sem pressionar Squeeze.** Durante a inicialização normal, o braço esquerdo se move primeiro, seguido pelo direito. As posições-alvo iniciais do motor J7 são `+π/2` rad à esquerda e `−π/2` rad à direita.

Fixe o robô, remova as cargas e desobstrua os trajetos de movimento e retorno antes de iniciar. Se a configuração falhar durante o processo, a rotina de saída ainda poderá enviar comandos de retorno à origem a um braço que tenha sido inicializado. Permaneça junto ao robô e mantenha distância dos pontos de esmagamento.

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
| Pressione o botão principal (X no controle esquerdo do Quest, A no direito, ambos exibidos como A no terminal) | Retorna suavemente esse braço aos ângulos iniciais das articulações para esta execução. |
| Pressione `Ctrl+C` no terminal de controle | Tenta retornar as articulações e as garras conectadas à posição zero no modo MIT e, em seguida, solicita a frenagem. Pressione `Ctrl+C` novamente durante o retorno à origem para interrompê-lo e solicitar a frenagem. |

O retorno à origem em VR não tem tempo limite fixo se o retorno continuar chegando, mas uma articulação ou garra não conseguir atingir a posição zero. Verifique o resultado do retorno à origem e a posição real de cada braço. Após o encerramento do controlador, pressione `Q` na interface de transmissão para interromper o servidor e sair.

</section>

<section className="section-card">

## Solução de problemas

| Sintoma | Verificação e ação |
| --- | --- |
| A página USB não abre | Confirme a autorização de depuração USB, o status `device` em `adb devices` e se o servidor de transmissão está em execução. Use `http://localhost:8080`. |
| A página WiFi não abre | Confirme se o headset e o computador estão na mesma rede local. Use `https://ACTUAL_COMPUTER_IP:8080`, responda ao aviso de certificado e verifique se o computador permite conexões nas portas 8080 e 8765. |
| O WebSocket alterna entre Connecting e Reconnecting | O USB usa `ws://localhost:8765` com Force HTTPS desativado; o WiFi usa `wss://ACTUAL_COMPUTER_IP:8765`. Verifique se a página restaurou as configurações do outro modo. |
| Não é possível vincular a porta UDP 5005 | Interrompa a verificação, `udp_receiver_test.py` ou outro receptor que esteja usando a porta. |
| Nenhum pacote de controle decodificável em 10 segundos | O programa é encerrado antes da inicialização dos braços. Verifique Start XR Stream, a conexão WebSocket e o destino UDP `127.0.0.1:5005`. Verifique separadamente se ambos os controles exibem Tracking antes de iniciar. |
| Um braço para de acompanhar o controle | Durante o rastreamento, o programa solicita a manutenção da posição se o pacote mais recente tiver mais de 250 ms ou se a pose for inválida. Solte Squeeze imediatamente. Se continuar pressionando, o movimento poderá ser retomado automaticamente quando o rastreamento for restabelecido. |
| O modo de conexão muda após redefinir as configurações | Reset Defaults ou a exclusão da configuração salva restaura WiFi / 8080. Defina novamente o modo e as portas na aba selecionada; a troca de modo não redefine as portas automaticamente. |

</section>

<section className="section-card">

## Interface para desktop (opcional)

A interface para desktop (`Quest_controller_stream/quest_stream_ui.py`) usa `PyQt5`, incluído em `requirements.txt`, e salva seu próprio arquivo `.quest_stream_ui.json`. Configure os mesmos protocolos e endereços USB ou WiFi separadamente na interface para desktop.

</section>

</div>
