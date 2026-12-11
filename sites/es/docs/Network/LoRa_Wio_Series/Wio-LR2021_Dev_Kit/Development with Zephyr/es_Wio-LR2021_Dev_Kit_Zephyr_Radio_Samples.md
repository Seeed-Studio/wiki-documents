---
description: Ejemplos de prueba de portabilidad, enlace FLRC y enlace ascendente LoRaWAN para la radio LR2021 del Wio-LR2021 Dev Kit, desarrollados con Zephyr.
title: Ejemplos de radio en el Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - Zephyr
  - LR2021
  - FLRC
  - LoRaWAN
  - LoRa Basics Modem
  - Semtech
  - RSSI
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_radio_samples
sku: 100038329
type: project
sidebar_position: 3
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/es/wio_lr2021_dev_kit_zephyr_radio_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Ejemplos de radio de Zephyr en el Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## Introducción

Los ejemplos abarcan la radio y recorren la misma pila en orden:

- **Autoprueba de RF** se comunica con el LR2021 a través de la capa de portabilidad de Semtech: SPI, línea de interrupción, temporizadores y rutas TX/RX.
- **Prueba de enlace FLRC** mide un enlace real entre dos placas.
- **Enlace ascendente LoRaWAN** ejecuta LoRa Basics Modem sobre el mismo controlador y se une a un servidor de red.

:::caution
Enrosca la antena sub-GHz en el conector `SUB-1G` antes de ejecutar las pruebas. Transmitir con un puerto abierto puede destruir el amplificador de potencia del LR2021.
:::

## 1. Autoprueba de RF del Wio-LR2021

Esta aplicación es la prueba de portabilidad del módulo `usp_zephyr` de Semtech, adaptada a esta placa. Ejecuta catorce casos e imprime un resultado para cada uno. La mayoría comprueba los componentes de integración que necesita LoRa Basics Modem: la base de tiempo de la HAL, la interrupción de radio, ambos temporizadores, el generador aleatorio y los tiempos de configuración de RX y TX.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf -- -DBOARD_ROOT=../
west flash -d build_rf
```

:::note
La prueba de portabilidad de radio imprime líneas sin formato mediante sus propias macros de informe, por lo que su fragmento no tiene el prefijo de Zephyr. Los fragmentos de FLRC y LoRaWAN que aparecen a continuación también omiten el prefijo para que el texto de los mensajes sea legible.
:::

```bash title="Serial Output"
[PASS] SPI / LR2021 version
[PASS] Radio IRQ (DIO8)
[PASS] RF TX
[PASS] RF RX noise floor
[SKIP] RF link
[PASS] HAL time base
...
================ TEST SUMMARY ================
  14 checks, 0 failed, 1 skipped
```

Se omite `RF link` porque la configuración predeterminada utiliza una sola placa. Para medir un enlace, compila una placa como transmisor y otra como receptor. Crea `rx.conf` junto a `prj.conf`, ya que el ejemplo no lo incluye:

```text
CONFIG_RF_TEST_LINK_ROLE_NONE=n
CONFIG_RF_TEST_LINK_ROLE_RX=y
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash -d build_rf_rx
```

Flashea primero el receptor y déjalo en funcionamiento; después, flashea el transmisor. Ambas placas deben compartir los mismos valores de `rf-test-freq-hz`, `rf-test-sync-word`, `rf-test-payload-len` y `rf-test-link-count` en el mismo archivo de superposición.

Cada caso comienza con la misma configuración de radio, que conviene leer al menos una vez porque el orden no es arbitrario:

```c title="src/main.c"
/* reset_init_radio(), then ... (return checks elided) */
smtc_modem_hal_irq_config_radio_irq( callback, NULL );   /* DIO8 (GPIO45) -> GPIO interrupt */
smtc_modem_hal_start_radio_tcxo( );                      /* 32 MHz TCXO, tick based */
smtc_modem_hal_set_ant_switch( tx );                     /* TX or RX path */

