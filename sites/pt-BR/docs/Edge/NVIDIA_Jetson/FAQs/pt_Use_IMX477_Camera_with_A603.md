---
description: Use a câmera IMX477 de 12.3MP com a placa carrier A603 Jetson baixando o pacote de drivers e regravando o JetPack para ativar a entrada da câmera.
title: Usar Câmera IMX477 com Placa Carrier A603 Jetson
keywords:
  - reComputer
  - IMX477 Camera
  - A603
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Use_IMX477_Camera_with_A603_Jetson_Carrier_Board
last_update:
  date: 05/22/2024
  author: Youjiang
createdAt: '2023-01-16'
updatedAt: '2026-03-16'
url: https://wiki.seeedstudio.com/pt-br/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board/
---

## Jetpack 5.1.2

Se você precisar usar a câmera IMX477, faça o download [deste pacote de driver](https://szseeedstudio-my.sharepoint.cn/:u:/g/personal/youjiang_yu_szseeedstudio_partner_onmschina_cn/ERJdh3pvdYZOqJWugsnMJKEBMkGXtU8ngY03kJeLDWSkLw?e=TuLWmL) e siga [este tutorial](https://wiki.seeedstudio.com/pt-br/reComputer_A603_Flash_System/) para reinstalar o sistema Jetpack.

:::caution
Observe que você precisa usar o BSP para [ **JP5.1.2** ](https://developer.nvidia.com/embedded/jetson-linux-r3541).
:::

## Jetpack 6.0

Se você precisar usar a câmera IMX477, faça o download [deste pacote de driver](https://szseeedstudio-my.sharepoint.cn/:u:/g/personal/youjiang_yu_szseeedstudio_partner_onmschina_cn/ETIsoZ25I69KsSiA6TweK4UBVfo7gBrvPyKX9pJ68J8oIA?e=a9uumE) e siga [este tutorial](https://wiki.seeedstudio.com/pt-br/reComputer_A603_Flash_System/) para reinstalar o sistema Jetpack.

:::caution
Observe que você precisa usar o BSP para [ **JP6.0** ](https://developer.nvidia.com/embedded/jetson-linux-r363).
:::

Após a conclusão da gravação do sistema, conecte a câmera CSI e use o seguinte comando para iniciar a câmera:

```bash
nvgstcapture-1.0 --sensor-id=0
```

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/camera.png" alt="Módulo de câmera IMX477 conectado à placa de suporte Jetson A603 no Jetpack 6.0" /></div>


## Jetpack 6.2

Se você precisar usar a câmera IMX477, faça o download [deste pacote de driver](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQC58VP43oyWQY48K__qIXBsAfz5meLpWtldH6SML_BgvCE?e=dXXvuK) e siga [este tutorial](https://wiki.seeedstudio.com/pt-br/reComputer_A603_Flash_System/) para reinstalar o sistema Jetpack.

:::caution
Observe que você precisa usar o BSP para [ **JP6.2** ](https://developer.nvidia.com/embedded/jetson-linux-r3643).
:::

## Suporte Técnico e Discussão de Produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>