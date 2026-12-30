---
description: Os headers GPIO do reComputer Jetson expõem 40 pinos para conectar LEDs, interruptores, sensores e módulos Grove por meio da placa carrier Jetson-10-1-A.
title: GPIO e Grove para reComputer Série
keywords:
  - Edge
  - reComputer
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /reComputer_Jetson_Series_GPIO_Grove
last_update:
  date: 11/21/2022
  author: w0x7ce
no_comments: false
createdAt: '2023-01-05'
updatedAt: '2026-03-24'
url: https://wiki.seeedstudio.com/pt-br/reComputer_Jetson_Series_GPIO_Grove/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# GPIO e Grove para reComputer Jetson

## Extensões Jetson

As portas GPIO (General Purpose Input/Output) estão localizadas na borda superior da placa carrier Jetson. Elas parecem duas longas fileiras de pinos metálicos, onde você pode conectar portas funcionais como LEDs e chaves à placa para controle por meio de um programa que você criar. Esses pinos podem ser usados para entrada e saída.

A figura abaixo é a descrição dos pinos do GPIO de 40 pinos na placa carrier Jetson-10-1-A.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/59.png" alt="pir" width={500} height="auto" /></p>

Talvez você queira conferir os detalhes sobre os pinos de expansão e aprender como configurá-los, na documentação [Configuring Jetson Expansion Header](https://docs.nvidia.com/jetson/l4t/index.html#page/Tegra%20Linux%20Driver%20Package%20Development%20Guide/hw_setup_jetson_io.html#) do NVIDIA Jetson Linux Developer Guide, você aprenderá como operar o Jetson-IO e adicionar suporte para hardware personalizado.

## Conectar Jetson ao sistema Grove

Grove é um conjunto de ferramentas pronto para uso, modular e de código aberto, que aplica o método de blocos de montar para montar eletrônicos. Grove simplifica significativamente o aprendizado e o uso em comparação com os métodos tradicionais e complexos que utilizam breadboards e vários componentes eletrônicos para montar projetos.

- [Saiba mais sobre os sistemas Grove](https://wiki.seeedstudio.com/cn/Grove/)

## Criando mais possibilidades de IA com Grove PiHAT e NVIDIA Jetson Nano

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputerzhongwen/regpio.jpg" alt="pir" width={500} height="auto" /></p>

Se você quiser aplicar [Grove Sensors](https://www.seeedstudio.com/category/Grove-c-1003.html) no Jetson Nano, a melhor maneira é adquirir o [grove.py](https://github.com/Seeed-Studio/grove.py/blob/master/doc/README.md) e as [Python libraies](https://github.com/Seeed-Studio/grove.py/blob/master/doc/README.md), que o ajudarão a começar seus projetos em vários minutos! Clique [aqui](https://www.seeedstudio.com/blog/2019/06/13/create-more-ai-possibilities-with-grove-pihat-for-nvidia-jetson-nano/) para mais informações.



## Recursos

<JetsonLeadQuote
  buttonText="Solicitar orçamento personalizado"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Suporte Técnico e Discussão de Produtos

Obrigado por escolher nossos produtos! Estamos aqui para lhe oferecer diferentes formas de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>

