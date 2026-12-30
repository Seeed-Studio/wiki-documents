---
title: "Integración multicámara GMSL2 de grado automotriz en Jetson"
description: "Curso integral de robótica móvil: 2.1 GMSL2: Integración multicámara de grado automotriz"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gmsl_automotive_grade_multi_camera
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.1 GMSL2: Integración multicámara de grado automotriz

## ¿Qué es GMSL2?

GMSL2 (Gigabit Multimedia Serial Link 2) es una tecnología de serialización y deserialización (SerDes) de alta velocidad de Analog Devices (anteriormente Maxim Integrated), diseñada para transportar vídeo, audio y datos de control en aplicaciones automotrices y otros entornos de alta fiabilidad. A través de un único cable coaxial o par trenzado apantallado (STP), transmite hasta 6 Gbps de datos en sentido directo y, simultáneamente, un canal de control inverso, combinando flujos de vídeo HD, configuración I²C, señales GPIO e incluso alimentación eléctrica (PoC) en un solo cable. En comparación con la primera generación de GMSL, GMSL2 ofrece mejoras significativas en ancho de banda, distancia de transmisión, inmunidad electromagnética y seguridad funcional, y admite la protección de contenido HDCP. Se utiliza ampliamente en cámaras de visión periférica para automóviles, sensores ADAS, pantallas de controladores de dominio y visión para robots industriales: aplicaciones con estrictos requisitos de tiempo real y fiabilidad.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DEq5bdwPZoVFk9x68Bpc55Hknlf.png" alt="Mini-Fakra 4-in-1 cable" /></div>

## GMSL frente a CSI

GMSL y CSI (MIPI CSI-2) no son tecnologías competidoras ni mutuamente excluyentes; son dos tecnologías de interfaz situadas en capas diferentes que suelen funcionar juntas. CSI-2 es un protocolo de interfaz serie para cámaras definido por MIPI Alliance. Especifica el formato para transferir datos de imagen de un sensor a un procesador y se utiliza ampliamente para conexiones cortas a nivel de placa en teléfonos, sistemas embebidos y SoC automotrices. Su capa física se basa en D-PHY o C-PHY, y su distancia de transmisión típica es del orden de centímetros. En cambio, GMSL es una solución SerDes (serializador/deserializador) completa de Analog Devices diseñada para entornos de larga distancia y alta interferencia, como los automotrices, y puede transportar vídeo, señales de control e incluso alimentación a lo largo de 15 metros mediante un único cable coaxial o STP. En un enlace típico de cámara automotriz, ambas se utilizan juntas: el sensor de imagen envía una señal CSI-2 a un serializador GMSL, que la transmite por el cable largo; después, un deserializador GMSL la convierte de nuevo a CSI-2 y la envía al SoC del controlador de dominio. CSI-2 resuelve el problema de protocolo de "cómo transferir datos de imagen entre chips", mientras que GMSL resuelve el problema del enlace físico de "cómo transmitir de forma fiable a largas distancias".

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DDeLbmDJqoh3IpxrMptcQEo4nNh.png" alt="CSI vs GMSL" /></div>

## Lista de hardware

