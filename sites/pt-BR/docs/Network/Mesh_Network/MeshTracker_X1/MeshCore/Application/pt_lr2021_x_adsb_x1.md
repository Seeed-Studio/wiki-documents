---
description: Este guia explica como receber transmissões ADS-B de 1090 MHz no MeshTracker X1 e visualizar relatórios de aeronaves no MTools BLE.
title: Rastreamento de aeronaves por ADS-B com o SenseCAP MeshTracker X1
sidebar_label: ADS-B
keywords:
  - ADS-B
  - LR2021
  - MeshTracker X1
  - MeshCore
  - MTools BLE
  - TapTap
  - 1090 MHz
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-FIrst.png
slug: /lr2021_x_adsb_x1
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-12-17T00:00:00.000Z
updatedAt: '2026-12-17'
url: https://wiki.seeedstudio.com/pt-br/lr2021_x_adsb_x1/
---

O SenseCAP MeshTracker X1 usa um rádio Semtech LR2021. Com uma versão do TapTap compatível com ADS-B, um X1 pode receber transmissões de aeronaves próximas em 1090 MHz e enviar relatórios a um celular via Bluetooth.

:::caution
Use esta configuração apenas para recepção passiva e aprendizado. Siga as regulamentações locais e nunca transmita em frequências aeronáuticas. Os relatórios podem estar atrasados ou incompletos. Não use esta tela para navegação ou prevenção de colisões. Providencie outra forma de comunicação enquanto o X1 estiver no modo ADS-B.
:::

## Hardware e aplicativos

- [SenseCAP MeshTracker X1](https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html)
- [Aplicativo MeshCore](https://meshcore.co.uk/) para configurar o X1 e verificar a comunicação em malha após os testes
- [MTools BLE](https://taptap.mtoolstec.com/) para a lista de aeronaves, o radar e os detalhes
- Um local seguro com visão desobstruída do céu

## Instalar o firmware TapTap

### USB com MTools Flasher

**Etapa 1. Selecione a versão para o X1**

Abra o [MTools Firmware Flasher](https://mtoolstec.com/flasher/) e selecione **nRF52840** -> **MeshTracker X1 TapTapFW**.

![MTools Flasher com MeshTracker X1 TapTapFW selecionado e suporte a ADS-B listado nas notas de lançamento](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**Etapa 2. Conecte-se ao bootloader**

1. Conecte o X1 ao computador. Clique em **Enter DFU Mode** e selecione a porta serial do X1, se solicitado.
2. Aguarde o X1 reiniciar no bootloader. A porta serial original pode desaparecer por alguns instantes. Quando a nova porta aparecer, clique em **Connect**, selecione a porta do bootloader do X1 e confirme no navegador.
3. Verifique o status da conexão. 

![Painel de conexão do dispositivo com os controles Connect e Enter DFU Mode antes de conectar o X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**Etapa 3. Grave o firmware e aguarde a reinicialização**

Clique em **Flash Firmware** uma vez. Deixe a aba do navegador aberta e mantenha o cabo conectado até a transferência terminar.

![Botão Flash Firmware antes de conectar o bootloader](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

Aguarde o X1 reiniciar antes de desconectá-lo. Se o registro mostrar `Flash failed`, verifique o dispositivo de destino selecionado e a porta do bootloader antes de tentar novamente.

## Uso do ADS-B

### Alterar o X1 para o modo ADS-B

Mantenha o X1 ligado. Vá para um local seguro ao ar livre com visão desobstruída do céu. Mantenha o celular dentro do alcance do Bluetooth. **Pressione e solte o botão frontal quatro vezes em rápida sucessão.** Ouça o sinal sonoro de mudança de modo. Pressionar mais quatro vezes fará o X1 retornar ao modo MeshCore.

### Visualizar relatórios de aeronaves no MTools BLE

1. Abra **MTools BLE**->**Tool**->**ADS-B**, permita o acesso a dispositivos próximos e selecione seu X1.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-B-MTOOL.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

2. Procure por **NMEA stream confirmed**. Se a tela mostrar **Waiting for aircraft**, deixe o receptor funcionando. A luz verde piscará quando nenhum dado estiver sendo recebido. Leve o X1 para um local com visão desobstruída do céu.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/normal_scanning_status.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

A luz azul piscará quando houver dados sendo recebidos.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/scanned_statis_must_open_sky.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

Verifique **Active** e o tempo decorrido desde o **Report** de cada aeronave. O cache pode manter registros mais antigos. Estes exemplos vêm de três telas observadas no aplicativo.
<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS_B_Airplane.png" width="290" loading="lazy" alt="MTools BLE aircraft list showing four active targets" />
</div>


### Visualizar aeronaves no radar

Toque em **Radar**. Escolha **North up** para manter o norte na parte superior ou **Heading up** para orientar a tela pela direção de deslocamento. Toque em uma aeronave para destacá-la e abra **Details**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/Radar_ADS_B.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>


## Retornar ao MeshCore

Desconecte o MTools BLE. Com o X1 ainda no modo ADS-B, pressione o botão quatro vezes novamente para retornar ao MeshCore.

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

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>