ralf_setup_lora( &modem_radio, params );                 /* RAL front end */
ral_set_standby( &( modem_radio.ral ), RAL_STANDBY_CFG_RC );
ral_set_dio_irq_params( &( modem_radio.ral ), irq_mask );
ral_clear_irq_status( &( modem_radio.ral ), RAL_IRQ_ALL );
```

El caso de transmisión entrega entonces una carga útil a la radio y espera la interrupción en lugar de permanecer inactivo durante un tiempo estimado:

```c title="src/main.c"
if( rf_setup( &rf_link_param, RAL_IRQ_TX_DONE, true, radio_tx_irq_callback ) == false )
{
	return TEST_RESULT_FAIL;
}

ral_set_pkt_payload( &( modem_radio.ral ), payload, sizeof( payload ) );
ral_set_tx( &( modem_radio.ral ) );

bool irq_seen = wait_radio_irq( RF_TEST_TX_TIMEOUT_MS );

if( irq_seen == false )
{
	rf_test_tx_report_diag( "Timeout: TX_DONE irq not received", elapsed_ms );
	return TEST_RESULT_FAIL;
}
```

Los parámetros de prueba se encuentran en el archivo de superposición de la aplicación, por lo que puedes cambiarlos sin modificar el código C:

| Propiedad | Valor predeterminado | Significado |
| --- | --- | --- |
| `rf-test-freq-hz` | 868300000 | Portadora, 868,3 MHz |
| `rf-test-tx-power-dbm` | 14 | Potencia de salida |
| `rf-test-payload-len` | 50 | Bytes por paquete |
| `rf-test-link-count` | 20 | Paquetes en el caso de enlace |
| `rf-test-sync-word` | 0x12 | Palabra de sincronización LoRa; debe coincidir en ambos extremos |

:::note
La prueba de portabilidad espera el firmware `0x01`/`0x18` del LR2021. Una versión diferente se notifica como un fallo del primer caso, no como una placa averiada: actualiza el firmware del transceptor o ajusta las constantes antes de investigar cualquier otro problema.
:::

## 2. Prueba de enlace FLRC

FLRC es el modo de alta velocidad del Wio-LR2021: utiliza CRC y una comparación bit a bit de la carga útil. Dos placas ejecutan la misma aplicación, una como transmisor y otra como receptor, y el receptor informa de la tasa de error de paquetes, la tasa de error de bits, el RSSI y el rendimiento.

Compila ambas imágenes a partir del mismo código fuente; la función se selecciona mediante Kconfig, no mediante una aplicación independiente:

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_flrc_test

# transmitter (default role)
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_tx -- -DBOARD_ROOT=../
west flash build_flrc_tx

# receiver, the role comes from the shipped rx.conf
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash build_flrc_rx
```

Flashea el transmisor en una placa y el receptor en la otra. El transmisor envía una serie de 100 paquetes con un intervalo de 200 ms y luego hace una pausa de dos segundos antes de la siguiente serie:

```bash title="Serial Output"
LR2021 firmware: major=0x01 minor=0x18
FLRC TX configuration:
  frequency : 866500000 Hz
  bitrate   : 2600000 bps, BW 2666000 Hz, CR 3/4, BT 0.5
TX seq=0/99 len=255 start=613 ms end=614 ms
TX series 1 done: sent=100, payload=255 B, span=20087 ms, payload rate=10155 bps
```

El receptor registra cada paquete, muestra los primeros bytes de la carga útil cuando falla la comprobación e imprime una línea de resumen por cada serie:

```bash title="Serial Output"
RX seq=0/99 len=255 rssi=-32 dBm
RX series 1 done: ok=100/100 lost=0 crc_err=0 PER=0.00% bit_err=0/204000 bits BER=0 ppm rssi_avg=-32.0 dBm payload_rate=10155 bps
```

<br />