- reComputer Robotics J501 / reComputer mini J501 + placa de expansión GMSL
- Cámara [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html) / SG8S-AR0820 GMSL2
- [Cable Fakra 4 en 1](https://www.seeedstudio.com/Mini-fakra-Coaxial-Cable-4-in-1-0-5m-Female-to-Female-p-6484.html)

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/T5LFbUbVqoARCHxZR37cPey6nOe.png" alt="J501 expansion board" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/XZtGbkTWqorbaNxgzfucztxlnWc.png" alt="Sensing 3G camera" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Hi4Pb2fbFo3SHWxPypecQuNonse.png" alt="Fakra 4-in-1 cable" /> |
|---|---|---|
| reComputer mini J501 + placa de expansión GMSL | Cámara GMSL Sensing 3G | Cable Fakra 4 en 1 |

## Guía de uso

### Conexión del hardware

Sigue el método de conexión que se muestra en el siguiente diagrama para conectar tu cámara GMSL a la placa portadora J501.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/KvirbW6J4okHZixybbgcW0Z5nnh.png" alt="Hardware connection" /></div>

### Selección del árbol de dispositivos

Sigue los pasos siguientes para seleccionar el árbol de dispositivos.

> Nota: El hardware de referencia utilizado en este capítulo es el Seeed reComputer J501 mini con una cámara Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html). En la práctica, elige el árbol de dispositivos que corresponda a tu combinación de hardware; para obtener detalles de configuración, consulta [selección de la configuración GMSL](https://wiki.seeedstudio.com/cn/recomputer_j501_mini_getting_started/#%E6%89%A9%E5%B1%95%E7%AB%AF%E5%8F%A3---gmsl).

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/NK0DbLglwo77zjxFjCbcyr3vn3b.png" alt="Device tree configuration" /></div>

Después de reiniciar el dispositivo, las cámaras conectadas deberían estar visibles si se seleccionó el archivo de árbol de dispositivos correcto:

```bash
ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Sw07bMFXOoGLkBx5qmZc6aBYnBg.png" alt="Video device list" /></div>

### Sincronización multicámara

Esta es la configuración del árbol de dispositivos en la placa portadora J501 utilizada para habilitar cuatro cámaras GMSL. Al arrancar, crea los enlaces CSI/V4L2 para las cuatro cámaras y configura la entrada FSYNC del deserializador MAX96712 junto con las salidas FSYNC MFP7 de los cuatro serializadores MAX96717, de modo que la misma señal de reloj de sincronización se transmite a través del enlace GMSL hasta los pines FSIN/de disparo de las cuatro cámaras, lo que permite que los cuatro sensores realicen exposiciones con una cadencia común a nivel de hardware.

#### Inspección de la topología del controlador multimedia

```bash
media-ctl -d /dev/media0 -p
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/P7A5bCip2ogMpjxrVWNcmw3onub.png" alt="media-ctl topology" /></div>

Este paso verifica que los nodos del sensor, serializador, deserializador, CSI y V4L2 estén conectados.

#### Comprobación de si las cámaras están en uso

```bash
fuser /dev/video0 /dev/video1 /dev/video2 /dev/video3
```

Si no hay salida, las cámaras no están en uso actualmente.

#### Configuración de los formatos del serializador/deserializador

```bash
sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
```

> Nota: Ajusta la resolución para que coincida con las cámaras que tienes conectadas. La siguiente tabla enumera los modelos de cámaras GMSL compatibles con la placa portadora J501 y sus resoluciones correspondientes.

| Modelo de cámara GMSL | Resolución (YUYV8_1X16) | sensor_mode |
|---|---|---|
| SG3S-ISX031C-GMSL2F (Sensing 3G) | 1920×1536 | 0 |
| Modelo GMSL de 2 MP compatible con la placa portadora J501 | 1920×1080 | 1 |
| SG8S-AR0820-GMSL2F | 3840×2160 | 2 |

#### Configuración del formato del nodo V4L2 y del modo del sensor

```bash
for i in 0 1 2 3; do
  sudo v4l2-ctl -d /dev/video${i} \
    --set-fmt-video=width=1920,height=1536,pixelformat=YUYV \
    -c sensor_mode=0
done
```

> El parámetro `sensor_mode` representa diferentes modelos y resoluciones de cámaras GMSL:
>
> - sensor_mode=0 -------> YUYV8_1X16/1920x1536
> - sensor_mode=1 -------> YUYV8_1X16/1920x1080
> - sensor_mode=2 -------> YUYV8_1X16/3840x2160

Comprueba si la configuración se aplicó:

```bash
for i in 0 1 2 3; do
  echo "===== /dev/video${i} ====="
  v4l2-ctl -d /dev/video${i} --get-fmt-video --get-parm
done
```

Salida esperada:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/YB3vbry1joFt6Ix1VfmchRzenzc.png" alt="Format parameter output" /></div>

#### Inicio sincronizado de todas las cámaras

Copia el siguiente script en el J501 y ejecútalo:

```bash
#同时启动多个相机
bash gmsl4_start.sh preview
```

> Nota: Si tu modelo de cámara GMSL no es la Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html), cambia los parámetros de resolución del script `WIDTH, HEIGHT, FPS = 1920, 1536, 30` para que coincidan con la resolución real.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/BeIUbjExDoZ6VkxZLxxc933un9o.gif" alt="Four-channel synchronized preview" /></div>

##### Ejecutar el código

> **Nota**: sustituye `<Jetson IP>` por la IP real de tu Jetson. Para encontrarla, ejecuta `hostname -I` en el Jetson; no reutilices una dirección fija.

El script está incluido en este repositorio en `code/2.1_gmsl2/gmsl4_start.sh` (del archivo adjunto de Feishu 2.1, aproximadamente 16 KB). Admite cinco modos: `preview / stream / verify / stop / status`.

1. Copia el script de este repositorio al Jetson (dirección remota `<Jetson IP>`, usuario `seeed`):

   ```bash
   scp docs/M02-Fundamentals-of-Vision-Systems/code/2.1_gmsl2/gmsl4_start.sh seeed@<Jetson IP>:~/
   ```

2. Dale permisos de ejecución:

   ```bash
   ssh seeed@<Jetson IP> 'chmod +x ~/gmsl4_start.sh'
   ```

3. Inicia la vista previa de las cuatro cámaras:

   ```bash
   ssh seeed@<Jetson IP> 'bash ~/gmsl4_start.sh preview'
   ```

El script está configurado de forma predeterminada para la SG3S-ISX031C-GMSL2F a 1920×1536@30 (el script establece `WIDTH, HEIGHT, FPS = 1920, 1536, 30`) y preconfigura `sensor_mode=0`. Si utilizas otro modelo, primero cambia `WIDTH, HEIGHT, FPS` dentro del script a la resolución real de ese modelo (consulta la tabla de modelos anterior) y, después, ejecútalo.

El modo `preview` requiere una pantalla conectada al Jetson (X11 local). Si no tienes una pantalla, ejecuta `bash gmsl4_start.sh verify` para realizar una autocomprobación sin pantalla.

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
