---
description: Las preguntas frecuentes de uso de Jetson cubren problemas comunes como el espacio eMMC insuficiente en reComputer y ofrecen pasos prácticos de solución de problemas para los productos de la serie Jetson.
title: Preguntas frecuentes sobre el uso de Jetson
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Jetson_FAQ
last_update:
  date: 07/15/2026
  author: Seraphina
createdAt: '2025-04-11'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/es/Jetson_FAQ/
---


Este documento contiene todas las preguntas frecuentes relacionadas con los productos de la serie Jetson. Será de gran ayuda si tienes algún problema al usar Jetson.

#### P1: Solución de problemas de instalación

Para obtener más información, haz clic [aquí](/es/Troubleshooting_Installation)

#### P2: El espacio restante en la eMMC del reComputer recibido es de solo unos 2 GB. ¿Cómo se soluciona el problema de espacio insuficiente?

Para obtener más información, haz clic [aquí](/es/solution_of_insufficient_space)

#### P3: ¿Cómo se soluciona el problema de compatibilidad entre reComputer y la cámara VEYE?

Para obtener más información, haz clic [aquí](/es/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera)

#### P4: ¿Cómo se soluciona el problema de compatibilidad entre la cámara IMX477 y la placa portadora A603?

Para obtener más información, haz clic [aquí](/es/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board)

#### P5: ¿Cómo se obtiene el registro del sistema de reComputer J30/J40?

Para obtener más información, haz clic [aquí](/es/get_the_system_log_of_recomputer_j30_and_j40)

#### P6: Errores comunes durante el flasheo de Jetson.

Para obtener más información, haz clic [aquí](/es/usb_timeout_during_flash)

#### P7: No puedo usar el puerto USB-A o el puerto Ethernet, o no hay imagen por HDMI después de flashear el dispositivo.
**R:** Comprueba la integridad de los archivos (por ejemplo, proporcionamos las sumas de comprobación SHA256). En algunas placas portadoras (especialmente las de la serie A60X), asegúrate de que el parche del controlador se haya copiado o aplicado correctamente al directorio **Linux_for_tegra**. Algunos archivos requieren permisos de **sudo** y, al copiar directorios, asegúrate de incluir el parámetro **-r** en el comando.

#### P8: Mi sistema se bloqueó, no puede arrancar, muestra una pantalla negra o perdió los controladores de periféricos después de ejecutar los comandos "sudo apt-get update && sudo apt-get upgrade".
**R:** Estos problemas se pueden resumir en la pregunta: **«¿Por qué no puedo actualizar el sistema con apt upgrade en placas portadoras personalizadas?»** La respuesta breve es: **no** ejecutes el comando apt upgrade en placas portadoras **personalizadas o de terceros**. Además, evita ejecutar scripts que incluyan comandos apt upgrade o usar herramientas gráficas de actualización en Ubuntu. Los paquetes Debian del servidor no tienen en cuenta el diseño específico de nuestras placas personalizadas, y forzar la actualización puede causar incompatibilidades que inutilicen el dispositivo. Este proceso solo es compatible con el kit de desarrollo oficial. Para solucionar estos problemas, sigue nuestra guía para volver a flashear JetPack.

#### P9: ¿Cómo puedo actualizar los paquetes de software si me indicaron que no puedo ejecutar apt upgrade? ¿Habrá riesgos de seguridad si no actualizo el software?

Para obtener más información, haz clic [aquí](/es/upgrade_software_packages_for_jetson)

<!-- #### P10: Cómo usar el método OTA (actualización inalámbrica) para actualizar la versión del sistema del dispositivo Jetson. 

Para obtener más información, haz clic [aquí](/es/updating_jetpack_with_ota) -->

#### P11: ¿Qué modificaciones realiza Seeed en el BSP de Jetson de NVIDIA?

Para obtener más información, haz clic [aquí](/es/differences_of_l4t_between_seeed_and_nvidia)

#### P12: ¿Cómo se habilita la interfaz SPI en Jetson-nano?
Para obtener más información, haz clic [aquí](/es/enable_spi_interface_on_jetsonnano)

#### P13: ¿Por qué a veces el sistema no arranca desde el SSD después de completar el proceso de flasheo de Jetson?
Este problema ocurre actualmente al flashear JetPack 5 y NVIDIA lo ha documentado oficialmente. Para consultar la solución, haz clic [aquí.](/es/issue_of_jetpack5_failing_to_boot_from_certain_ssd)

