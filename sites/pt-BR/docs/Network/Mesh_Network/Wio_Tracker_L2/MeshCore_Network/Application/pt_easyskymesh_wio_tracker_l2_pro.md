---
description: Este guia explica como gravar o firmware EasySkyMesh no Wio Tracker L2 Pro e configurar recursos de economia de energia para redes MeshCore de baixo consumo e aplicações IoT.
title: Economia de energia
keywords:
  - MeshCore
  - EasySkyMesh
  - Wio Tracker L2 Pro
  - Economia de energia
  - Baixo consumo de energia
  - Rede mesh LoRa
  - Firmware IoT
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png
slug: /easyskymesh_wio_tracker_l2_pro
sku: 100029766
sidebar_position: 1
last_update:
  date: 12/29/2026
  author: Michelle Huang
createdAt: 2026-12-29T00:00:00.000Z
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/pt-br/easyskymesh_wio_tracker_l2_pro/
---

# Firmware IoT EasySkyMesh para Wio Tracker L2 Pro

O [EasySkyMesh](https://github.com/IoTThinks/EasySkyMesh) adiciona gerenciamento de energia e envio de dados de sensores ao [MeshCore](https://meshcore.io/). No Wio Tracker L2 Pro, você pode usar o rádio com um celular ou computador, retransmitir pacotes como repetidor ou hospedar uma sala de bate-papo compartilhada.

![Hardware Wio Tracker L2 Pro com sua tela sensível ao toque e antena](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png)

## Gravação do firmware

### Preparação do hardware

- [Wio Tracker L2 Pro](https://wiki.seeedstudio.com/pt-br/meshtastic_wio_tracker_l2_intro/) com a antena LoRa conectada
- Cabo de dados USB tipo C
- Computador com Chrome ou Edge para desktop

Exporte sua configuração atual antes de gravar o firmware. A mudança do Meshtastic substitui o firmware existente. Guarde uma cópia das suas configurações se planeja [voltar ao Meshtastic](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l2/).

### Selecionar e compilar o firmware EasySkyMesh

1. Abra o [EasySkyMesh Build & Flash](https://easyskymesh.com/).
2. Defina **Release** como **PowerSaving-v18**. Desmarque **Built only** e **In progress** para ver todos os destinos.
3. Digite `Wio_Tracker_L2` em **Target**. Expanda **wio-tracker-l2** se necessário.
4. Escolha uma linha da tabela e clique em **Build** nessa linha. Aguarde a conclusão da compilação.

| O que você deseja fazer | Destino |
| --- | --- |
| Conectar um celular via Bluetooth Low Energy | `Wio_Tracker_L2_companion_radio_ble` |
| Conectar um computador via USB | `Wio_Tracker_L2_companion_radio_usb` |
| Retransmitir pacotes entre nós | `Wio_Tracker_L2_repeater` |
| Hospedar um bate-papo em grupo | `Wio_Tracker_L2_room_server` |

![EasySkyMesh mostrando os quatro destinos do Wio Tracker L2 em PowerSaving-v18](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/l2-targets.png)

### Gravar via USB

1. Conecte o L2 Pro ao computador. Feche qualquer monitor serial que esteja usando o dispositivo.
2. Clique em **Flash** para a compilação concluída. Para uma primeira instalação ou uma mudança de outra família de firmware, escolha a opção de instalação nova. Para uma atualização compatível com a mesma função, escolha a opção de atualização e deixe **Erase device** desmarcada.
3. Selecione a porta serial do L2 Pro na janela do navegador e clique em **Connect**. Mantenha o cabo conectado até que a ferramenta de gravação informe que a operação foi concluída.
4. Reinicie o dispositivo se ele não reiniciar automaticamente.

#### Alternativa: MeshCore Web Flasher

Se você baixou a compilação para ESP32-S3, abra o [MeshCore Web Flasher](https://meshcore.io/flasher) e selecione **Custom Firmware**.

![Opção Custom Firmware na lista de dispositivos do MeshCore Web Flasher](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Choose_Custom_Firmware_MeshCore_EasySkyMesh.png)

Selecione o arquivo do L2 terminado em `freshInstall-merged.bin` para uma nova instalação ou `upgrade.bin` para uma atualização compatível. Confira a placa e a função no nome do arquivo antes de clicar em **Flash**. Escolha a porta serial USB e aguarde a conclusão.

### Verificar a instalação

Para um dispositivo complementar, abra o [aplicativo MeshCore](https://app.meshcore.nz/) e conecte-se usando o meio de conexão selecionado. Para um repetidor ou servidor de sala, abra o console do dispositivo e execute `powersaving` para verificar se o firmware responde.

Antes de transmitir, selecione uma configuração predefinida de rádio permitida na sua região. Use a mesma configuração em um segundo nó MeshCore. Para um dispositivo complementar BLE ou USB, envie uma mensagem de teste e confirme que o outro nó a recebe.

## Economia de energia

Uma nova instalação do PowerSaving ativa a economia de energia por padrão. Uma atualização pode manter as configurações anteriores. Verifique o estado atual antes de alterá-lo.

### Firmware do dispositivo complementar

Se o dispositivo complementar disponibilizar a CLI do PowerSaving, use o comando a seguir para selecionar o perfil de recepção equilibrado.

```text
set radio.rxps balanced
```

Teste o recebimento de mensagens com a tela inativa antes de confiar nessa configuração em campo.

### Firmware do repetidor e do servidor de sala

Abra o console administrativo do nó. Para administração remota, entre primeiro como administrador.

![Abertura do console de administração do repetidor MeshCore](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/EasySkyMesh_Powersaving_On.png)

Execute o comando a seguir para verificar o estado atual.

```text
powersaving
```

Se a economia de energia estiver desativada, ative-a e verifique novamente.

```text
powersaving on
powersaving
```

Confirme que a resposta informa que a economia de energia está ativada. Após reiniciar, repita a verificação e confirme que o nó ainda retransmite pacotes ou hospeda a sala.

## Suporte técnico e discussão sobre produtos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      border="0"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
