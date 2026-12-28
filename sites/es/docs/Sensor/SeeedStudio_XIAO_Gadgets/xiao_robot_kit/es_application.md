---
description: "Ejemplos de aplicación para el XIAO Robot Kit: flashea el proyecto de control remoto web y conduce el coche desde una página del navegador, o flashea el firmware BLE y contrólalo desde cualquier herramienta BLE."
title: Aplicación
keywords:
  - xiao robot kit
  - esp32s3
  - control remoto wi-fi
  - control remoto web
  - monitorización de batería
  - ble gatt
  - esp-idf
  - boceto de arduino
  - aplicación de robot
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_application
sku: 100058302
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Atul
createdAt: '2026-11-13'
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/es/xiao_robot_kit_application/
---

# Aplicación

<div class="table-center">
<table align="center">
  <tr>
    <th>XIAO Robot Kit</th>
    <th>XIAO Robot Board</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.jpg" style={{width:320, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/bazaar_xiao_robot_board1.jpg" style={{width:320, height:'auto'}}/></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7054" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Consigue uno ahora 🖱️</font></span></strong></a></div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7055" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Consigue uno ahora 🖱️</font></span></strong></a></div></td>
  </tr>
</table>
</div>

## Descripción general

Dos ejemplos, el más fácil primero: conduce el coche desde una página del navegador y luego desde una herramienta BLE. Ambos son los mismos tres pasos: flashearlo, conectarse a él y conducirlo.