| Propiedad | Valor predeterminado | Significado |
| --- | --- | --- |
| `flrc-test-freq-hz` | 866500000 | Portadora, 866,5 MHz |
| `flrc-test-tx-power-dbm` | 14 | Potencia de salida |
| `flrc-test-payload-len` | 255 | Bytes por paquete |
| `flrc-test-packet-count` | 100 | Paquetes por serie |
| `flrc-test-sync-word` | `0x90 0x56 0x34 0x12` | Palabra de sincronización de cuatro bytes; debe coincidir en ambos extremos |

<br />

:::caution
El archivo de superposición de la aplicación reduce el reloj SPI del Wio-LR2021 a `8 MHz` (en lugar de 16 MHz) para evitar la corrupción de datos durante las lecturas largas de la FIFO de RX.
:::

Para una **medición de la tasa de error de bits**, compila ambos extremos a partir de los archivos de configuración BER. Allí, **CRC** está DESACTIVADO, por lo que una carga útil corrupta sigue contando como recibida y sus bits se comparan con el patrón esperado:

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_flrc_test

# transmitter
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_tx_ber -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=ber_tx.conf
west flash build_flrc_tx_ber

# receiver, stops after three series
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_rx_ber -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=ber_rx.conf
west flash build_flrc_rx_ber
```

<br />

:::caution
Ambos extremos de un enlace deben usar el mismo modo CRC. Mezclar `ber_*.conf` con la configuración normal produce un enlace que nunca notifica un paquete válido.
:::

## 3. Enlace ascendente LoRaWAN

El ejemplo de enlace ascendente LoRaWAN ejecuta LoRa Basics Modem sobre el mismo controlador. Se une a un servidor de red mediante OTAA, envía **tres enlaces ascendentes** en `port 101` con cinco segundos de separación y luego mantiene un enlace ascendente periódico en el mismo puerto mediante una **alarma de 60 segundos**. Al pulsar **USER**, se envía el contador de enlaces ascendentes en `port 102`.

Introduce tus credenciales en un archivo de superposición local. El archivo `boards/user_keys.overlay` incluido en el repositorio es solo una plantilla que contiene únicamente ceros, y `CMakeLists.txt` da preferencia a `boards/user_keys.overlay.local` cuando ese archivo existe:

```c title="boards/user_keys.overlay.local"
/ {
	zephyr,user {
		user-lorawan-device-eui  = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-join-eui    = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-gen_app-key = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
					    0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-app-key     = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
					    0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-region      = "US_915";
	};
};
```

Introduce los valores del dispositivo registrado en tu servidor de red. Son matrices de bytes en el orden en que los muestra el servidor. `user-lorawan-region` es el nombre de la región sin el prefijo `SMTC_MODEM_REGION_` y debe coincidir con el del servidor.

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_lorawan_uplink
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_lorawan -- -DBOARD_ROOT=../
west flash -d build_lorawan
```

**Unirse al LNS:**

<details>
<summary>Salida serie: dispositivo OTAA</summary>

```bash
[00:00:46.472,000] <inf> lorawan: DevEUI
                                  70 b3 d5 7e d0 07 8a a7                          |p..~....         
[00:00:46.472,000] <inf> lorawan: JoinEUI
                                  00 00 00 00 00 00 00 00                          |........         
[00:00:46.472,000] <inf> lorawan: DevNonce 0x1b, stack_id 0
[00:00:46.473,000] <inf> lorawan: 

[00:00:46.473,000] <inf> lorawan:   *************************************
[00:00:46.473,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:00:46.473,000] <inf> lorawan:   *************************************
[00:00:46.473,000] <inf> lorawan:   Tx  LoRa at 49468 ms: freq:904700000, SF10, BW125, len 23 bytes 22 dBm, fcnt_up 1, toa = 371
[00:00:49.847,000] <inf> lorawan: 

[00:00:49.848,000] <inf> lorawan:   *************************************
[00:00:49.848,000] <inf> lorawan:   *  TX DONE
[00:00:49.848,000] <inf> lorawan:   *************************************
[00:00:49.909,000] <inf> lorawan: 

[00:00:49.909,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:00:49.909,000] <inf> lorawan:   RX1 LoRa at 54842 ms: freq:925700000, SF10, BW500, sync word = 0x34
[00:00:49.909,000] <inf> lorawan:   Timer will expire in 4934 ms
[00:00:54.963,000] <inf> lorawan: 

[00:00:54.963,000] <inf> lorawan:   *************************************
[00:00:54.963,000] <inf> lorawan:   * Receive a Valid downlink Rx1 for stack_id = 0, rssi: -37 dBm, snr: 10 dB
[00:00:54.963,000] <inf> lorawan:   *************************************
[00:00:54.963,000] <inf> lorawan:  update join procedure
[00:00:54.963,000] <inf> lorawan:  DevAddr= 260c2416
[00:00:54.963,000] <inf> lorawan:  MacRx1DataRateOffset= 0
[00:00:54.963,000] <inf> lorawan:  MacRx2DataRate= 8
[00:00:54.963,000] <inf> lorawan:  MacRx1Delay= 5
[00:00:55.023,000] <inf> usp: Event received: JOINED
[00:00:55.023,000] <inf> usp: OTAA join completed in 54 s
[00:00:55.023,000] <inf> usp: [PASS] OTAA join
```

