---
description: Los cabezales GPIO de reComputer Jetson exponen 40 pines para conectar LED, interruptores, sensores y módulos Grove a través de la placa portadora Jetson-10-1-A.
title: GPIO y Grove para la serie reComputer
keywords:
  - Edge
  - reComputer
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /reComputer_Jetson_Series_GPIO_Grove
last_update:
  date: 11/21/2022
  author: w0x7ce
no_comments: false
createdAt: '2025-09-03'
updatedAt: '2026-03-24'
url: https://wiki.seeedstudio.com/es/reComputer_Jetson_Series_GPIO_Grove/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# GPIO y Grove para reComputer Jetson

## Extensiones Jetson

Los puertos GPIO (Entrada/Salida de Propósito General) están ubicados en el borde superior de la placa portadora Jetson. Se ve como dos filas largas de pines metálicos donde puedes conectar puertos funcionales como LEDs y interruptores a la placa para control bajo un programa que crees. Estos pines pueden ser utilizados para entrada y salida.

La figura a continuación es la descripción de pines del GPIO de 40 pines en la placa portadora Jetson-10-1-A.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/59.png" alt="pir" width={500} height="auto" /></p>

Podrías querer revisar los detalles sobre los pines de expansión y aprender cómo configurarlos, en la documentación [Configurando el Header de Expansión Jetson](https://docs.nvidia.com/jetson/l4t/index.html#page/Tegra%20Linux%20Driver%20Package%20Development%20Guide/hw_setup_jetson_io.html#) de la Guía del Desarrollador NVIDIA Jetson Linux, aprenderás cómo operar Jetson-IO y agregar soporte para hardware personalizado.

## Conectar Jetson al Sistema Grove

Grove es un conjunto de herramientas de código abierto, modular y listo para usar que aplica el método de bloques de construcción para ensamblar electrónicos. Grove simplifica significativamente el aprendizaje y uso comparado con métodos de aprendizaje tradicionales complejos usando protoboards y varios componentes electrónicos para ensamblar proyectos.

- [Aprende sobre los Sistemas Grove](https://wiki.seeedstudio.com/es/cn/Grove/)

## Creando Más Posibilidades de IA con Grove PiHAT y NVIDIA Jetson Nano

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputerzhongwen/regpio.jpg" alt="pir" width={500} height="auto" /></p>

Si quieres aplicar [Sensores Grove](https://www.seeedstudio.com/category/Grove-c-1003.html) en el Jetson Nano, la mejor manera es adquirir el [grove.py](https://github.com/Seeed-Studio/grove.py/blob/master/doc/README.md) y las [librerías Python](https://github.com/Seeed-Studio/grove.py/blob/master/doc/README.md) que te ayudarán a comenzar con tus proyectos en varios minutos! Haz clic [aquí](https://www.seeedstudio.com/blog/2019/06/13/create-more-ai-possibilities-with-grove-pihat-for-nvidia-jetson-nano/) para más información.



## Recursos

<JetsonLeadQuote
  buttonText="Solicitar presupuesto personalizado"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Soporte Técnico y Discusión de Productos

¡Gracias por elegir nuestros productos! Estamos aquí para proporcionarte diferentes tipos de soporte para asegurar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>