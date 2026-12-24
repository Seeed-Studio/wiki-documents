---
description: Recibe transmisiones ADS-B de 1090 MHz en un SenseCAP MeshTracker X1 y rastrea aeronaves cercanas en un navegador mediante Bluetooth o USB serie.
title: Seguimiento de aeronaves ADS-B
keywords:
  - SenseCAP
  - MeshTracker X1
  - Meshtastic
  - LR2021
  - ADS-B
  - Seguimiento de aeronaves
  - 1090 MHz
  - Web Bluetooth
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png
slug: /meshtastic_x1_adsb
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 12/23/2026
  author: Michelle Huang
createdAt: 2026-12-24T00:00:00.000Z
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/es/meshtastic_x1_adsb/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Rastrea aeronaves con SenseCAP MeshTracker X1

Usa tu SenseCAP MeshTracker X1 para recibir señales de vigilancia dependiente automática por radiodifusión (ADS-B) de aeronaves cercanas y ver sus indicativos, altitud, velocidad y posición en tu navegador.

## Cómo funciona

La radio LR2021 del X1 recibe mensajes ADS-B en formato de enlace descendente 17 (DF17) a 1090 MHz. Los transmite mediante BLE o USB. Tu navegador decodifica los informes y representa las posiciones de las aeronaves.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/adsb-flow.svg" alt="Aircraft broadcast ADS-B signals at 1090 MHz to the X1, which sends reports to the dashboard over BLE or USB." width={900} height="auto" /></p>

El X1 utiliza una sola radio para ambos modos. La mensajería de Meshtastic se pausa mientras la recepción ADS-B está activa.

:::caution
Usa esta pantalla solo para observación. Los informes pueden estar retrasados o incompletos. Nunca dependas de ella para navegar o evitar colisiones.
:::

## Flashea el firmware

