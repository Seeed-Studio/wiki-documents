---
description: Integra reCamera Pro con Home Assistant para enviar un mensaje y una instantánea de la cámara cuando se detecte un sonido específico, mediante MQTT.
title: 'Home Assistant: Alerta fotográfica activada por sonido'
keywords:
  - reCamera
  - reCamera Pro
  - Home Assistant
  - MQTT
  - Detección de sonido
  - IA en el borde
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_HA_Voice_Capture/reCamera-PRO_Voice_Capture.gif
slug: /recamera_pro_ha_sound_alert
sku: 10003420
sidebar_position: 4
sidebar_label: 'Home Assistant: Alertas fotográficas activadas por sonido'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_ha_sound_alert/
createdAt: '2026-07-28'
updatedAt: '2026-12-03'
---

# Integración de reCamera Pro y Home Assistant: Alerta fotográfica activada por sonido

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" /></div>

## Introducción

Esta wiki explica cómo integrar reCamera Pro con Home Assistant (HA) para enviar automáticamente un mensaje personalizado y una instantánea actual de la cámara al panel de Home Assistant cuando se detecte un sonido específico. Mediante el protocolo MQTT para la comunicación bidireccional, cuando reCamera Pro detecta un sonido especificado (por ejemplo, "help") con un nivel de confianza superior a un umbral, envía automáticamente un mensaje de alerta y una imagen en directo a HA.
<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_HA_Voice_Capture/reCamera-PRO_Voice_Capture.gif" /></div>

## Preparación del hardware

- Un equipo que ejecute Home Assistant (admite implementaciones con Docker, HA OS o venv)
- Un dispositivo reCamera Pro

<table align="center">
 <tr>
  <th>reCamera Pro</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Compra ahora 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>

## Instalación del complemento reCamera en HA

Añadiremos un complemento reCamera a Home Assistant para mostrar mensajes e imágenes de reCamera Pro en HA. Hay dos métodos de instalación disponibles: un script de instalación automática (recomendado) y la instalación manual.

### Método 1: Script de instalación automática (recomendado)

