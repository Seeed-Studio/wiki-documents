---
description: Instalación del controlador USB NCM y solución de problemas de conexión de red para reCamera
title: Solución de problemas de red y del controlador USB NCM de reCamera
sidebar_label: Solución de problemas de red
keywords:
  - Borde
  - reCamera
  - red
  - solución de problemas de red
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /recamera_network_connection
sidebar_position: 6
last_update:
  date: 12/18/2026
  author: Parker Hu
createdAt: '2024-09-30'
updatedAt: '2025-09-25'
url: https://wiki.seeedstudio.com/es/recamera_network_connection/
---

# Solución de problemas de red y del controlador USB NCM de reCamera

Consulta este artículo si el dispositivo conectado por USB no reconoce reCamera durante la configuración de red o si falla la conexión después de configurarla.

Es necesario modificar y configurar el entorno de red del ordenador, lo que incluye instalar controladores en Windows, consultar las tarjetas de red en Linux y configurar las prioridades de red en Mac.

## Configurar el entorno de trabajo

### Configuración de red USB

Para utilizar la red USB, hemos habilitado UsbNcm y DHCP de forma predeterminada en el sistema.
UsbNcm no requiere controladores en Linux, macOS ni en las versiones más recientes de Windows. Puedes iniciar sesión directamente en la terminal de reCamera mediante `ssh recamera@192.168.42.1` ,`passwd = recamera` .

- [Windows](#jump1)
- [Linux](#jump2)
- [MacOS](#jump3)

### <span id="jump1"> Windows </span>

Asegúrate de que el controlador Ncm esté instalado correctamente en tu ordenador, como se muestra en la imagen. Puedes comprobarlo en: Device Manager -> Network adapters.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/002.png" /></div>

Si tu equipo no tiene este controlador, sigue los pasos a continuación para instalar Ncm.

#### Instalar NCM para Windows

**paso 1**:
Pulsa `win+x` y selecciona `Device Manager`.
Busca el dispositivo no reconocido en `other devices` y selecciona `Update driver`.
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/003.png" /></div>

**paso 2**:
Selecciona `Browse my computer for drivers`

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/004.png" /></div>

**paso 3:**:
Selecciona `Let me pick from a list of available drivers on my computer`  

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/005.png" /></div>

**paso 4:**:
Selecciona `Network adapters` y luego haz clic en `next`

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/014.png" /></div>

**paso 5**:Selecciona `Microsoft` -> `UsbNcm Host Device` y luego haz clic en Next.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/006.png" /></div>

**paso 6**:Cuando aparezca la alerta, selecciona `Yes`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/007.png" /></div>

**paso 7**:Introduce ping 192.168.42.1 en una ventana de terminal.
<br />
La siguiente salida indica que te has conectado correctamente a reCamera.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/008.png" /></div>

### <span id="jump2"> Linux </span>

No se necesita configuración adicional, solo conecta un cable USB. Introduce `ifconfig` y verás el adaptador de red usb1. Por ejemplo: 192.168.42.89. La IP del dispositivo es 192.168.42.1

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/009.png" /></div>

### <span id="jump3"> MacOS </span>

Comprueba el adaptador de red USB en System Settings -> Network. La IP del dispositivo es 192.168.42.1

## Error de red del ordenador

### Windows

Si tu ordenador con Windows 10 tiene problemas de acceso a la red después de utilizar la red USB de reCamera:
Pulsa `win+x` y haz clic en Control Panel. Selecciona All Control Panel Items -> Network Connections.
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/010.png" /></div>

Haz clic derecho en UsbNcm Host Device. Selecciona `Properties` -> `TCP/IPv4` -> `Properties` -> `Advanced` -> Desmarca `Automatic metric` -> Introduce `255` en el campo `Interface metric` -> Haz clic en `ok`
<br />

La conexión de red volverá a funcionar.
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/011.png" /></div>

### MAC

Si tu ordenador ejecuta MacOS, solo tienes que colocar la tarjeta de red UsbNcm en el último lugar de prioridad de las tarjetas de red del ordenador.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/012.png" /></div>

La configuración específica es la siguiente:

**paso 1**: Selecciona `System Settings`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/015.png" /></div>

**paso 2**: Verás este orden, que vamos a cambiar.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/016.png" /></div>

**paso 3**: Desplázate hasta el final y haz clic.

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/017.png" /></div>

**paso 4**: Selecciona `Set Service Order`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/018.png" /></div>

**paso 5**: Arrastra NCM debajo de Wi-Fi y luego haz clic en `ok`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/019.png" /></div>

**paso 6**: Por último, deberías ver la configuración mostrada

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/020.png" /></div>

## Recursos

[reCamera OS](https://github.com/Seeed-Studio/reCamera-OS)

[reCamera Serie](https://github.com/Seeed-Studio/OSHW-reCamera-Series)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
