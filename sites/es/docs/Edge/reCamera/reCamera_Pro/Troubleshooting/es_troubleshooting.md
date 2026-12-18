---
description: Problemas comunes de reCamera Pro y sus soluciones, organizados por síntoma. Incluye errores de Wi-Fi, fallos de vista previa de vídeo, bloqueos con modelos FP16, conexión de red USB y restablecimiento de fábrica.
title: Solución de problemas por síntoma
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - solución de problemas
  - FP16
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_faqs
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/18/2026
  author: Sizhaozhou
url: https://wiki.seeedstudio.com/es/recamera_pro_faqs/
createdAt: '2026-09-21'
updatedAt: '2026-09-21'
---

# Solución de problemas por síntoma

Esta página agrupa los problemas comunes de reCamera Pro según **lo que observas**, para que puedas ir directamente a la solución. Si ninguno coincide, [recopila los registros](/es/recamera_pro_collect_logs/) y compártelos con el equipo de soporte.

| Síntoma | Sección |
| --- | --- |
| La interfaz web muestra repetidamente errores de Wi-Fi / no se puede ver la vista previa | [1. Errores de Wi-Fi y ausencia de vista previa](#1-errores-de-wi-fi-y-ausencia-de-vista-previa) |
| La carga de un modelo FP16 bloquea la interfaz web | [2. La carga de un modelo FP16 bloquea la interfaz web](#2-la-carga-de-un-modelo-fp16-bloquea-la-interfaz-web) |
| Windows no puede acceder a `192.168.42.1` por USB | [3. Falla la conexión USB en Windows](#3-falla-la-conexión-usb-en-windows) |
| macOS no puede acceder a `192.168.42.1` por USB | [4. Falla la conexión USB en macOS](#4-falla-la-conexión-usb-en-macos) |
| Se pierde el acceso a Internet después de conectar el USB | [5. El ordenador anfitrión pierde Internet por USB](#5-el-ordenador-anfitrión-pierde-internet-por-usb) |
| El dispositivo necesita un restablecimiento completo | [6. Restablecimiento de fábrica](#6-restablecimiento-de-fábrica) |

---

## 1. Errores de Wi-Fi y ausencia de vista previa

**Síntoma**: la interfaz web muestra repetidamente errores de conexión Wi-Fi y no puede mostrar la vista previa en directo.

**Solución**:

- Comprueba que el dispositivo reciba alimentación correctamente: una alimentación inestable es la causa más común.
- Si utilizas la interfaz Type-C para la alimentación, asegúrate de que el adaptador sea compatible con el **protocolo PD**.
- Para un funcionamiento fiable, utiliza el cable de alimentación de CC suministrado de fábrica (12 V, 3 A).
- Después de solucionar el problema de alimentación, verifica la conexión Wi-Fi en **Device Info → Network Settings** y confirma que el LED verde permanezca encendido antes de volver a abrir la vista previa.

## 2. La carga de un modelo FP16 bloquea la interfaz web

**Síntoma**: en el firmware **V1.1.1 y versiones anteriores**, la carga de un modelo de precisión FP16 bloquea el proceso principal del sistema y la interfaz web deja de responder.

:::note Terminología
Este problema afecta a la cuantización de modelos **FP16** (coma flotante de 16 bits). Algunos documentos antiguos utilizaban la abreviatura "FB16"; ambas se refieren al mismo formato de cuantización.
:::

**Solución**: utiliza cualquiera de los métodos disponibles:

### Opción A: Restablecimiento de fábrica

Pulsa y **mantén pulsado el botón lateral del dispositivo durante 15 segundos** para restablecer los ajustes de fábrica. El dispositivo se reiniciará con una configuración limpia y sin el modelo problemático. Consulta [Actualización y recuperación del firmware](/es/recamera_pro_firmware_update/) para conocer el proceso completo de restablecimiento.

### Opción B: Editar el archivo de configuración mediante SSH

1. Conecta el dispositivo por USB e inicia sesión mediante SSH.
2. Abre `/userdata/config/rkipc.ini` para editarlo.
3. En la sección `[rc_model.0]`, cambia el campo `model` a `yolox_s.rknn`.
4. Guarda los cambios y reinicia el dispositivo.

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

## 3. Falla la conexión USB en Windows

**Síntoma**: después de conectar el cable Type-C, `http://192.168.42.1` no se carga en el navegador de Windows.

**Solución**: normalmente, el adaptador de red virtual de Windows no ha obtenido una dirección IP automáticamente.

1. Abre **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings**.
2. Busca el adaptador llamado `Remote NDIS based Internet Sharing Device` o similar, o uno relacionado con reCamera (desconecta y vuelve a conectar el cable para ver qué adaptador desaparece y reaparece: esa es la interfaz de reCamera Pro).
3. Haz clic derecho → **Properties**.
4. Haz doble clic en **Internet Protocol Version 4 (TCP/IPv4)**.
5. Selecciona **Obtain an IP address automatically** y **Obtain DNS server address automatically**.
6. Haz clic en OK y vuelve a probar `http://192.168.42.1`.

<video
  src="https://raw.githubusercontent.com/6zsz6/seeed_wiki_video/main/reCamera-Pro-network_config.mp4"
  controls
  width="100%"
  preload="metadata">
  Tu navegador no admite la reproducción de este vídeo.
</video>

## 4. Falla la conexión USB en macOS

**Síntoma**: después de conectar reCamera Pro a tu Mac por USB, `http://192.168.42.1` no se carga en el navegador.

**Solución**: normalmente, macOS no ha asignado una dirección IP utilizable al servicio de red USB de reCamera Pro. Asigna una dirección manual en la subred `192.168.42.x`.

1. Conecta reCamera Pro a tu Mac con un cable USB-C compatible con la transferencia de datos. Si macOS pregunta si deseas permitir la conexión del accesorio, desbloquea tu Mac y haz clic en **Allow**.
2. Abre **Apple menu → System Settings → Network**. En versiones anteriores de macOS, abre **System Preferences → Network**.
3. Selecciona **reCamera Pro** en la lista de servicios de red. Si el nombre es diferente, desconecta y vuelve a conectar el cable USB para identificar el servicio que aparece cuando se conecta la cámara.
4. En versiones más recientes de macOS, haz clic en **Details → TCP/IP**. Si **Configure IPv4** ya está visible en el panel Network, cámbialo allí. Establece **Configure IPv4** en **Using DHCP with manual address** e introduce `192.168.42.2` en **IP Address**. Haz clic en **OK** o **Apply**.
5. Abre `http://192.168.42.1` en tu navegador; escribe explícitamente el prefijo `http://`, ya que, de lo contrario, el navegador podría cambiar la solicitud a `https://` y fallar. La página de inicio de sesión del sistema reCamera Pro confirma que la conexión USB funciona.

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**Si la página de inicio de sesión sigue sin abrirse:**

- **Comprueba primero la conectividad.** En Terminal, ejecuta `ping 192.168.42.1`. Si el ping funciona pero la página no se carga, el problema está en el navegador; si el ping falla, el problema está en la configuración de red.
- **Falta el servicio de red de reCamera Pro.** Vuelve a conectar la cámara directamente a tu Mac y prueba otro puerto USB o un cable de datos que sepas que funciona. Mantén pulsada la tecla **Option** mientras abres el menú Apple, selecciona **System Information** y comprueba **Hardware → USB** para ver si macOS detecta la cámara.
- **El servicio muestra "Not Connected" o una IP autoasignada (`169.254.x.x`).** En el panel **TCP/IP**, haz clic en **Renew DHCP Lease**, o desactiva y vuelve a activar el servicio de red de reCamera Pro.

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

## 5. El ordenador anfitrión pierde Internet por USB

**Síntoma**: después de conectar reCamera al ordenador por USB, el ordenador anfitrión no puede acceder a Internet.

Esto ocurre porque el adaptador de red USB tiene prioridad en la tabla de enrutamiento del sistema operativo. Consulta el [diagrama de solución de problemas de conexión de red](https://wiki.seeedstudio.com/es/recamera_network_connection/#error-de-red-del-ordenador) para encontrar la solución.

## 6. Restablecimiento de fábrica

Si nada de lo anterior se aplica y el dispositivo sigue funcionando incorrectamente, restablece los ajustes de fábrica:

- **Hardware**: mantén pulsado el botón lateral durante **~15 segundos** hasta que se escuche un sonido de aviso. Espera a que el LED verde permanezca encendido de forma continua.
- **Interfaz web**: **Device Info → System Settings → Factory Reset**.

Consulta [Actualización y recuperación del firmware](/es/recamera_pro_firmware_update/) para saber qué se conserva y qué se borra.

## Otros problemas

- Problemas de RTSP, grabación o almacenamiento → [Configuración de grabación de eventos](/es/recamera_pro_record_settings/) y [Buscar grabaciones y almacenamiento](/es/recamera_pro_storage/).
- Problemas de conversión de modelos o inferencia → [Configuración de inferencia de IA](/es/recamera_pro_ai_inference/); para modelos personalizados, consulta [Elegir una vía de despliegue de modelos](/es/recamera_pro_model_path/).
- Fallos en las llamadas a la API → [Solución de problemas de la API](/es/recamera_pro_api_faq/) (marcador de posición B4 / T3).
- Cualquier otro problema → [recopila los registros](/es/recamera_pro_collect_logs/) y envía por correo electrónico el paquete de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas) y las versiones de hardware y firmware a **techsupport@seeed.io**.

{/* TODO(verify): cross-reference RTSP/recording/storage and API troubleshooting issues from real support tickets once T3 (api_troubleshooting.md) lands. */}

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
