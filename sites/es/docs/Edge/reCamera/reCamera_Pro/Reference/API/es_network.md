---
description: Introducción a las API básicas de red.
title: Red
keywords:
  - IA en el borde
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_network
sku: 10003420
sidebar_position: 6
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/es/recamera_pro_api_network/
---

# Red

## Descripción general de los puntos de conexión

| Método | Ruta | Propósito |
|---|---|---|
| GET | `/network/lan` | Obtener la configuración de red cableada |
| PUT | `/network/lan` | Establecer la configuración de red cableada |
| GET | `/network/wlan` | Obtener la configuración IPv4 inalámbrica |
| PUT | `/network/wlan` | Establecer la configuración IPv4 inalámbrica |
| GET | `/network/wifi` | Obtener información de la conexión Wi-Fi actual |
| GET | `/network/wifi-status` | Consultar el estado de activación de Wi-Fi |
| POST | `/network/wifi-status?power=on/off` | Activar o desactivar Wi-Fi |
| GET | `/network/wifi-list` | Buscar redes Wi-Fi cercanas |
| POST | `/network/wifi` | Conectarse a Wi-Fi |
| DELETE | `/network/wifi` | Desconectarse de una red Wi-Fi u olvidarla |
| POST | `/network/wifi-internet` | Comprobar el acceso a Internet mediante Wi-Fi |
| GET | `/web/setting` | Consultar la configuración de la API HTTP |
| POST | `/web/setting` | Establecer la configuración de la API HTTP |
| GET | `/ftp/setting` | Consultar la configuración del servicio FTP |
| POST | `/ftp/setting` | Establecer la configuración del servicio FTP |

## Configuración de LAN y WLAN

### Obtener la configuración

```text
GET /network/lan
GET /network/wlan
```

Respuesta:

```json
{
  "dIpv4": {
    "sV4Address": "192.168.7.200",
    "sV4Gateway": "192.168.6.2",
    "sV4Method": "static",
    "sV4Netmask": "255.255.254.0"
  },
  "dLink": {
    "bEnableMethod": true,
    "iPower": 1,
    "sAddress": "40:FD:F3:25:1A:8E",
    "sDNS1": "202.96.134.133",
    "sDNS2": "223.5.5.5",
    "sInterface": "wlan0",
    "sNicSpeed": "100baseT/Full"
  }
}
```

| Campo | Descripción |
|---|---|
| `dIpv4.sV4Address` | Dirección IPv4 |
| `dIpv4.sV4Gateway` | Puerta de enlace IPv4 |
| `dIpv4.sV4Method` | Método de asignación de IP, `dhcp` o `static` (manual) |
| `dIpv4.sV4Netmask` | Máscara de subred IPv4 |
| `dLink.sDNS1` / `dLink.sDNS2` | Servidores DNS |
| `dLink.sAddress` | Dirección MAC |
| `dLink.sInterface` | Nombre de la interfaz de red, p. ej., `eth0` o `wlan0` |
| `dLink.iPower` | Estado de activación de la interfaz |
| `dLink.sNicSpeed` | Velocidad del enlace, p. ej., `100baseT/Full` |
| `dLink.bEnableMethod` | Indica si la configuración manual está habilitada |

### Establecer la configuración

```text
PUT /network/lan
PUT /network/wlan
```

Estos puntos de conexión también aceptan POST.

Cuerpo de la solicitud:

```json
{
  "dIpv4": {
    "sV4Address": "192.168.1.123",
    "sV4Gateway": "192.168.1.1",
    "sV4Method": "dhcp",
    "sV4Netmask": "255.255.255.0"
  },
  "dLink": {
    "sDNS1": "8.8.8.8",
    "sDNS2": "8.8.4.4",
    "bEnableMethod": true
  }
}
```

Respuesta:

```json
{
  "code": 0,
  "message": "SUCCESS TO SET IP",
  "sExpectedIp": "192.168.8.123",
  "sDnsPending": true
}
```

| Campo | Descripción |
|---|---|
| `sExpectedIp` | Dirección IP esperada al cambiar a DHCP; no está presente en la configuración manual (estática) |
| `sDnsPending` | `true` significa que aún no se ha asignado DNS; espera y vuelve a consultar |

## Información de la conexión Wi-Fi actual

```text
GET /network/wifi
```

La estructura de la respuesta es la misma que la de la configuración LAN/WLAN.

## Activación de Wi-Fi

### Consultar el estado de activación de Wi-Fi

```text
GET /network/wifi-status
```

Respuesta:

```json
{
  "iPower": 1,
  "iId": 1,
  "sType": "wifi"
}
```

| Campo | Descripción |
|---|---|
| `iPower` | Estado de activación de Wi-Fi, `1` activado, `0` desactivado |
| `iId` | ID de la interfaz |
| `sType` | Tipo de interfaz |

### Activar o desactivar Wi-Fi

```text
POST /network/wifi-status?power=on
POST /network/wifi-status?power=off
```

| Parámetro | Valor | Descripción |
|---|---|---|
| `power` | `on`, `off` | Activar o desactivar Wi-Fi |

## Búsqueda y conexión Wi-Fi

### Buscar redes Wi-Fi

```text
GET /network/wifi-list
```

Respuesta:

```json
[
  {
    "sBssid": "58:b4:bb:93:b8:e3",
    "sSsid": "SEEED-MKT",
    "iFrequency": 5180,
    "iRssi": -44,
    "sFlags": "[WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]",
    "sConnected": true,
    "sReserved": true
  }
]
```

