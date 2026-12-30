---
description: "Configura cómo se comporta reCamera Pro en tu red durante el funcionamiento diario: hora del sistema, acceso SSH/HTTP, velocidad en baudios del puerto serie y contraseña de administrador."
title: Red, hora y control de acceso
keywords:
  - reCamera
  - reCamera Pro
  - configuración de red
  - SSH
  - configuración de hora
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_device_info
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_device_info/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Red, hora y control de acceso

La sección **Device Info** de la interfaz web incluye los ajustes que determinan cómo se comporta una reCamera Pro instalada en tu red: su reloj, los servicios de acceso remoto habilitados y quién puede iniciar sesión. La conexión inicial a Wi-Fi se explica en [Acceder al dispositivo mediante Wi-Fi](/es/recamera_pro_wifi_access/); esta página trata sobre la **configuración a largo plazo** una vez que el dispositivo está conectado a tu red.

Device Info también muestra las versiones de hardware y software y el uso de recursos; consulta [Información básica](#información-básica) al final de la página, así como [Copia de seguridad y restauración](/es/recamera_pro_backup_restore/) y [Actualización y recuperación del firmware](/es/recamera_pro_firmware_update/) para conocer las demás opciones de System Settings.

## Configuración de hora

La hora del sistema determina los horarios de grabación, las marcas de tiempo de los archivos y las entradas del registro. Configúrala en **Device Info → Time Settings**.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_F3jLNlVu0W.png" />

- Comprueba el reloj después de cada reinicio y después de trasladar el dispositivo a una red sin acceso a Internet.
- Si los horarios o directorios de grabación corresponden a horas incorrectas, comprueba primero la hora: un reloj mal ajustado es la causa más común.

{/* TODO(verify): document whether the device syncs time via NTP automatically when connected to the Internet, which NTP servers/regions are used, and how time behaves after reboot without network. */}

## Configuración de red (a largo plazo)

**Device Info → Network Settings** muestra el estado del módulo Wi-Fi, la red conectada e información detallada de la red (haz clic en el signo de exclamación junto a la red conectada para ver los detalles de IP/MAC).

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_GJspvgAFdl.png" />
<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png" />

Para una instalación permanente:

- Reserva una IP fija para la dirección MAC del dispositivo en tu router (reserva DHCP) o registra la dirección asignada en tu inventario de activos.
- Mantén el dispositivo en un segmento de red donde solo los clientes autorizados puedan acceder a la interfaz web y a los servicios habilitados.

## Configuración de conexión: SSH, HTTP y puerto serie

**Device Info → Connection Settings** controla cómo te conectas al dispositivo:

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZH9JMcsCen.png" />

| Ajuste | Efecto | Recomendaciones de implementación |
| --- | --- | --- |
| Conexión remota SSH | Activa o desactiva el acceso SSH al sistema | Actívala para desarrollo y mantenimiento; desactívala en dispositivos de producción a los que no necesites acceder mediante la consola |
| Configuración HTTP | Configura el servicio HTTP del dispositivo | Limita la exposición a redes de confianza |
| Velocidad en baudios del puerto serie | Establece la velocidad en baudios del puerto serie | Debe coincidir con la del controlador o MCU externo con el que se integre |

:::caution Los cambios de acceso surten efecto inmediatamente
Desactivar SSH o cambiar la configuración HTTP puede interrumpir tu sesión remota actual. Mantén disponible la interfaz web (o la conexión directa por USB en `192.168.42.1`) como vía alternativa mientras cambias la configuración de conexión.
:::

{/* TODO(verify): confirm exact HTTP settings fields exposed in Connection Settings on current firmware (port, enable switch, TLS) and document them here. */}

## Gestión de contraseñas

La contraseña de administrador se cambia en **Device Info → System Settings**. El inicio de sesión en la interfaz web utiliza el nombre de usuario `admin`; la contraseña inicial de un dispositivo nuevo es `recamera` (se te pedirá que establezcas una nueva al iniciar sesión por primera vez).

- **Cambia la contraseña predeterminada antes de la implementación**: de lo contrario, cualquiera que la conozca podrá acceder a la interfaz web, y la [terminal web](/es/recamera_pro_terminal/) y el inicio de sesión como root por SSH (`root` / `recamera` de forma predeterminada) comparten el estado de las credenciales del dispositivo.
- Cambiar la contraseña afecta al inicio de sesión en la interfaz web; registra dónde se almacena la nueva contraseña.

{/* TODO(verify): confirm the exact relationship between the Web UI admin password, the root SSH/terminal password, and whether changing one changes the other, on current firmware. */}

## Información básica

**Device Info → Basic Information** muestra las versiones de hardware y software y el uso de recursos del sistema en tiempo real: es lo primero que te pedirá el equipo de soporte.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

Indica la versión del firmware que aparece en esta página al [actualizar el firmware](/es/recamera_pro_firmware_update/) o [recopilar registros para soporte](/es/recamera_pro_qa/#recopilar-registros-para-soporte).

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