</details>

**Verificación del enlace ascendente:**

Una vez que el dispositivo se haya unido correctamente al LNS, enviará **tres** mensajes de enlace ascendente consecutivos para verificar la conectividad:

<details>
<summary>Salida serie: Verificación del enlace ascendente</summary>

```bash
[00:02:29.828,000] <inf> usp: Event received: TXDONE (SENT)
[00:02:29.829,000] <inf> usp: Uplink 3/3 sent
[00:02:29.829,000] <inf> usp: [PASS] Uplink
[00:02:29.829,000] <inf> usp: ================ TEST SUMMARY ================
[00:02:29.829,000] <inf> usp:   Modem initialization : PASS
[00:02:29.829,000] <inf> usp:   Credentials          : PASS
[00:02:29.829,000] <inf> usp:   OTAA join            : PASS
[00:02:29.829,000] <inf> usp:   Uplink               : PASS
[00:02:29.829,000] <inf> usp: ----------------------------------------------
[00:02:29.829,000] <inf> usp:   4 checks, 0 failed, 0 skipped
[00:02:29.829,000] <inf> usp: ==============================================
[00:02:29.829,000] <inf> usp: LoRaWAN join/uplink test PASSED
[00:03:29.829,000] <inf> usp: Event received: ALARM
[00:03:29.829,000] <inf> lorawan: add send task
[00:03:29.829,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
```

</details>

**Enlace ascendente periódico:**

A continuación, el dispositivo envía datos una vez por minuto mediante un contador que se incrementa a partir de `01` en `FPort 101`. Puedes supervisar los datos en tiempo real en la consola, como se muestra a continuación:

<details>
<summary>Salida serie: Enlace ascendente periódico</summary>