| Campo | Descripción |
|---|---|
| `sBssid` | BSSID de Wi-Fi, utilizado como identificador único para la conexión |
| `sSsid` | Nombre de la red Wi-Fi |
| `iFrequency` | Canal de frecuencia |
| `iRssi` | Intensidad de la señal |
| `sFlags` | Tipo de seguridad |
| `sConnected` | Indica si está conectado actualmente |
| `sReserved` | Indica si la contraseña está guardada |

### Conectarse a Wi-Fi

```text
POST /network/wifi
```

Cuerpo de la solicitud:

```json
{
  "sSsid": "58:b4:bb:93:b8:e3",
  "sPassword": "your_wifi_password"
}
```

| Campo | Descripción |
|---|---|
| `sSsid` | Identificador único de Wi-Fi; utiliza el valor `sBssid` de `/network/wifi-list` |
| `sPassword` | Contraseña de Wi-Fi |

Respuesta:

```json
{
  "code": 0,
  "message": ""
}
```

### Desconectarse de una red Wi-Fi u olvidarla

```text
DELETE /network/wifi?disconnect=<ssid>
DELETE /network/wifi?Ignore=<ssid>
```

| Parámetro | Descripción |
|---|---|
| `disconnect` | Desconectarse de la red Wi-Fi especificada |
| `Ignore` | Olvidar la red Wi-Fi especificada |

Respuesta:

```json
{
  "code": 0,
  "message": "",
  "status": 0
}
```

| `status` | Descripción |
|---:|---|
| `0` | Operación correcta |
| `-1` | Tiempo de espera agotado |
| `-2` | Contraseña incorrecta |

## Conectividad a Internet mediante Wi-Fi

Comprueba si el dispositivo puede acceder a Internet a través de la conexión Wi-Fi actual:

```text
POST /network/wifi-internet
```

Respuesta:

```json
{
  "code": 0,
  "iAgeSec": 0,
  "sDetail": "223.5.5.5:53",
  "sState": "reachable"
}
```

| Campo | Descripción |
|---|---|
| `iAgeSec` | Antigüedad del resultado de conectividad en segundos |
| `sDetail` | Detalle de la prueba, p. ej., el servidor DNS utilizado para la comprobación |
| `sState` | Estado de conectividad, p. ej., `reachable` |

## Configuración de la API HTTP

### Consultar la configuración

```text
GET /web/setting
```

Respuesta:

```json
{
  "sEnable": true,
  "sApiKey": "M8RZVF3hXrVDk*%2%LlN*^7nuCRHPiIT"
}
```

| Campo | Descripción |
|---|---|
| `sEnable` | Indica si la API HTTP está habilitada |
| `sApiKey` | Clave de API |

### Establecer la configuración

```text
POST /web/setting
```

Cuerpo de la solicitud:

```json
{
  "sEnable": true,
  "sApiKey": "your_api_key"
}
```

## Configuración del servicio FTP

### Consultar la configuración

```text
GET /ftp/setting
```

Respuesta:

```json
{
  "sEnable": false,
  "sFtpPassword": "Seeed123.",
  "sFtpPort": "21",
  "sFtpUser": "ftpuser"
}
```

| Campo | Descripción |
|---|---|
| `sEnable` | Indica si el servicio FTP está habilitado |
| `sFtpPort` | Puerto FTP |
| `sFtpUser` | Nombre de usuario de FTP |
| `sFtpPassword` | Contraseña de FTP |

### Establecer la configuración

```text
POST /ftp/setting
```

Cuerpo de la solicitud:

```json
{
  "sEnable": true,
  "sFtpPort": "21",
  "sFtpUser": "ftpuser",
  "sFtpPassword": "StrongPassword123!"
}
```


## Multidifusión

```text
GET /network/muticast
```

:::note
Este punto de conexión figura en la tabla de API del dispositivo. Si el firmware actual no lo admite, el dispositivo puede devolver una respuesta 404 o de API no encontrada.
:::

Códigos de error:

| Código | Descripción |
|---:|---|
| `10001` | Contraseña de FTP demasiado débil |
| `10004` | Puerto FTP fuera de rango |
| `10005` | Puerto FTP ya en uso |

## Preguntas y respuestas

### No se puede acceder al dispositivo después de cambiar la configuración de red, ¿qué debo hacer?

Es posible que la dirección IP haya cambiado. Al cambiar a DHCP, comprueba `sExpectedIp` en la respuesta y espera a que se resuelva `sDnsPending`; después, consulta `GET /network/lan` o `GET /network/wifi` desde la nueva dirección. Si se pierde el acceso al dispositivo, recupéralo mediante una conexión de red directa o la dirección AP predeterminada `192.168.42.1`.

### Wi-Fi se conecta, pero no hay acceso a Internet, ¿cómo puedo comprobarlo?

Llama a `POST /network/wifi-internet` y examina `sState`. Si no es `reachable`, comprueba el router de acceso, la configuración DNS (`dLink.sDNS1` / `sDNS2`) y la intensidad de la señal (`iRssi` de `/network/wifi-list`).

### Cómo exportar registros para soporte

Si un problema de red persiste, recopila los registros del dispositivo y envíalos al soporte técnico:

1. Asegúrate de que SSH esté habilitado (en la configuración de conexión de la interfaz web o mediante `POST /system/ssh` con `{"bRunning": true}`) y, a continuación, empaqueta los registros en el dispositivo:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Descarga el archivo en tu ordenador:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Anota la versión del firmware y el modelo del dispositivo:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Envía el archivo de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte](/es/recamera_pro_collect_logs/) para conocer otras formas de recopilar registros.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos múltiples canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>