#### P14: ¿Cómo se compila el proyecto de código fuente del BSP de Jetson de Seeed?
Para obtener más información, haz clic [aquí](/es/how_to_build_the_source_code_project_for_seeed_jetson_bsp)

#### P15: ¿Por qué no se puede ejecutar el comando `apt upgrade` en reComputer/reServer?
Los núcleos y controladores de **reComputer/reServer** están personalizados. Si se ejecuta el comando `apt upgrade`, algunos paquetes relacionados con el núcleo y los controladores pueden sustituirse por recursos oficiales de NVIDIA, lo que podría causar problemas de compatibilidad de software. <mark>Por lo tanto, no ejecutes `apt upgrade` en ninguna plataforma Jetson de terceros.</mark>

Puedes consultar las siguientes instrucciones para bloquear las fuentes APT correspondientes. De este modo, si se ejecuta apt upgrade accidentalmente, se minimizará el impacto:
```bash
sudo apt-mark hold <package-name>

### For example: 
sudo apt-mark hold nvidia-l4t-core
```

#### P16: Si reComputer/reServer no tiene el módulo de controlador `.ko` necesario, ¿cómo puedo compilar un controlador que se pueda usar?

Para obtener más información, haz clic [aquí](/es/how_to_build_the_ko_module_for_seeed_jetson)

#### P17：¿Cómo puedo montar en Jetson (JetPack 6) un disco duro externo formateado con exFAT?

Primero, instala las dependencias:
```
sudo apt install build-essential autoconf automake libtool pkg-config
sudo apt install git libfuse-dev
```

Luego, clona y compila el controlador exFAT desde el código fuente:
```
git clone https://github.com/relan/exfat
cd exfat
autoreconf --install
./configure
make
sudo make install
```

A continuación, monta manualmente el disco en un directorio local:
```
lsblk   # Check the device name of your external hard drive

sudo mkdir /media/seeed/tmp-exfat   # Create a mount point
sudo mount.exfat /dev/sda3 /media/seeed/tmp-exfat/
```

Esto monta la unidad externa formateada con exFAT en `/media/seeed/tmp-exfat/` para que se pueda acceder a ella normalmente desde Jetson.

#### P18：¿Cómo se cifra el disco de Jetson antes de flashear la imagen?

Para obtener más información, haz clic [aquí](/es/how_to_encrypt_the_disk_for_jetson)

#### P19：¿Cómo se establece la comunicación entre Jetson y los dispositivos EtherCAT?

Para obtener más información, haz clic [aquí](/es/how_to_establish_the_ethercat_on_jetson)

#### P20： No modifiqué nada relacionado con el núcleo de Jetson, pero durante el arranque Jetson informó de un error relacionado con el UUID y luego entró en la terminal de recuperación.

Para consultar la solución de este problema, haz clic [aquí](/es/deal_the_issue_of_UUID)

#### P21: ¿Cómo se usa la cámara IMX219 en dispositivos NVIDIA Jetson?

Para obtener más información, haz clic [aquí](/es/how_to_use_camera_imx219)

#### P22: ¿Qué cambios aporta JetPack 7.2 al rendimiento de inferencia de Jetson AGX Orin?

Para obtener más información, haz clic [aquí](/es/jetpack72_deep_dive)

#### P23: ¿Cómo se restauran los módulos Wi-Fi como Intel AX210/AX200 o Realtek RTL8852BE después de actualizar a JetPack 7.2?

Para obtener más información, haz clic [aquí](/es/jetpack72_ax210_ax200_wifi_setup_guide)

#### P24: ¿Qué modelos de IA puedo implementar en mi dispositivo Jetson y cómo?

Para obtener más información, haz clic [aquí](/es/ai_robotics_deploy_ai_models_on_jetson)

#### P25: ¿Por qué algunos dispositivos reComputer/reServer con JetPack 5.1.3 pueden dejar de arrancar después de varios inicios y cómo puedo solucionarlo?

Para obtener más información, haz clic [aquí](/es/jetpack5_uefi_boot_failure_fix)

#### P26: ¿Dónde puedo encontrar los cambios recientes en el código fuente del BSP de Jetson de Seeed?

Consulta el [registro de cambios del BSP de Jetson de Seeed](/es/seeed_jetson_bsp_changelog) para conocer los cambios recientes, las placas afectadas, las versiones de L4T y las referencias de confirmaciones. Filtra por período y consulta 10 entradas por página.

## Soporte técnico

¡Gracias por elegir nuestros productos! Estamos **aquí** para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