```bash
[00:03:29.829,000] <inf> lorawan: add send task
[00:03:29.829,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
[00:03:29.829,000] <inf> lorawan: 

[00:03:29.829,000] <inf> lorawan:   *************************************
[00:03:29.829,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:03:29.829,000] <inf> lorawan:   *************************************
[00:03:29.830,000] <inf> lorawan:   Tx  LoRa at 210646 ms: freq:904900000, SF7, BW125, len 17 bytes -6 dBm, fcnt_up 12, toa = 52
[00:03:30.706,000] <inf> lorawan: 

[00:03:30.706,000] <inf> lorawan:   *************************************
[00:03:30.706,000] <inf> lorawan:   *  TX DONE
[00:03:30.706,000] <inf> lorawan:   *************************************
[00:03:30.706,000] <inf> lorawan: 

[00:03:30.706,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:03:30.706,000] <inf> lorawan:   RX1 LoRa at 215692 ms: freq:926300000, SF7, BW500, sync word = 0x34
[00:03:30.706,000] <inf> lorawan:   Timer will expire in 4986 ms
[00:03:35.717,000] <inf> lorawan: 

[00:03:35.717,000] <inf> lorawan:   *************************************
[00:03:35.717,000] <inf> lorawan:   * RX1 Timeout for stack_id = 0
[00:03:35.717,000] <inf> lorawan:   *************************************
[00:03:35.717,000] <inf> lorawan: 

[00:03:35.718,000] <inf> lorawan:   Open Rx2 for Hook Id = 4
[00:03:35.718,000] <inf> lorawan:   RX2 LoRa at 216705 ms: freq:923300000, SF12, BW500, sync word = 0x34
[00:03:35.718,000] <inf> lorawan:   Timer will expire in 988 ms
[00:03:36.765,000] <inf> lorawan: 

[00:03:36.765,000] <inf> lorawan:   *************************************
[00:03:36.765,000] <inf> lorawan:   * RX2 Timeout for stack_id = 0
[00:03:36.765,000] <inf> lorawan:   *************************************
[00:03:36.766,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_periodical_uplink.png" style={{width:1000, height:'auto'}}/></div>

<br />

**Enlace ascendente activado por botón:**

<details>
<summary>Salida serie: Enlace ascendente activado por botón</summary>

```bash
[00:34:53.643,000] <inf> usp: Button pushed
[00:34:57.973,000] <inf> lorawan: 

[00:34:57.973,000] <inf> lorawan:   *************************************
[00:34:57.973,000] <inf> lorawan:   *  TX DONE
[00:34:57.973,000] <inf> lorawan:   *************************************
[00:34:57.973,000] <inf> lorawan: 

[00:34:57.973,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:34:57.973,000] <inf> lorawan:   RX1 LoRa at 2102958 ms: freq:923300000, SF7, BW500, sync word = 0x34
[00:34:57.973,000] <inf> lorawan:   Timer will expire in 4985 ms
[00:35:02.983,000] <inf> lorawan: 

[00:35:02.983,000] <inf> lorawan:   *************************************
[00:35:02.983,000] <inf> lorawan:   * RX1 Timeout for stack_id = 0
[00:35:02.983,000] <inf> lorawan:   *************************************
[00:35:02.983,000] <inf> lorawan: 

[00:35:02.983,000] <inf> lorawan:   Open Rx2 for Hook Id = 4
[00:35:02.983,000] <inf> lorawan:   RX2 LoRa at 2103970 ms: freq:923300000, SF12, BW500, sync word = 0x34
[00:35:02.983,000] <inf> lorawan:   Timer will expire in 987 ms
[00:35:04.030,000] <inf> lorawan: 

