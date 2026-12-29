---
description: "Preguntas frecuentes sobre reCamera Pro: reinicio del sistema, actualización del firmware, controlador USB NCM, Wi-Fi, descarga del SDK, sustitución de la lente, configuración de IP estática, conversión de modelos, archivos 3D/CAD y transmisión RTSP."
title: Preguntas frecuentes sobre reCamera Pro
sidebar_label: Preguntas y respuestas
keywords:
  - reCamera
  - reCamera Pro
  - Preguntas frecuentes
  - Preguntas y respuestas
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
aliases:
  - /recamera_pro_faqs
  - /recamera_pro_collect_logs
  - /recamera_pro_api_faq
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/es/recamera_pro_qa/
---

# Preguntas frecuentes sobre reCamera Pro

Preguntas frecuentes sobre reCamera Pro. Si tu pregunta no aparece aquí, consulta [Recopilar registros y contactar con soporte](#recopilar-registros--y-contactar-con-soporte) al final de esta página.

## Preguntas frecuentes

### 1. ¿Cómo reinicio el dispositivo?

Consulta https://wiki.seeedstudio.com/es/recamera_pro_firmware_update/#restart-the-system

### 2. ¿Cómo actualizo el firmware?

Consulta https://wiki.seeedstudio.com/es/recamera_pro_firmware_update/#update-the-firmware

### 3. ¿Qué debo hacer si no se reconoce el controlador NCM?

Primero, asegúrate de que el firmware esté actualizado a la versión más reciente. Si sigue sin funcionar, consulta https://wiki.seeedstudio.com/es/recamera_network_connection/#usb-net-setup

### 4. ¿Por qué no puedo conectarme a Wi-Fi?

Comprueba si tu versión del firmware es la más reciente. Si el problema persiste, contacta con nosotros para recibir asistencia posventa.

### 5. ¿Dónde puedo obtener el SDK?

El enlace al SDK está aquí: https://wiki.seeedstudio.com/es/recamera_pro_bsp_download/

### 6. ¿Puedo sustituir la lente?

Sí. reCamera Pro tiene un diseño con lente intercambiable. El panel frontal de la lente es magnético: retira la cubierta frontal y gira la lente para sustituirla.

### 7. ¿Cómo configuro una IP estática?

<details>
<summary>Mostrar la solución</summary>

1. Abre un navegador e introduce la dirección IP actual de la cámara en la barra de direcciones. (Si no la conoces, conecta la cámara al ordenador con un cable USB e introduce `192.168.42.1`.) Pulsa Intro e inicia sesión: el nombre de usuario es `admin` y la contraseña es la que estableciste al iniciar sesión por primera vez.
2. Ve a **Device Info** → **Network Settings** → **Wired Network Settings**.
3. Busca **IP Assignment** y cambia **Automatic** por **Manual**.
4. Completa los tres campos siguientes:
   - **IP address**: una dirección de la misma subred que tu router y que ningún otro dispositivo esté utilizando. Por ejemplo, si tu router es `192.168.1.1`, utiliza `192.168.1.200` (mantén los tres primeros segmentos iguales a los del router y elige un último segmento poco habitual, como 200).
   - **Subnet mask**: `255.255.255.0`
   - **Gateway**: la dirección de tu router, por ejemplo, `192.168.1.1`.
5. Deja el DNS en automático. Si prefieres introducirlo manualmente, utiliza `223.5.5.5` como DNS principal y `8.8.8.8` como DNS secundario.
6. Haz clic en **Save**. Después, accede a la cámara desde el navegador utilizando la nueva IP que acabas de configurar; si la página se abre, la configuración se ha realizado correctamente.

:::warning
⚠️ Ten en cuenta lo siguiente: los tres primeros segmentos de la IP deben coincidir con los de tu router; de lo contrario, no podrás acceder a la cámara. Si eso ocurre, no te preocupes: conecta la cámara al ordenador con un cable USB y visita `192.168.42.1` para volver a cambiarla.
:::

</details>

### 8. ¿Cómo convierto un modelo?

Consulta https://wiki.seeedstudio.com/es/recamera_pro_sensecraft/

### 9. ¿Dónde están los archivos 3D / archivos CAD?

Todavía estamos organizando los archivos correspondientes.

### 10. ¿Cómo utilizo RTSP?

En la interfaz web, busca la sección de configuración de vídeo o visualización y abre **Streaming Settings**. Selecciona el protocolo de transmisión que necesites (por ejemplo, RTSP) y configura la dirección de transmisión, el nombre de usuario y la contraseña de la cuenta. Una vez configurado, puedes utilizar VLC media player para recibir la transmisión de vídeo.

## Solución de problemas por síntoma

Esta página agrupa los problemas habituales de reCamera Pro según **lo que observas**, para que puedas ir directamente a la solución. Si ninguno coincide, [recopila los registros](#recopilar-registros-para-soporte) y compártelos con soporte.

| Síntoma | Sección |
| --- | --- |
| La interfaz web muestra errores de Wi-Fi repetidamente / no se puede obtener una vista previa | [1. Errores de Wi-Fi y ausencia de vista previa](#1-errores-de-Wi-Fi-y-ausencia-de-vista-previa) |
| La carga de un modelo FP16 bloquea la interfaz web | [2. La carga de un modelo FP16 bloquea la interfaz web](#2-la-carga-de-un-modelo-FP16-bloquea-la-interfaz-web) |
| Windows no puede acceder a `192.168.42.1` mediante USB | [3. Falla la conexión USB en Windows](#3-falla-la-conexión-USB-en-Windows) |
| macOS no puede acceder a `192.168.42.1` mediante USB | [4. Falla la conexión USB en macOS](#4-falla-la-conexión-USB-en-macOS) |
| Se pierde el acceso a Internet después de conectar el USB | [5. El ordenador anfitrión pierde Internet mediante USB](#5-el-ordenador-anfitrión-pierde-Internet-mediante-USB) |
| El dispositivo necesita un restablecimiento completo | [6. Restablecimiento de fábrica](#6-restablecimiento-de-fábrica) |

### 1. Errores de Wi-Fi y ausencia de vista previa

**Síntoma**: la interfaz web muestra repetidamente errores de conexión Wi-Fi y no puede mostrar la vista previa en directo.

**Solución**:

- Comprueba que el dispositivo reciba alimentación correctamente: una alimentación inestable es la causa más habitual.
- Si utilizas la interfaz Type-C para la alimentación, asegúrate de que el adaptador sea compatible con el **protocolo PD**.
- Para un funcionamiento fiable, utiliza el cable de alimentación de CC suministrado de fábrica (12 V, 3 A).
- Después de solucionar la alimentación, comprueba la conexión Wi-Fi en **Device Info → Network Settings** y confirma que el LED verde permanezca encendido antes de volver a abrir la vista previa.

### 2. La carga de un modelo FP16 bloquea la interfaz web

**Síntoma**: en el firmware **V1.1.1 y versiones anteriores**, cargar un modelo de precisión FP16 provoca que el proceso principal del sistema se bloquee y que la interfaz web deje de responder.

:::note Terminología
Este problema afecta a la cuantización de modelos **FP16** (coma flotante de 16 bits). Algunos documentos antiguos utilizaban la abreviatura "FB16"; ambas se refieren al mismo formato de cuantización.
:::

**Solución**: utiliza cualquiera de los métodos disponibles:

<details>
<summary>Mostrar la solución</summary>

#### Opción A: Restablecimiento de fábrica

Pulsa y **mantén pulsado el botón situado en el lateral del dispositivo durante 15 segundos** para restaurar la configuración de fábrica. El dispositivo se reiniciará con una configuración limpia y sin el modelo problemático. Consulta [Actualización y recuperación del firmware](/es/recamera_pro_firmware_update/) para conocer el procedimiento completo de restablecimiento.

#### Opción B: Editar el archivo de configuración mediante SSH

1. Conecta el dispositivo mediante USB e inicia sesión por SSH.
2. Abre `/userdata/config/rkipc.ini` para editarlo.
3. En la sección `[rc_model.0]`, cambia el campo `model` a `yolox_s.rknn`.
4. Guarda los cambios y reinicia el dispositivo.

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

</details>

### 3. Falla la conexión USB en Windows

**Síntoma**: después de conectar el cable Type-C, `http://192.168.42.1` no se carga en el navegador de Windows.

**Solución**: normalmente, el adaptador de red virtual de Windows no ha obtenido una dirección IP automáticamente.

<details>
<summary>Mostrar la solución</summary>

1. Abre **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings**.
2. Busca el adaptador con un nombre similar a `Remote NDIS based Internet Sharing Device` o relacionado con reCamera (desconecta y vuelve a conectar el cable para ver qué adaptador desaparece y reaparece: esa es la interfaz de reCamera Pro).
3. Haz clic con el botón derecho → **Properties**.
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

</details>

### 4. Falla la conexión USB en macOS

**Síntoma**: después de conectar reCamera Pro a tu Mac mediante USB, `http://192.168.42.1` no se carga en el navegador.

**Solución**: normalmente, macOS no ha asignado una dirección IP utilizable al servicio de red USB de reCamera Pro. Asigna una dirección manual en la subred `192.168.42.x`.

<details>
<summary>Mostrar la solución</summary>

1. Conecta reCamera Pro a tu Mac con un cable USB-C compatible con la transferencia de datos. Si macOS pregunta si deseas permitir la conexión del accesorio, desbloquea tu Mac y haz clic en **Allow**.
2. Abre **Apple menu → System Settings → Network**. En versiones anteriores de macOS, abre **System Preferences → Network**.
3. Selecciona **reCamera Pro** en la lista de servicios de red. Si el nombre es diferente, desconecta y vuelve a conectar el cable USB para identificar el servicio que aparece cuando se conecta la cámara.
4. En las versiones más recientes de macOS, haz clic en **Details → TCP/IP**. Si **Configure IPv4** ya está visible en el panel Network, cámbialo allí. Establece **Configure IPv4** en **Using DHCP with manual address** e introduce `192.168.42.2` en **IP Address**. Haz clic en **OK** o **Apply**.
5. Abre `http://192.168.42.1` en tu navegador: escribe explícitamente el prefijo `http://`, ya que, de lo contrario, el navegador podría cambiar la solicitud a `https://` y fallar. La página de inicio de sesión del sistema de reCamera Pro confirma que la conexión USB funciona.

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**Si la página de inicio de sesión sigue sin abrirse:**

- **Comprueba primero la conectividad.** En Terminal, ejecuta `ping 192.168.42.1`. Si el ping funciona pero la página no se carga, el problema está en el navegador; si el ping falla, el problema está en la configuración de red.
- **Falta el servicio de red de reCamera Pro.** Vuelve a conectar la cámara directamente a tu Mac y prueba otro puerto USB o un cable de datos que sepas que funciona. Mantén pulsada la tecla **Option** mientras abres el menú Apple, selecciona **System Information** y comprueba **Hardware → USB** para ver si macOS detecta la cámara.
- **El servicio muestra "Not Connected" o una IP autoasignada (`169.254.x.x`).** En el panel **TCP/IP**, haz clic en **Renew DHCP Lease**, o desactiva y vuelve a activar el servicio de red de reCamera Pro.

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

</details>

### 5. El ordenador anfitrión pierde Internet mediante USB

**Síntoma**: después de conectar reCamera al ordenador mediante USB, el ordenador anfitrión no puede acceder a Internet.

Esto ocurre porque el adaptador de red USB tiene prioridad en la tabla de enrutamiento del sistema operativo. Consulta el [diagrama de solución de problemas de conexión de red](https://wiki.seeedstudio.com/es/recamera_network_connection/#error-de-red-del-ordenador) para encontrar la solución.

### 6. Restablecimiento de fábrica

Si ninguna de las situaciones anteriores se aplica y el dispositivo sigue funcionando incorrectamente, restaura la configuración de fábrica:

- **Hardware**: mantén pulsado el botón lateral durante **unos 15 segundos** hasta que se escuche un aviso sonoro. Espera a que el LED verde permanezca encendido de forma continua.
- **WebUI**: **Device Info → System Settings → Factory Reset**.

Consulta [Actualización y recuperación del firmware](/es/recamera_pro_firmware_update/) para saber qué se conserva y qué se borra.

### Otros problemas

- Problemas de RTSP, grabación o almacenamiento → [Configuración de grabación de eventos](/es/recamera_pro_record_settings/) y [Buscar grabaciones y almacenamiento](/es/recamera_pro_storage/).
- Problemas de conversión de modelos o inferencia → [Configuración de inferencia de IA](/es/recamera_pro_ai_inference/); para modelos personalizados, consulta [Elegir una ruta de implementación de modelos](/es/recamera_pro_model_path/).
- Fallos en las llamadas a la API → [Solución de problemas de la API](#solucionar-problemas-de-llamadas-a-la-API) (marcador de posición B4 / T3).
- Cualquier otro problema → [recopila registros](#recopilar-registros-para-soporte) y, a continuación, envía el paquete de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas) y las versiones de hardware y firmware a **techsupport@seeed.io**.

{/* TODO(verify): añadir referencias cruzadas a problemas de RTSP, grabación, almacenamiento y solución de problemas de la API a partir de casos reales de soporte cuando se incorpore T3 (api_troubleshooting.md). */}

## Solucionar problemas de llamadas a la API

### Inicio de sesión

#### El inicio de sesión devuelve iStatus=-1, ¿qué debo hacer?

La contraseña es incorrecta. Comprueba que el nombre de usuario y la contraseña sean correctos. El nombre de usuario predeterminado es `admin`.

#### El inicio de sesión devuelve iStatus=-3, ¿qué debo hacer?

Los intentos fallidos de inicio de sesión repetidos han activado un bloqueo basado en la IP. Espera `sWaittime` segundos a que expire el bloqueo y vuelve a intentarlo.

#### El inicio de sesión se realiza correctamente, pero las llamadas posteriores a la API devuelven 401, ¿qué debo hacer?

El token falta o ha caducado. Asegúrate de que la cabecera de la solicitud incluya `Cookie: token=<JWT_TOKEN>` y de que el token no haya superado su período de validez de 24 horas. Si ha caducado, vuelve a iniciar sesión.

#### ¿Durante cuánto tiempo es válido el token?

El token es válido durante 24 horas de forma predeterminada (`Max-Age=86400`). Cuando caduque, vuelve a iniciar sesión para obtener uno nuevo.

### Red

#### No se puede acceder al dispositivo después de cambiar la configuración de red, ¿qué debo hacer?

Cambiar la dirección IP, la puerta de enlace o los parámetros de Wi-Fi puede hacer que cambie la dirección del dispositivo. Accede al dispositivo mediante la nueva dirección o recupera el acceso mediante una conexión de red directa.

#### ¿Cuál es la diferencia entre /network/wlan y /network/wifi?

`/network/wlan` sirve para configurar IPv4 inalámbrico (dirección, puerta de enlace, máscara y DNS). `/network/wifi` sirve para consultar la información de la conexión Wi-Fi actual, conectarse y desconectarse.

#### ¿Qué debo introducir en sSsid al conectarme a Wi-Fi?

`sSsid` es el identificador único de la red Wi-Fi. Primero llama a `/network/wifi-list` y luego utiliza el valor `sBssid` de la lista para conectarte.

### HTTPS

#### El navegador advierte de que el certificado no es de confianza al acceder mediante HTTPS, ¿qué debo hacer?

El dispositivo utiliza un certificado autofirmado. Para pruebas locales, puedes continuar a pesar de la advertencia. Para una implementación en producción, instala un certificado de confianza.

#### No se puede acceder al dispositivo mediante HTTP después de activar HTTPS, ¿qué debo hacer?

Después de activar HTTPS, utiliza `https://<DEVICE_IP>` para todos los accesos posteriores.

### Rutas de la API

#### ¿Por qué algunas rutas comienzan con /api/v1/ y otras con /cgi-bin/?

La mayoría de los puntos de acceso requieren la ruta base CGI `/cgi-bin/entry.cgi`. Los puntos de acceso del puerto serie (`/api/v1/device/serial-port`), de archivos básicos (`/api/v1/file`) y de retransmisión de almacenamiento (`/storage/relay/...`) son rutas directas que omiten la capa CGI.

#### ¿Por qué un punto de acceso devuelve 404?

Es posible que la versión actual del firmware no implemente ese punto de acceso o que la ruta esté construida incorrectamente. Comprueba si la ruta necesita `/cgi-bin/entry.cgi` y verifica la versión del firmware.

### Almacenamiento y captura

#### Mi URL /storage/relay/... ha dejado de funcionar, ¿por qué?

Los directorios de retransmisión son temporales y caducan tras un período de inactividad (300 segundos de forma predeterminada). Solicita `RELAY` de nuevo mediante `POST /record/storage/control` para renovar el tiempo de espera y comprueba `iRelayTimeoutRemain` en `dRelayStatus`. La ranura debe estar en el estado `CONFIGURED` o en uno superior.

#### El inicio de la captura indicó que se realizó correctamente, pero falta el archivo, ¿qué debo comprobar?

La captura es asíncrona. Consulta periódicamente `GET /record/capture/status` y supervisa `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Asegúrate de que `sOutput` sea una ruta absoluta dentro de `/mnt` y de que la ranura de almacenamiento esté en estado `READY`.

#### La actualización del firmware devuelve el código 10003, ¿qué debo hacer?

Ya hay una descarga de firmware en curso. Comprueba `GET /system/firmware-download-progress`, espera a que termine o cancélala con `POST /system/firmware-download-cancel`.

### Exportación de registros

#### Cómo exportar registros para soporte

Si los pasos anteriores no resuelven el problema, recopila los registros del dispositivo y envíalos al soporte técnico:

1. Asegúrate de que SSH esté activado en el dispositivo (configuración de conexión de la interfaz web o `POST /system/ssh` con `{"bRunning": true}`) y, a continuación, empaqueta los registros en el dispositivo:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Copia el archivo comprimido a tu ordenador:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Anota la versión del firmware y el modelo del dispositivo:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte](#recopilar-registros-para-soporte) para conocer otras formas de recopilar registros, incluida la descarga desde System Log en la interfaz web.

Para consultar la lista completa de códigos de estado de respuesta, consulta [Códigos de error de la API](/es/recamera_pro_api_error_codes/). Para el uso general de la API, comienza con la [Introducción a la API](/es/recamera_pro_api_introduction/).

## Recopilar registros para soporte

Cuando [Solucionar problemas por síntoma](#solucionar-problemas-por-síntoma) no resuelve un problema, el siguiente paso es recopilar registros e información del dispositivo. El equipo de soporte solicitará:

1. **Versión del firmware e información básica del dispositivo** — qué ejecuta el dispositivo.
2. **Registros del sistema** — qué estaba haciendo el dispositivo cuando ocurrió el problema.
3. **Pasos para reproducir el problema** — cómo provocar el problema de forma fiable.

{/* TODO(verify): confirmar si el dispositivo o la WebUI ofrecen una función para «exportar un paquete de soporte» con un solo clic en el firmware actual y documentarla aquí si está disponible. */}

### 1. Versión del firmware e información básica del dispositivo

Abre **Device Info** en la barra de navegación izquierda:

- **Basic Information** — información sobre las versiones de hardware y software y el uso de recursos del sistema.
- **System Settings** — versión actual del firmware.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

Anota lo siguiente e inclúyelo en tu solicitud de soporte:

| Elemento | Dónde encontrarlo |
| --- | --- |
| Versión del firmware | Device Info → System Settings |
| Modelo de hardware / SKU | Basic Information |
| Versiones de software | Basic Information |
| Uso de recursos del sistema (CPU, memoria, almacenamiento) | Basic Information |

### 2. Registros del sistema

Abre **Terminal** en la barra de navegación izquierda y, a continuación, cambia al área **System Log**.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/20260708190224_6_2.png" />

Desde aquí puedes:

- Ver la salida del registro del sistema en tiempo real.
- Filtrar los registros por nivel o palabras clave.
- Limpiar la visualización actual.
- **Descargar los archivos de registro** — esto es lo que necesita el equipo de soporte.

#### Qué recopilar en los registros

- Reproduce el problema mientras se transmite el registro del sistema.
- Descarga el registro **inmediatamente después** de que ocurra el problema, para que las entradas pertinentes sigan en el búfer.
- Si el problema es intermitente, descarga los registros después de cada aparición y anota la marca de tiempo de cada evento.

### 3. Consola de terminal (opcional, para usuarios avanzados)

La **consola de terminal** dentro de Terminal te permite iniciar sesión en la consola del sistema de reCamera Pro directamente desde la interfaz web, sin una herramienta SSH independiente.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

Credenciales predeterminadas para la consola de terminal:

```
Username: root
Password: recamera
```

:::caution
La consola de terminal proporciona acceso completo al sistema. Ejecuta únicamente comandos que entiendas y no modifiques archivos del sistema a menos que el equipo de soporte te lo indique.

{/* TODO(verify): confirmar si la contraseña predeterminada del terminal sigue siendo `recamera` en el firmware actual y si cambiar la contraseña de administrador de la WebUI también cambia la contraseña de root del terminal. */}
:::

Si has [activado SSH](/es/recamera_pro_device_info/) en Connection Settings, también puedes conectarte mediante SSH para recopilar registros; esto es útil si la propia WebUI no responde.

### 4. Pasos para reproducir el problema

El equipo de soporte preguntará cómo provocar el problema. Anota:

- Qué estabas haciendo cuando apareció el problema (por ejemplo, cargar un modelo, iniciar una grabación o conectarte a Wi-Fi).
- Qué esperabas que ocurriera y qué ocurrió realmente.
- Si el problema es reproducible, intermitente o puntual.
- La versión del firmware y cualquier cambio reciente (carga de modelos, importación de configuración o actualización del firmware).

### Envío al equipo de soporte

Una solicitud de soporte completa incluye:

| Elemento | Fuente |
| --- | --- |
| Versión del firmware | Paso 1 |
| Captura de pantalla de la información básica del dispositivo | Paso 1 |
| Archivo de registro del sistema descargado | Paso 2 |
| Pasos para reproducir el problema | Paso 4 |

Adjunta estos elementos al abrir una solicitud de soporte. Cuanto más completa sea la información inicial, más rápida será la resolución.

## Recopilar registros y contactar con soporte

Si ninguna de las respuestas anteriores resuelve tu problema, recopila los registros del dispositivo y contacta con nuestro equipo de soporte técnico.

El método recomendado es mediante la WebUI: abre **Terminal** → **System Log** y descarga los archivos de registro inmediatamente después de que ocurra el problema. Consulta [Recopilar registros para soporte](#recopilar-registros-para-soporte) para obtener la guía completa, incluido dónde encontrar la versión del firmware y la información del dispositivo.

También puedes recopilar registros mediante SSH (sustituye `<device-ip>` por la dirección IP de tu dispositivo; SSH debe estar activado en Connection Settings):

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Envía los archivos de registro por correo electrónico a **techsupport@seeed.io** junto con:

- Una descripción del problema: qué hiciste, qué ocurrió y qué esperabas que ocurriera.
- El modelo de tu hardware y la versión del firmware.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
