---
description: Conecte a reCamera Pro à sua rede Wi-Fi, encontre seu endereço IP na LAN e passe da conexão USB direta para o gerenciamento totalmente sem fio.
title: Acesse o dispositivo via Wi-Fi
keywords:
  - reCamera
  - reCamera Pro
  - Wi-Fi
  - acesso sem fio
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_wifi_access
sku: 10003420
sidebar_position: 3
sidebar_label: 'Conectar via Wi-Fi'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_wifi_access/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Acesse o dispositivo via Wi-Fi

Inicialmente, você acessa a reCamera Pro pelo cabo USB Type-C no endereço `192.168.42.1`. Para permitir que o dispositivo acesse a Internet ou gerenciá-lo de qualquer lugar da sua rede local, conecte-o ao Wi-Fi e passe a usar seu endereço IP na LAN.

## 1. Conecte-se a uma rede Wi-Fi

1. Faça login na interface web (consulte o [guia de início rápido](/pt-br/recamera_pro_getting_started/) caso ainda não tenha feito isso).
2. Clique em **Device Info** na barra de navegação à esquerda.
3. Abra **Network Settings**. A reCamera Pro tem um módulo Wi-Fi integrado — ative o Wi-Fi se estiver desativado, e o sistema procurará redes próximas.
4. Selecione o SSID da sua rede Wi-Fi, digite a senha e conecte-se.

![Diagrama das etapas de configuração da rede sem fio](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_wifi_setting.png)

## 2. Encontre o endereço IP do dispositivo na LAN

Após a conexão, clique no ícone de informações da rede conectada (o ponto de exclamação à direita) para visualizar informações detalhadas da rede — o endereço IP atribuído, o endereço MAC e outros dados.

![Diagrama de visualização dos detalhes do Wi-Fi](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/wifi_details.png)

![Detalhes da rede em Device Info](https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png)

## 3. Passe para o acesso sem fio e verifique

1. Em um computador conectado à **mesma rede local**, abra um navegador e acesse o IP da LAN que você acabou de encontrar, por exemplo, `http://192.168.4.200`.
2. Faça login com sua senha de administrador — você deverá acessar a mesma interface web que usou via USB.
3. Abra **Real-time Preview** e clique em **Start** para confirmar que o vídeo também é transmitido via Wi-Fi.

:::tip Desconecte o cabo USB para uma operação totalmente sem fio
Quando a interface web estiver funcionando pelo IP da LAN, você poderá **desconectar o cabo USB Type-C** com segurança. A conexão USB transporta apenas dados — o dispositivo continua funcionando com sua própria fonte de alimentação.
:::

:::note A alimentação ainda é necessária
A remoção do cabo USB **não** interrompe a alimentação: a reCamera Pro deve permanecer conectada à sua fonte de alimentação de 12 V CC (ou a outra fonte de alimentação adequada) para continuar funcionando.

{/* TODO(verify): confirm supported power options when the USB cable is unplugged (DC barrel only, or also PD over Type-C) and state them explicitly here. */}
:::

## Observações

- Se o computador e o dispositivo estiverem em redes diferentes (por exemplo, SSIDs de 2,4 GHz e 5 GHz que isolam os clientes, ou uma rede de convidados), o IP da LAN poderá ficar inacessível — conecte ambos à mesma rede.
- O endereço Wi-Fi pode mudar quando o dispositivo se reconectar. Para uma instalação permanente, reserve um endereço fixo para o MAC do dispositivo no roteador e conclua o restante da configuração de rede em [Rede, horário e controle de acesso](/pt-br/recamera_pro_device_info/).
- Falhas de conexão durante esta etapa: consulte [Solução de problemas por sintoma](/pt-br/recamera_pro_qa/#solução-de-problemas-por-sintoma).

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