[00:35:04.030,000] <inf> lorawan:   *************************************
[00:35:04.030,000] <inf> lorawan:   * RX2 Timeout for stack_id = 0
[00:35:04.030,000] <inf> lorawan:   *************************************
[00:35:04.030,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_button_trigger_uplink.png" style={{width:1000, height:'auto'}}/></div>

<br />

**Enlace descendente programado:** 

Programa un paquete de enlace descendente desde TTN en la opción `Messaging`. Especifica el puerto de trama (`FPort 1`) y el contenido de los datos (`AA BB CC DD`), y luego haz clic en **Schedule downlink**. Puedes observar que la carga útil está esperando en la cola; cuando llegue el siguiente enlace ascendente, el servidor de red enviará el paquete de enlace descendente y el dispositivo lo recibirá.

<details>
<summary>Salida: Enlace descendente programado</summary>

```bash
[00:45:29.842,000] <inf> lorawan: add send task
[00:45:29.843,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
[00:45:29.843,000] <inf> lorawan: 

[00:45:29.843,000] <inf> lorawan:   *************************************
[00:45:29.843,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:45:29.843,000] <inf> lorawan:   *************************************
[00:45:29.843,000] <inf> lorawan:   Tx  LoRa at 2734120 ms: freq:904300000, SF7, BW125, len 17 bytes -6 dBm, fcnt_up 55, toa = 52
[00:45:34.180,000] <inf> lorawan: 

[00:45:34.180,000] <inf> lorawan:   *************************************
[00:45:34.180,000] <inf> lorawan:   *  TX DONE
[00:45:34.180,000] <inf> lorawan:   *************************************
[00:45:34.181,000] <inf> lorawan: 

[00:45:34.181,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:45:34.181,000] <inf> lorawan:   RX1 LoRa at 2739166 ms: freq:924500000, SF7, BW500, sync word = 0x34
[00:45:34.181,000] <inf> lorawan:   Timer will expire in 4986 ms
[00:45:39.193,000] <inf> lorawan: 

[00:45:39.193,000] <inf> lorawan:   *************************************
[00:45:39.193,000] <inf> lorawan:   * Receive a Valid downlink Rx1 for stack_id = 0, rssi: -31 dBm, snr: 11 dB
[00:45:39.193,000] <inf> lorawan:   *************************************
[00:45:39.193,000] <inf> usp: Event received: DOWNDATA
[00:45:39.193,000] <inf> usp: Data received on port 1
[00:45:39.193,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_schedule_downlink.png" style={{width:1000, height:'auto'}}/></div>

<br />

La protección de credenciales es deliberada. Con el archivo de superposición de plantilla, todos los bytes son cero, por lo que una compilación que omita el archivo local registra `Placeholder credentials, the OTAA join is skipped` en lugar de consumir intentos de unión contra el servidor.

:::caution
Mantén las claves reales fuera del repositorio. `boards/user_keys.overlay.local` está excluido de Git intencionadamente: si copias el ejemplo a tu propio proyecto, copia también la regla de exclusión.
:::

## Solución de problemas

**P1: La autoprueba de RF falla en "SPI / versión de LR2021"**

El primer caso lee la versión del chip mediante SPI y la compara con `0x01`/`0x18`. Una discrepancia suele indicar que el firmware del transceptor es antiguo, no un fallo de cableado. Un bus que solo devuelve `0x00` o `0xFF` indica un fallo de cableado: comprueba que la antena no esté cortocircuitando la placa y vuelve a colocar el módulo.

**P2: "TX de RF" agota el tiempo de espera sin una interrupción "TX_DONE"**

La radio completó la transacción SPI, pero nunca activó DIO8. Comprueba que una placa de expansión no mantenga la línea de interrupción en nivel bajo y que el TCXO haya arrancado: sin una referencia estable, la radio nunca entra en TX. La ausencia de una antena también puede activar el circuito de protección en algunos módulos.

**P3: El nivel de ruido de fondo RSSI es demasiado alto**

Un valor cercano a `-30 dBm` en lugar de `-110 dBm` significa que el receptor está captando un transmisor cercano, a menudo la segunda placa de la prueba de enlace. Apaga la otra placa o aléjala unos metros antes de evaluar el nivel de ruido de fondo.

**P4: El receptor FLRC nunca informa de ningún paquete**

Tres causas explican casi todos los casos: los roles están intercambiados (dos transmisores), las dos placas tienen valores distintos de `flrc-test-sync-word` o del modo CRC, o se mezclan las imágenes BER y normal en un mismo enlace. Vuelve a compilar ambos extremos con la misma configuración y flashea primero el receptor.

**P5: La unión a LoRaWAN falla con mensajes `JOINFAIL` repetidos**

Comprueba que la región coincida con la del servidor, que `DevEUI`, `JoinEUI` y `Appkey` se hayan copiado sin alterar el orden de los bytes y que la puerta de enlace esté reenviando datos. Un dispositivo fuera de alcance falla de la misma manera, así que revisa el registro de la puerta de enlace antes de modificar el firmware. La unión puede requerir varios intentos y el ejemplo espera hasta `CONFIG_LORAWAN_TEST_JOIN_TIMEOUT_S` (180 s de forma predeterminada) antes de informar de un fallo.

## Recursos

- 🔗 [Espacio de trabajo de Zephyr para Wio-LR2021 Dev Kit](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 📄 [Esquema de la placa principal de Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Esquema del Media HAT de Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [Documentación de los componentes de hardware](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)


## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