[Descarga el firmware y el panel del X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.zip) y extrae el archivo. Si ya tienes el firmware v2, pasa a [Activar el modo ADS-B](#activar-el-modo-ADS-B).

### 1. Activa el modo DFU

Desconecta el USB. Mantén pulsado el botón frontal, conecta rápidamente el cable de datos USB a tu ordenador y sigue pulsando hasta que el LED se ilumine en **blanco fijo**. Suelta el botón.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/dfu.webp" alt="Hold the X1 front button while connecting the USB cable" width={340} height="auto" /></p>

### 2. Copia el UF2

Busca una unidad extraíble llamada **X1**. Si no aparece, prueba con otro cable de datos y repite la secuencia del botón.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/drive.png" alt="X1 removable drive in the computer's file manager" width={250} height="auto" /></p>

Copia **X1-Meshtastic-ADSB-RX-v2.uf2** en la raíz de la unidad. Deja el cable conectado hasta que termine la copia. La unidad desaparece cuando el X1 se reinicia.

## Activa el modo ADS-B

Usa el botón frontal para cambiar de modo. Si no alcanzas a ver la luz azul de inicio después del flasheo, espera a que se inicie Meshtastic y pulsa cinco veces.

| Estado del X1 | Acción del botón | Resultado |
| --- | --- | --- |
| Inicio, azul fijo (3 s) | Pulsar dos veces | Iniciar ADS-B |
| Inicio, azul fijo (3 s) | Esperar 3 segundos | Iniciar Meshtastic |
| Meshtastic | Pulsar 5 veces rápidamente | Reiniciar en ADS-B |
| ADS-B | Mantener pulsado durante 2,2 s, soltar y esperar | Volver a Meshtastic |

En modo ADS-B, un LED azul intermitente indica que el X1 está escuchando. El verde indica que ha recibido un informe válido.

## Recibe tu primera aeronave

### Busca una vista despejada del cielo

Lleva el X1 al exterior, lejos de tejados, estructuras metálicas y edificios altos. Permanece dentro del alcance BLE para ver los datos en directo o usa un cable USB con un portátil. También puedes dejar el X1 encendido y escuchando, y volver a conectarte más tarde.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/Scanning.gif" alt="X1 scanning for ADS-B broadcasts" width={300} height="auto" /></p>

### Conecta el panel

En Chrome o Edge para escritorio, abre [el panel v2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.html) en una pestaña independiente del navegador o abre el archivo del panel extraído. Si tu navegador bloquea el acceso a dispositivos locales, usa el panel en línea.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/connect.png" alt="Disconnected dashboard with Bluetooth and USB Serial buttons" width={900} height="auto" /></p>

Selecciona tu método de conexión a continuación. Una vez conectado, comprueba que la radio esté en modo de recepción (RX).

<Tabs defaultValue="ble">
<TabItem value="ble" label="Bluetooth">

1. Activa Bluetooth en el ordenador y haz clic en **Bluetooth** en el panel.
2. Selecciona **X1-ADSB** en el selector de dispositivos del navegador y confirma.
3. Comprueba que aparezcan **BLE A· Receiver online** y **RX**. Si solo aparece tu dispositivo de malla habitual, repite la secuencia para activar el modo ADS-B.

</TabItem>
<TabItem value="usb" label="USB serie">

1. Conecta el X1 con un cable de datos USB. Cierra cualquier monitor serie o herramienta de flasheo que esté usando el puerto.
2. Haz clic en **USB Serial**, selecciona el puerto serie del X1 y confirma.
3. Comprueba que aparezcan **USB A· Receiver online** y **RX**. Si el X1 aparece como una unidad extraíble, todavía está en modo DFU.

</TabItem>
</Tabs>

### Comprueba la recepción en el X1

Puedes comprobar el LED sin volver a tu ordenador. El ciclo ADS-B utiliza señales visuales y no activa el zumbador.

| LED | Significado |
| --- | --- |
| Breve pulso azul cada 1,5 segundos | Esperando el primer informe DF17 válido de esta sesión. |
| Verde fijo | Se recibió un informe válido en los últimos 10 segundos. |
| Dos destellos verdes cada dos segundos | El X1 recibió un informe válido anteriormente en esta sesión. No se ha recibido ningún informe válido nuevo en los últimos 10 segundos. |
| Rojo fijo | Falló la inicialización de la radio. Consulta el código de error y la etapa en el panel. |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/received.gif" alt="X1 after receiving a valid ADS-B report" width={800} height="auto" /></p>

### Verifica tu primer informe

Comprueba primero que aparezcan **Receiver online** y **RX**. Confirman el enlace de datos y el estado del receptor. Observa cómo aumenta **valid**. La dirección de la Organización de Aviación Civil Internacional (ICAO) de cada aeronave aparece como seis dígitos hexadecimales en **Flight / ICAO**. Eso basta para confirmar la recepción de aeronaves, aunque la pantalla circular esté vacía.

Selecciona una fila para consultar sus datos más recientes. Cuando haya una posición disponible, selecciona la aeronave en el radar para resaltar su fila.

:::tip
Si sales del alcance BLE, mantén el X1 encendido y vuelve a conectarte desde la misma pestaña del navegador. El X1 puede volver a transmitir hasta 256 informes de los últimos cinco minutos. Un tráfico intenso puede sobrescribir antes los informes más antiguos. Al reiniciar se borra esta memoria.
:::

## Interpreta el panel

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png" alt="The radar plots one aircraft while the list shows three aircraft with different fields available." width={900} height="auto" /></p>

### Por qué difieren los recuentos

Cada aeronave envía varios informes. Un informe puede añadir una aeronave a la lista, pero el radar necesita una posición para poder representar un símbolo.

| Indicador | Cómo interpretarlo |
| --- | --- |
| Valid / rejected | Totales del receptor para tramas DF17 aceptadas y lecturas fallidas u otros formatos. Muchos informes pueden proceder de una sola aeronave. |
| ICAO since boot | Direcciones distintas registradas durante esta sesión del receptor, hasta 256. |
| Decoded frames | Informes procesados por esta página.  |
| Plotted | Aeronaves con una posición decodificada de menos de cinco minutos de antigüedad. Una posición puede ser anterior al mensaje más reciente. |

### Establece el centro del radar

- **Auto center** usa la primera posición disponible de una aeronave como referencia inicial. Una aeronave en el centro de la pantalla puede estar lejos de ti. Para obtener una vista centrada en el receptor, elige 

- **Use my location** si el ordenador está junto al X1, o despliega **Set receiver location**, introduce la latitud y longitud del X1 en grados decimales y haz clic en **Apply**.

Los símbolos verdes muestran posiciones recientes. Los símbolos grises indican posiciones de más de 45 segundos de antigüedad o un flujo desconectado o detenido.

## Vuelve a Meshtastic

Haz clic en **Disconnect**. Mantén pulsado el botón del X1 durante unos **2,2 segundos** hasta que se reinicie y luego suéltalo. Deja pasar el intervalo azul de inicio de tres segundos sin pulsar el botón. Vuelve a conectarte con la aplicación Meshtastic. Cerrar el navegador por sí solo deja el receptor en modo ADS-B.

Para restaurar el firmware estándar, sigue la [guía oficial de flasheo del X1](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/).

## Personaliza tu propio receptor ADS-B

Descarga el [paquete de código fuente v2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2-source.zip). Las rutas del firmware que aparecen a continuación son relativas al directorio `mesh/` incluido. El código del navegador está en `X1-ADSB-v2/X1-ADSB-v2.html`.

<details>
<summary>Cambia cómo entra el X1 en modo receptor</summary>

En `src/input/ButtonThread.cpp`, el controlador de pulsaciones múltiples usa `case 5` para establecer un marcador de arranque de un solo uso y reiniciar. En `src/main.cpp`, el código de inicio llama a `x1AirBoot()` desde `src/X1Air.cpp`. Esta función consume el marcador o comprueba si hay dos pulsaciones durante el inicio. Para cambiar el atajo, elige un número de pulsaciones sin usar en la estructura de selección y conserva la lógica del marcador y del reinicio. Mantén una forma inequívoca de volver al modo de malla.

</details>

<details>
<summary>Ajusta la detección de radio y el procesamiento de tramas</summary>

En `src/X1Air.cpp`, `configureAir()` usa el detector de modulación por encendido y apagado (OOK) del LR2021 a 1090 MHz con decodificación Manchester invertida para recuperar las dos posiciones de pulso de medio bit. 

```cpp
float noise = r.getRSSI(false);
float threshold = (noise < -20 && noise > -150) ? noise + 10 : -85;
STEP(setOokDetectionThreshold(threshold));
```

Para comparar umbrales, cambia el desplazamiento en pequeños incrementos y registra los informes válidos y los candidatos rechazados durante intervalos comparables. Mantén activados la comprobación de redundancia cíclica (CRC) y el filtro DF17. El controlador de interrupciones `airIRQ()` solo establece una marca. El bucle principal lee el paquete, comprueba `(data[0] >> 3) == 17` y lo guarda en un búfer circular. Evita las tareas lentas en el controlador de interrupciones.

</details>

<details>
<summary>Lee el flujo v2 en tu propia aplicación</summary>

`StreamState::service()` envía texto delimitado por saltos de línea. Abre el puerto serie USB a 115200 baudios. Para BLE, el X1 emula un receptor/transmisor asíncrono universal (UART). Suscríbete a la característica de transmisión (TX) del servicio UART de Nordic.

| Elemento BLE | Identificador único universal (UUID) |
| --- | --- |
| Servicio | `6e400001-b5a3-f393-e0a9-e50e24dcca9e` |
| Notificación TX | `6e400003-b5a3-f393-e0a9-e50e24dcca9e` |

Vuelve a ensamblar los fragmentos hasta que llegue un salto de línea. Los fragmentos BLE pueden ser tan cortos como una parte de un registro. Estos ejemplos muestran una línea de estado seguida de un informe de aeronave.

```text
#V2,AE123456,98000,4,0,0,4,0,3,RX
!2,6000,8D40621D58C386435CC412
```

Los campos de estado son el identificador de arranque (ID), el tiempo de actividad en milisegundos, los indicadores de reinicio, el motivo de la última desconexión BLE, el resultado de la radio, el recuento de registros válidos, el recuento de registros rechazados, el recuento de direcciones únicas y la etapa de la radio. Los campos del informe son el número de secuencia, la antigüedad en milisegundos y 22 dígitos hexadecimales. Los tres bytes de paridad originales ya se han eliminado.

Consulta `ingest()` en el script del panel para descartar secuencias duplicadas dentro de una sesión de arranque y restar la antigüedad indicada de la hora de llegada. Borra el seguimiento de secuencias cuando cambie el ID de arranque.

</details>

## Solución de problemas

<details>
<summary>El receptor está conectado, pero no veo ninguna aeronave.</summary>

Comprueba que la etapa de la radio sea **RX** y que el tiempo de actividad avance. Si el LED sigue parpadeando en azul, desplázate a un lugar más despejado y observa durante varios minutos. La recepción depende del tráfico local, los obstáculos y la respuesta de la antena a 1090 MHz. Un aumento del recuento de registros rechazados por sí solo no confirma un informe de aeronave válido.

</details>

<details>
<summary>El navegador no encuentra X1-ADSB.</summary>

Comprueba el LED para confirmar que está en modo ADS-B. Cierra otros clientes, activa Bluetooth y abre el panel directamente en un navegador compatible. Si el selector de Bluetooth no está disponible, prueba el puerto serie USB. Un LED blanco y una unidad X1 indican que la placa está en modo DFU.

</details>

<details>
<summary>El LED permanece rojo.</summary>

Comprueba el error y la etapa de la radio en el panel. Vuelve a conectar el dispositivo con un cable de datos USB que sepas que funciona e intenta entrar de nuevo en el modo ADS-B. Esto ayuda a distinguir una pérdida de conexión de un reinicio del receptor.

</details>

## Recursos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
