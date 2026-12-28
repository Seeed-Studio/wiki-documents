---
description: "Preguntas frecuentes sobre reCamera 2002 Serie: restablecimiento de fábrica, actualización de firmware, controlador USB NCM, Wi-Fi, IP estática, Node-RED, conversión de modelos, SDK, sustitución de lentes, alimentación PoE, accesorios y problemas de RTSP y detección de cámaras."
title: Preguntas frecuentes sobre reCamera 2002 Serie
sidebar_label: Preguntas frecuentes
keywords:
  - Borde
  - reCamera
  - reCamera 2002
  - Preguntas frecuentes
  - Preguntas y respuestas
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_basic_qa
sku: 102991897,102991896,102991894,102991895,101991223,102991898,101991224,102991899
sidebar_position: 7
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/es/recamera_basic_qa/
---

# Preguntas frecuentes sobre reCamera 2002 Serie

Preguntas frecuentes sobre reCamera 2002 Serie. Si tu pregunta no aparece aquí, consulta [Recopilar registros y contactar con soporte](#recopilar-registros--contactar-con-soporte) al final de esta página.

## 1. ¿Cómo restablezco el dispositivo?

Consulta las instrucciones de restablecimiento de fábrica: https://wiki.seeedstudio.com/es/recamera_getting_started/#restablecimiento-de-fábrica

## 2. ¿Cómo actualizo el firmware?

Consulta https://wiki.seeedstudio.com/es/recamera_os_version_control/

## 3. ¿Qué debo hacer si no se reconoce el controlador NCM?

Primero, asegúrate de que el firmware esté actualizado a la versión más reciente. Si sigue sin funcionar, consulta https://wiki.seeedstudio.com/es/recamera_network_connection/#configuración-de-red-USB

## 4. ¿Por qué no puedo conectarme a Wi-Fi?

Primero, confirma que la versión de reCamera que compraste sea compatible con Wi-Fi. Por ejemplo, "2002w" es la versión con Wi-Fi: la "w" significa Wi-Fi. La versión 2002 normal y la versión HQ PoE no tienen funcionalidad Wi-Fi. Si sigues sin poder conectarte a Wi-Fi, escribe a nuestro correo de soporte técnico **techsupport@seeed.io** y adjunta capturas de pantalla.

## 5. ¿Cómo configuro una IP estática?

Consulta https://wiki.seeedstudio.com/es/configure_static_ip_on_recamera/

## 6. ¿Qué debo hacer si Node-RED falla?

Prueba a restablecer el dispositivo: https://wiki.seeedstudio.com/es/recamera_getting_started/#restablecimiento-de-fábrica

Si el restablecimiento no ayuda, comprueba si tu flujo de Node-RED es demasiado complejo. Debido al rendimiento limitado del dispositivo, un flujo de trabajo demasiado complejo también puede provocar que Node-RED falle.

## 7. ¿Cómo convierto un modelo?

Consulta https://wiki.seeedstudio.com/es/recamera_model_export_online/

## 8. ¿Dónde puedo obtener el SDK?

Está en este repositorio: https://github.com/Seeed-Studio/reCamera-OS

## 9. ¿Dónde están los archivos 3D / archivos CAD?

Todos están en este repositorio: https://github.com/xr686/OSHW-reCamera-Series

## 10. ¿Puedo sustituir la lente?

Solo la versión reCamera HQ PoE permite sustituir la lente. La lente utiliza una montura M12 estándar.

## 11. ¿Cuál es la especificación de alimentación PoE?

48V, 0.12A.

## 12. ¿Puedo comprar accesorios por separado?

Sí. Actualmente puedes encontrar todos los accesorios de reCamera Serie aquí: https://wiki.seeedstudio.com/es/recamera/

## 13. ¿Cómo utilizo RTSP?

Utiliza el nodo RTSP en Node-RED y descarga el reproductor multimedia VLC en tu ordenador. Introduce la dirección RTSP junto con el nombre de usuario y la contraseña, y verás la transmisión RTSP en directo.

## 14. El nodo de la cámara muestra "Not Found Camera Device"

reCamera 2002 Serie utiliza un diseño modular: las tres PCB están conectadas íntegramente mediante conectores BTB (placa a placa). Si el dispositivo recibe un golpe externo o sufre vibraciones intensas, un conector BTB puede soltarse. Puedes retirar la cubierta frontal de la lente y comprobar si los conectores BTB están sueltos; si lo están, presiónalos firmemente para volver a colocarlos en su sitio. Si el problema persiste, contacta con nosotros para recibir servicio posventa.

## Recopilar registros y contactar con soporte

Si ninguna de las respuestas anteriores resuelve tu problema, recopila los registros del dispositivo y envíalos a nuestro equipo de soporte técnico.

Inicia sesión en el dispositivo mediante SSH (sustituye `<device-ip>` por la dirección IP de tu reCamera; la contraseña predeterminada es `recamera`):

```bash
# Pack the available system logs into one archive
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; logread > /tmp/logread.log 2>/dev/null; tar -czf /tmp/recamera-2002-logs.tar.gz -C /var/log . /tmp/dmesg.log /tmp/logread.log 2>/dev/null"

# Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/recamera-2002-logs.tar.gz .
```

:::note
Las ubicaciones exactas de los registros varían según la versión de reCamera OS. El comando anterior combina las fuentes de registro genéricas —`dmesg`, `logread` (si está disponible) y `/var/log`— y omite las que no existen.
:::

Envía el archivo de registros por correo electrónico a **techsupport@seeed.io** junto con:

- Una descripción del problema: qué hiciste, qué ocurrió y qué esperabas que ocurriera.
- Tu modelo de hardware (por ejemplo, reCamera 2002w / HQ PoE) y la versión del firmware (reCamera OS).