Descarga el [script install.py](https://drive.google.com/file/d/1nFBHJNkOUPqcAAUCYw43IhGhDWIYNhUX/view?usp=drive_link), ejecútalo e introduce el directorio de configuración de HA para completar toda la instalación automáticamente.

```bash
# Download install.py (includes all files, no additional downloads needed)
python3 install.py

# Or specify the configuration directory directly (non-interactive)
python3 install.py /home/zsz/HA/config
```

El script realizará automáticamente las siguientes acciones:
1. Copiar el código de integración a `custom_components/recamera_chat/`
2. Copiar los archivos de la interfaz a `www/recamera_chat/`
3. Añadir las configuraciones de `recamera_chat` y `panel_custom` a `configuration.yaml` (crea automáticamente una copia de seguridad del original)
4. Verificar que todos los archivos estén en su lugar

:::tip
El script es compatible con Linux / Windows / macOS y funciona con todos los métodos de implementación, incluidos Docker, HA OS y venv.
:::

Después de la instalación, pasa al [Paso 4: Reiniciar Home Assistant](#paso-4-reiniciar-home-assistant).

### Método 2: Instalación manual

#### Paso 1: Descargar el paquete de implementación

Descarga el paquete de implementación [recamera_chat.zip](https://drive.google.com/file/d/1UgukqGPetQhh_klJBN13dTUfxcCZCAMY/view?usp=drive_link) y extráelo. La estructura del directorio extraído es la siguiente:

```
recamera_chat/
└── custom_components/
    └── recamera_chat/
        └── __init__.py
        └── const.py
        └── manifest.json
        └── services.yaml
└── www/
    └── recamera_chat/
        └── panel.js
        └── panel.html
└── configuration_snippet.yaml
```

#### Paso 2: Copiar los archivos al directorio de configuración de HA

Copia las carpetas `custom_components` y `www` al directorio de configuración de Home Assistant.

:::note
La ubicación del directorio de configuración de HA depende del método de instalación:
- **HA OS**: Accesible mediante Samba o SSH en `/config`
- **Docker**: El directorio de configuración montado (por ejemplo, `/home/zsz/HA/config`)
- **venv**: El directorio de instalación de HA
:::

:::danger
`www/` y `custom_components/` son **directorios hermanos** y ambos deben colocarse directamente en el directorio raíz de configuración. No coloques `www/` dentro de `custom_components/`; de lo contrario, la barra lateral no se mostrará.
:::

**Ejemplo de implementación con Docker:**

```bash
# Assuming the HA configuration directory is /home/zsz/HA/config
cd /home/zsz/HA/config

# Copy the integration files
cp -r recamera_chat/custom_components/recamera_chat custom_components/

# Copy the frontend files
cp -r recamera_chat/www/recamera_chat www/
```

La estructura de directorios después de la copia:

```
/config/
└── custom_components/
    └── recamera_chat/
        └── __init__.py
        └── const.py
        └── manifest.json
        └── services.yaml
└── www/
    └── recamera_chat/
        └── panel.js
        └── panel.html
        └── images/          # Images are automatically saved here
└── configuration.yaml
```

#### Paso 3: Editar configuration.yaml

Añade la siguiente configuración al archivo `configuration.yaml` de HA:

```yaml
# ===== reCamera Chat (MQTT Bidirectional Chat) =====
recamera_chat:
  broker: 127.0.0.1       # MQTT broker address (127.0.0.1 if HA and broker are on the same host)
  port: 1883              # MQTT broker port
  # username: youruser    # Uncomment and fill in if authentication is required
  # password: yourpass
  topic_in: recamera/chat/to_ha       # reCamera publishes to this topic -> HA receives
  topic_out: recamera/chat/to_camera  # HA panel sends -> reCamera subscribes to this topic
  message_field: ""       # Leave empty = auto-extract message/text/payload/msg/content
  max_history: 200        # Maximum number of message history entries

panel_custom:
  - name: recamera-chat
    sidebar_title: reCamera
    sidebar_icon: mdi:camera
    url_path: recamera-chat
    module_url: /local/recamera_chat/panel.js?v=13
    require_admin: false
```

:::warning
El número de versión en `module_url` (por ejemplo, `?v=13`) debe coincidir con el número de versión del archivo `panel.js`. Si los números de versión no coinciden, el navegador puede cargar una versión antigua de la caché y provocar que el panel no se muestre.
:::

#### Paso 4: Reiniciar Home Assistant

Reinicia HA para aplicar la configuración:

- Interfaz web: Settings -> System -> icono de encendido (arriba a la derecha) -> Restart
- Línea de comandos (Docker): `docker restart homeassistant`

#### Paso 5: Verificar la implementación

1. Una vez completado el reinicio, la pestaña **reCamera** (con un icono de cámara) debería aparecer en la barra lateral de HA.
2. Haz clic en ella para ver la interfaz de chat, con el estado **Connected** en la esquina superior derecha.
3. Escribe texto en el cuadro de entrada y pulsa Enter o haz clic en el botón **Send**.
4. El dispositivo reCamera suscrito a `recamera/chat/to_camera` debería recibir el mensaje.

:::warning
Si la pestaña reCamera no aparece en la barra lateral después de reiniciar, comprueba lo siguiente en este orden:
1. Comprueba si `www/recamera_chat/panel.js` se encuentra en el directorio `www/` de la raíz de configuración (no en `custom_components/www/`)
2. Comprueba si `configuration.yaml` contiene el bloque de configuración `panel_custom`
3. Comprueba si el número de versión `?v=13` de `panel.js` coincide con el número de versión de `module_url` en `configuration.yaml`
4. Pulsa Ctrl+F5 para forzar la actualización del navegador y borrar la caché
:::

## Configuración de reCamera Pro

Como este ejemplo requiere que la cámara tome fotografías, primero debes detener el proceso principal de reCamera Pro para liberar los recursos de la cámara. Ejecuta el siguiente comando:

```bash
pkill -x rkipc
```

Después de detener el proceso principal, descarga el programa Python: [Programa de reCamera](https://drive.google.com/file/d/1hQZNFvYzIFAPasy6_DWrxtMavjDmzrV_/view?usp=drive_link)

### Modificar los parámetros de configuración del programa

Después de descargar el programa, debes modificar los siguientes parámetros para que funcione correctamente:

```python
# ===================== MQTT Configuration =====================

MQTT_HOST = "192.168.6.215"         # MQTT Broker Address
MQTT_PORT = 1883                    # MQTT Broker Port
TARGET_SOUND = "help"               # Name of the sound to detect
CONFIDENCE_THRESHOLD = 94.0         # Trigger threshold, unit: percentage
MQTT_MESSAGE = "Someone is calling for help!!"  # Message to send when triggered
```

- **MQTT_HOST**: Dirección del bróker MQTT; introduce la dirección IP del equipo que ejecuta HA
- **MQTT_PORT**: Puerto del bróker MQTT; introduce 1883
- **TARGET_SOUND**: Nombre del sonido que se va a detectar; introduce `"help"`
- **CONFIDENCE_THRESHOLD**: Umbral de activación, expresado en porcentaje; introduce `94.0`. Los mensajes y las imágenes solo se enviarán si la confianza supera este valor.
- **MQTT_MESSAGE**: Mensaje que se enviará al activarse; puedes introducir el contenido que quieras mostrar en el panel de HA.

### Subir el código a reCamera Pro y ejecutarlo

1. Sube el código modificado a reCamera Pro mediante el siguiente comando:

```bash
scp voice_capture.py root@<device_IP>:/userdata
```

2. Ejecuta el siguiente comando para ejecutar el código:

```bash
python3 ./voice_capture.py
```

## Resultados esperados

1. Después de iniciar el programa de detección de sonido, reCamera Pro supervisa continuamente los sonidos ambientales.
2. Cuando se detecta el sonido especificado (por ejemplo, "help") con un nivel de confianza superior al umbral, captura automáticamente la escena actual.
3. Envía un mensaje de alerta personalizado y una imagen a Home Assistant mediante MQTT.
4. El panel de reCamera en la barra lateral de HA muestra el mensaje y la imagen recibidos.

## Solución de problemas

| Problema | Posible causa | Solución |
| --- | --- | --- |
| No aparece la pestaña reCamera en la barra lateral de HA | Ruta de archivo incorrecta o configuración no aplicada | Comprueba la ruta `www/recamera_chat/panel.js` y la configuración de `configuration.yaml` |
| El panel muestra "Disconnected" | Falló la conexión MQTT | Comprueba si la dirección y el puerto del bróker MQTT son correctos |
| La detección de sonido no responde | Micrófono desconectado o permisos insuficientes | Confirma que el micrófono USB esté conectado y comprueba el dispositivo de audio en reCamera Pro |
| La imagen no se muestra | Recurso de la cámara ocupado | Confirma que se haya ejecutado `pkill -x rkipc` para liberar la cámara |

## Recursos

- [Página del producto reCamera Pro](https://www.seeedstudio.com/reCamera-Pro-2GB.html)
- [Documentación oficial de Home Assistant](https://www.home-assistant.io/)
- [Paquete de implementación de reCamera Chat](https://drive.google.com/file/d/1UgukqGPetQhh_klJBN13dTUfxcCZCAMY/view?usp=drive_link)
- [Programa de detección de sonido de reCamera](https://drive.google.com/file/d/1hQZNFvYzIFAPasy6_DWrxtMavjDmzrV_/view?usp=drive_link)
- [Script de instalación automática](https://drive.google.com/file/d/1nFBHJNkOUPqcAAUCYw43IhGhDWIYNhUX/view?usp=drive_link)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos niveles de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>