- **[Aplicación 1: Conducir desde un navegador](#app-1-browser)**: la placa sirve su propia página por Wi‑Fi. No hay nada que instalar.
- **[Aplicación 2: Enviar comandos BLE](#app-2-ble)**: la placa se convierte en un periférico BLE y cualquier cliente BLE puede escribirle comandos.

Ambos proyectos viven en el [repositorio de ejemplos](https://github.com/Seeed-Projects/XIAO-Robot-Kit), uno por carpeta. Ábrelo cuando quieras cambiar cómo se mueve el coche. Los pines, el cableado y la alimentación se tratan en [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/) y en [Experimentos de hardware](https://wiki.seeedstudio.com/es/xiao_robot_kit_hardware_experiments/).

## Aplicación 1: Conducir desde un navegador por Wi‑Fi {#app-1-browser}

Carga un proyecto y el kit se convierte en un servidor web: la página que sirve es todo el control remoto, así que no hay ninguna app que instalar ni ninguna biblioteca que añadir.

### Componentes necesarios

- Un **XIAO Robot Kit** con una batería cargada en el **conector de batería**: los motores consumen más de lo que puede dar un puerto USB
- Un teléfono o portátil en la misma red Wi‑Fi que la placa
- Arduino IDE con el **núcleo esp32 3.x** instalado, como se describe en [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/)
- La carrocería del coche sobre la que se ejecuta esto; si quieres imprimirla, los archivos 3D están en la sección **Resources** de [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/#resources), bajo **Mechanical Design**

### Configura tu Wi‑Fi

El Wi‑Fi vive en un solo lugar: `WIFI_SSID` y `WIFI_PASS`, las dos líneas al principio de `examples/xiao_robot_kit_web_remote/src/app/car_config.h`, ambas establecidas en `HelloWorld`. Sustitúyelas por el nombre y la contraseña de tu propia red: la placa solo se une después de que ambas coincidan con tu router, y volver a flashearla en una red diferente también cambia la dirección que la placa imprime al arrancar.

:::tip
La placa solo se une a redes de **2,4 GHz**. Si tu router publica un solo nombre para ambas bandas, dale a la banda de 2,4 GHz su propio SSID y usa ese.
:::

### Carga el proyecto

- Abre `examples/xiao_robot_kit_web_remote/xiao_robot_kit_web_remote.ino` en el Arduino IDE.
- Ajusta **Tools > Board** a `XIAO_ESP32S3_PLUS`.
- Ajusta **Tools > Port** al puerto que apareció cuando conectaste la placa.
- Haz clic en **Upload** (→).

### Abre la página

Abre el monitor serie a 115200 baudios. Una vez que la placa se haya unido a tu red, imprime dos líneas: la IP que se le asignó y la dirección de la página. Tu router reparte las suyas propias, así que la dirección de la captura de pantalla de abajo no será la que tú obtengas.

Copia la dirección de tu propio registro y pégala en el navegador. Esa siempre funciona.

Prueba primero con `http://xiaorobot.local`: es más corta de escribir y sobrevive a una IP nueva porque el firmware anuncia el nombre por sí mismo mediante mDNS. Algunas redes bloquean mDNS y el nombre no se resolverá allí: entonces la IP de tu registro es la forma de entrar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_serial_log.jpg" style={{width:700, height:'auto'}}/></div>

### Condúcelo

1. Enciende el coche y déjalo quieto durante 3–5 s: el giróscopo toma una lectura de velocidad cero sin interrupciones y un intento perturbado se reintenta una vez.
2. Mantén pulsada una tecla de dirección para conducir y suéltala para parar.
3. Pulsa **CALIBRATE** en la página siempre que el coche se haya levantado o golpeado, y mantenlo quieto hasta que desaparezca la nota *Calibrating*: eso es lo que vuelve a poner a cero el giróscopo.
4. Pulsa la tecla central para detenerlo de inmediato: la barra espaciadora y Esc hacen lo mismo.
5. **SET FORWARD** convierte el rumbo actual en el nuevo adelante; **HOLD** repite la última dirección mientras no se pulse ninguna tecla.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_phone_driving.gif" style={{width:320, height:'auto'}}/></div>

### Lo que deberías ver

- La telemetría llega cinco veces por segundo y una ventana de registro refleja todo lo que imprime el firmware, de modo que se puede vigilar el coche sin ningún cable USB conectado.
- La fila de la batería muestra el recuento ADC bruto junto a los voltios, por ejemplo `ADC 2312 · 8.47 V`.
- Si cortas el enlace Wi‑Fi, el coche se detiene por sí solo en 1,5 s.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_page_on_phone.jpg" style={{width:320, height:'auto'}}/></div>

:::tip
La medición de la batería está en el **conector de batería**, no en la entrada de 5 V. El PMIC BQ25886 carga y eleva la tensión del paquete, así que solo con USB‑C ese conector ya marca 8,3–8,4 V: 8,5 V es normal, no un error de calibración. El firmware considera 8,40 V como lleno y 6,00 V como vacío.
:::

## Aplicación 2: Enviar comandos BLE desde una herramienta {#app-2-ble}

Esta es un proyecto ESP-IDF en lugar de un boceto de Arduino. Convierte el kit en un periférico BLE con una sola característica escribible, y lo que escribas ahí se ejecuta como el mismo comando que acepta el shell `robot>`: el teléfono es un control remoto para el firmware que ya tienes.

### Componentes necesarios

- Un **XIAO Robot Kit** y un cable USB‑C
- **VS Code** con la **extensión ESP-IDF** y ESP-IDF **v6.1**
- Una app de escáner BLE en tu teléfono, como nRF Connect
- La carrocería del coche sobre la que se ejecuta esto; si quieres imprimirla, los archivos 3D están en la sección **Resources** de [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/#resources), bajo **Mechanical Design**

### Flashea el firmware

- Haz clic derecho en la carpeta `examples/xiao_robot_kit_ble_control` y elige **Open with Code**: a partir de ahí la extensión se hace cargo del proyecto.
- Si pide un target, elige `esp32s3`; si pide un puerto, toma el que apareció cuando conectaste la placa.
- Pulsa **Build** en la barra de estado de ESP-IDF y luego **Flash**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_idf_build_bar.jpg" style={{width:700, height:'auto'}}/></div>

No hace falta configurar nada más: la flash de 16 MB, la PSRAM de 8 MB y la consola USB Serial/JTAG ya están fijadas en `sdkconfig.defaults`.

Abre el monitor cuando termine el flasheo: cae en un prompt `robot>`. Escribe `drive 20 20` y luego `stop`. Si el coche pasa por encima del cable, el firmware está bien y lo que quede por arreglar está en la radio.

### Conéctate y escribe

1. Escanea **XIAO Robot Kit** y conéctate: las capturas de pantalla de abajo usan **nRF Connect**, y [el Experimento 2 en Experimentos de hardware](https://wiki.seeedstudio.com/es/xiao_robot_kit_hardware_experiments/#exp-2-comandos-ble) cubre esa app con más detalle.
2. Abre el servicio `a2f39c10-7e4b-4d21-8a61-0f3bc9d15001`, elige la única característica `a2f39c11-7e4b-4d21-8a61-0f3bc9d15001` que hay debajo y suscríbete a las notificaciones.
3. Mantén el formato de escritura en **UTF-8** y escribe `drive 20 20`.

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_scan.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write_format.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

Ambas ruedas giran y la característica notifica de vuelta `OK|drive 20 20|$`. Escribe `stop` para terminar la marcha.

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_reply.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

Un comando que el shell no conoce responde `ERR|UNKNOWN|$`, uno que falla mientras se ejecuta responde `ERR|EXEC|$`, y una escritura de más de 63 bytes responde `ERR|LENGTH|$`: 63 bytes es todo lo que lleva una sola escritura, así que un comando de longitud completa necesita un ATT MTU de 66.

La placa sale de fábrica llamada **XIAO Robot Kit**. Cámbiale el nombre escribiendo `btname set XIAO-Robot-Kit-01`: de 1 a 26 caracteres de `A-Z`, `a-z`, `0-9`, `.`, `_` y `-`, guardados en NVS, por lo que sobreviven a ciclos de alimentación y reflasheos.

### Comandos que vale la pena probar

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>Comando</th><th>Qué hace</th></tr>
  </thead>
  <tbody>
    <tr><td>`drive <left> <right>`</td><td>PWM en lazo abierto, de `-100` a `100`, funcionando hasta `stop`</td></tr>
    <tr><td>`speed <left> <right>`</td><td>El mismo rango en el PID del codificador: `100` pide 5766 cuentas/s</td></tr>
    <tr><td>`stop`</td><td>Cancela lo que esté en ejecución y apaga ambas ruedas</td></tr>
    <tr><td>`move_forward`, `spin_clockwise`</td><td>Medido por la IMU: un segundo en línea recta o un giro completo de 360°</td></tr>
    <tr><td>`rgb <r> <g> <b>`</td><td>La tira de luz de 10 píxeles</td></tr>
  </tbody>
</table>

El firmware acepta 45 comandos en total, y `examples/xiao_robot_kit_ble_control/README.md` en el repositorio documenta cada uno de ellos. Cada uno también funciona en el shell `robot>`, que es el lugar más rápido para depurar.

### Seguridad

- Levanta las ruedas del escritorio para la primera prueba y mantén el interruptor de encendido al alcance de la mano.
- No hay tiempo de espera inactivo: `drive`, `speed` y los preajustes siguen ejecutándose hasta que llegue `stop` u otro comando de conducción.
- Una desconexión BLE o un reinicio de NimBLE detiene todos los motores y cancela cualquier preajuste en ejecución.

## Preguntas frecuentes

### P1: La página no se abre en el navegador

R: Lee primero el registro serie. Sin una línea de IP, la placa nunca se unió a la red: comprueba el SSID, la contraseña y la banda de 2,4 GHz. Si el registro sí muestra una IP y la página sigue sin cargarse, la solicitud no está llegando a la placa: una dirección incorrecta, un teléfono en una red diferente o un router con el aislamiento de AP activado.

## Soporte técnico y debate sobre el producto

Gracias por elegir nuestros productos. Estamos aquí para ofrecerte distintos tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>