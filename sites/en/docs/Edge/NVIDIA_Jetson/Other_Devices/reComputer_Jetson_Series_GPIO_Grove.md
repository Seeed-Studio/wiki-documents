---
description: "reComputer Jetson GPIO headers expose 40 pins for connecting LEDs, switches, sensors, and Grove modules through the Jetson-10-1-A carrier board."
title: GPIO and Grove for reComputer Series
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
url: https://wiki.seeedstudio.com/reComputer_Jetson_Series_GPIO_Grove/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# GPIO and Grove for reComputer Jetson

## Jetson Extensions

The GPIO (General Purpose Input/Output) ports are located on the top edge of the Jetson carrier board. It looks like two long rows of metal pins where you can attach functioning ports like LEDs and switches to the board for control under a program you create. These pins can be used for input and output.

The figure below is the pin description of the 40-pin GPIO on the Jetson-10-1-A carrier board.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/59.png" alt="pir" width={500} height="auto" /></p>

You might want to check out the details about expansion pins and learn how to configure them, in the [Configuring Jetson Expansion Header](https://docs.nvidia.com/jetson/l4t/index.html#page/Tegra%20Linux%20Driver%20Package%20Development%20Guide/hw_setup_jetson_io.html#) documentation of the NVIDIA Jetson Linux Developer Guide, you'll learn how to operate Jetson-IO and add support for custom hardware.

## Connect Jetson to Grvoe System

Grove is an open source, modulated, ready-to-use toolset which applies the building block method to assemble electronics. Grove significantly simplifies learning and usage compared to traditional complex learning methods using breadboards and various electronic components to assemble projects.

- [Learn about Grove Systems](https://wiki.seeedstudio.com/cn/Grove/)

## Creating More AI Possibilities with Grove PiHAT and NVIDIA Jetson Nano

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputerzhongwen/regpio.jpg" alt="pir" width={500} height="auto" /></p>

If you want to apply [Grove Sensors](https://www.seeedstudio.com/category/Grove-c-1003.html) into the Jetson Nano, the best way is acquiring the [grove.py](https://github.com/Seeed-Studio/grove.py/blob/master/doc/README.md) and [Python libraies](https://github.com/Seeed-Studio/grove.py/blob/master/doc/README.md) which will help you get started with your projects in serval minutes! Click [here](https://www.seeedstudio.com/blog/2019/06/13/create-more-ai-possibilities-with-grove-pihat-for-nvidia-jetson-nano/) for more information.



## Resources

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>

