---
description: Configura el Semtech LR2021 en ESPHome en un SenseCAP MeshTracker X1, envía e inspecciona paquetes LoRa y coordina dos o cinco rastreadores.
title: Desarrolla con el LR2021 en MeshTracker X1 usando ESPHome
sidebar_label: LR2021 con ESPHome
keywords:
  - ESPHome
  - LR2021
  - SenseCAP MeshTracker X1
  - LoRa
  - Zephyr PWM
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png
sku: 100087698
slug: /meshtracker_x1_lr2021_esphome_meshtastic
sidebar_position: 1
last_update:
  date: 12/15/2026
  author: Michelle
createdAt: '2026-12-15'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/es/meshtracker_x1_lr2021_esphome_meshtastic/
---

[ESPHome](https://esphome.io/) es una herramienta de código abierto para crear firmware para microcontroladores. En un archivo YAML describes el hardware y las acciones que deseas realizar. ESPHome convierte esa configuración en C++ y la compila en firmware que puedes instalar en el dispositivo.

## Cómo funciona ESPHome en el X1

Imagina que pulsas el botón de un rastreador para encender el LED de otro. ESPHome te permite describir esa interacción mediante dos automatizaciones breves. En el primer rastreador, una pulsación del botón activa una transmisión de radio. En el segundo, un paquete recibido activa una comprobación antes de que se encienda el LED.

Tres componentes del [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/es/meshtracker_x1_intro/) hacen esto posible.

| Hardware | Qué hace | Cómo usarlo en ESPHome |
| --- | --- | --- |
| Nordic nRF52840 | Ejecuta la aplicación localmente bajo Zephyr | Selecciona el destino de compilación en `nrf52` |
| Semtech LR2021 | Envía y recibe paquetes LoRa por radio | Configura `spi` y `lr2021` |
| Botón, LED RGB y zumbador piezoeléctrico | Convierten eventos físicos en entradas y señales de respuesta | Conecta las automatizaciones de `binary_sensor`, `zephyr_pwm` y `rtttl` |

![Diagrama de bloques del MeshTracker X1 que muestra las conexiones del LR2021 y el nRF52840](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png)

ESPHome se utiliza a menudo con Home Assistant. Aquí, el propio X1 ejecuta la automatización. Los dos dispositivos de radio se comunican directamente, por lo que puedes ejecutar ambos ejemplos sin Home Assistant, una red Wi-Fi ni una puerta de enlace LoRaWAN.

## Elige cómo desarrollar

Necesitas dos [dispositivos SenseCAP MeshTracker X1](https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html) cargados, cables de datos USB-C y un ordenador. Los pasos siguientes utilizan Windows 11 y Edge o Chrome de escritorio. Un terminal serie a 115200 baudios te permite inspeccionar los registros USB.

**Prueba primero el firmware.** Elige un proyecto a continuación, extrae el archivo comprimido y flashea la imagen en cada dispositivo. Puedes cambiar los ajustes de ejecución descritos en cada demostración sin instalar un compilador.

**Crea tu propia aplicación.** Comienza con el [proyecto inicial LR2021 de dos bytes](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/First-packet.zip). Edita el YAML, compílalo e inspecciona el registro del receptor. El proyecto inicial aísla el enlace de radio para que puedas depurarlo antes de añadir sonido, emparejamiento o varios participantes.

| Aplicación | Equipo | Pregunta de desarrollo |
| --- | --- | --- |
| [Demostración 1 · Encuentra a Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip) | Dos X1 y un gato de peluche | ¿Cómo reconoce un receptor una nueva llamada dirigida a él? |
| [Demostración 2 · Orquesta LoRa V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip) | Dos o cinco X1 | ¿Cómo acuerdan varios nodos un turno y una hora de inicio? |
| [Demostración 3 · Granja inteligente](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip) | Dos X1 y un XIAO ESP32S3 con Wio-SX1262 y una sonda de suelo | ¿Cómo puede el LR2021 priorizar una llamada mientras recibe datos de sensores? |

### Decide qué incluir en YAML

Usa YAML para las conexiones y reglas sencillas como «al pulsar, enviar estos bytes». Para una regla que dependa de paquetes anteriores, usa una lambda de C++ o un archivo de cabecera para llevar el control del estado. Finder recuerda el último número de secuencia. Orchestra recuerda qué participantes han respondido.

<details>
<summary>Explora el YAML inicial y los archivos de la placa</summary>

ESPHome genera firmware a partir de YAML. Un paquete es una sección de la configuración almacenada en otro archivo. Para este tutorial, realiza los cambios en el proyecto extraído y vuelve a compilarlo. Editar un archivo YAML por sí solo no modifica el firmware instalado.

```yaml
esphome:
  name: x1-ping

packages:
  base: !include packages/base.yaml
  demo: !include packages/demo.yaml
```

- **demo/x1-ping.yaml** carga los dos paquetes.
- **demo/packages/base.yaml** configura el nRF52840, los registros USB, la alimentación y las salidas PWM.
- **demo/packages/demo.yaml** conecta el LR2021 al botón y al LED.
- **demo/components/x1_board** adapta el destino de compilación ItsyBitsy desactivando su dispositivo QSPI no utilizado y estableciendo una pila principal de 8192 bytes. Mantén este directorio junto al YAML.

</details>

### Compila un cambio

En Windows puedes flashear directamente el UF2 incluido. Para modificar el código, abre una consola Linux x86-64 o WSL2, extrae el proyecto en un directorio de Linux e instala Git, curl, tar y uv. Desde el directorio del proyecto, ejecuta el siguiente comando.

```bash
bash build.sh
```

El script verifica el archivo comprimido del código fuente de ESPHome, ejecuta la validación de la configuración y la compilación, y después comprueba el UF2 final. Flashea `rebuilt/zephyr.uf2`. La [revisión fijada](https://github.com/esphome/esphome/tree/7cd1ba8a1758e599e594859a876be5ad245fa1d3) es ESPHome 2027.1.0-dev e incluye cambios tanto para LR2021 como para Zephyr PWM. No se necesita una copia externa de ninguna de las dos solicitudes de incorporación de cambios.

<details>
<summary>¿Qué archivo debo editar?</summary>

| Proyecto | Punto de entrada | Lógica de la aplicación |
| --- | --- | --- |
| Primer paquete | `demo/x1-ping.yaml` | `demo/packages/demo.yaml` |
| Finder | `demo/x1-cat.yaml` | `demo/finder.h` |
| Orchestra | `demo/x1-bells.yaml` | `demo/bells.h` y `demo/score.h` |
| Smart Farm | `sensor/soil.yaml`, `x1/monitor.yaml`, `x1/worker.yaml` | `sensor/moisture.h` y `x1/farm.h` |

Cada punto de entrada también carga los paquetes correspondientes de la placa y la radio. Mantén cada proyecto en su propio directorio.

</details>

Después de la primera compilación, puedes validar una modificación del YAML antes de volver a compilar. En el proyecto inicial, usa el entorno virtual creado por el script.

```bash
source .tools/env/bin/activate
esphome config demo/x1-ping.yaml
```

La validación detecta errores de configuración. Ejecuta `bash build.sh` de nuevo para compilar los cambios de C++ y actualizar el UF2 verificado. Cada proyecto genera un archivo llamado `zephyr.uf2`. Mantén sus directorios separados.

## Conoce las limitaciones actuales

Estas limitaciones se aplican a los proyectos X1 y a la revisión de ESPHome utilizados aquí. Otras plataformas de ESPHome y versiones de firmware pueden ofrecer funciones diferentes.

> **Antes de flashear** — Guarda tu configuración actual. Estas aplicaciones sustituyen a Meshtastic e intercambian paquetes LoRa sin procesar directamente. No se unen a una red de malla Meshtastic. Para volver a Meshtastic, reinstala el firmware oficial del X1 y restaura tu configuración.

| Área | Qué debes tener en cuenta |
| --- | --- |
| Compatibilidad con la placa | El proyecto adapta un destino de compilación nRF52840. Mantén juntos la asignación de pines del X1, el componente local de la placa y los ajustes del gestor de arranque. |
| Actualizaciones y registros | Estas compilaciones usan USB para el flasheo y los registros. No ofrecen actualizaciones OTA por Wi-Fi ni un panel de Home Assistant. |
| Modo de radio | Los ejemplos usan LoRa por debajo de 1 GHz en un único canal fijo a la vez. No cubren FSK, 2,4 GHz ni el enrutamiento multisalto. |
| Entrega y privacidad | Un resultado de envío local no puede demostrar la recepción. Las tramas de ejemplo no están cifradas ni autenticadas. Usa los registros del receptor o las respuestas de la aplicación para comprobar la entrega. |
| Sincronización | El X1 no puede recibir un paquete mientras transmite. Deja tiempo para las respuestas. Los relojes locales presentan deriva, por lo que un inicio compartido no puede garantizar una sincronización del audio precisa a nivel de muestra. |
| Alimentación y ajustes | La recepción continua y los LED consumen batería. Los roles y ajustes de ejecución de las demostraciones se restablecen al perder la alimentación. |

> **Antes de transmitir** — Primer paquete usa una frecuencia central fija de 915,000 MHz. Los demás proyectos también ofrecen 868,000 MHz. Ambos usan un ancho de banda de 250 kHz y una potencia de PA configurada de −9 dBm. Confirma las normas locales y la autorización del laboratorio para la frecuencia, la antena, el ancho de banda, la potencia y el ciclo de trabajo. Deja el dispositivo sin activar y evita pulsar el botón de transmisión si no tienes certeza de contar con la autorización.

## Pon en marcha el enlace LR2021

Usa esta comprobación opcional de laboratorio cuando desarrolles tu propio firmware. Si solo quieres ejecutar una aplicación, sigue el mismo procedimiento de flasheo con el ZIP y la página del navegador indicados en esa demostración.

### Flashea un par compatible

1. Extrae **Primer paquete** y etiqueta los rastreadores como A y B. Conecta solo A. Cierra las demás aplicaciones serie.
2. Abre `Start.html` y haz clic en **Enter DFU**. Elige el puerto USB de registros de A. La página abre brevemente el puerto a 1200 baudios.
3. Cuando aparezca la unidad **X1**, copia `firmware/zephyr.uf2` en ella. Deja que termine la transferencia y espera a que desaparezca la unidad.
4. Repite el proceso con B. Conecta ambos rastreadores y abre el puerto de registros de B a 115200 baudios. Cierra el terminal antes de solicitar DFU de nuevo.

<details>
<summary>¿No aparece la unidad X1? Comprueba el gestor de arranque y la conexión USB</summary>

Estas compilaciones están destinadas al gestor de arranque Adafruit nRF52 UF2 con S140 v7 y una dirección de inicio de la aplicación de `0x27000`. El X1 no tiene botón de reinicio. Comprueba el cable de datos, libera el puerto COM y vuelve a intentarlo en el puerto de registros. Finder expone un segundo puerto de comandos. Si la unidad ya está visible, omite la activación del gestor de arranque. Nunca formatees la unidad ni flashees una imagen intermedia de Zephyr.

</details>

### Conecta la radio mediante SPI

Abre `demo/packages/demo.yaml`. El primer bloque define el bus SPI. El segundo indica al controlador del LR2021 qué pines controlan el chip y cómo modular el paquete. Todos los fragmentos de código siguientes proceden de los proyectos descargables.

```yaml
spi:
  - id: radio_spi
    interface: hardware
    clk_pin: P0.11
    mosi_pin: P1.09
    miso_pin: P1.08

# Fixed 915 MHz. Only press the button in an authorized lab.
lr2021:
  id: radio
  spi_id: radio_spi
  cs_pin: P0.12
  rst_pin: P1.10
  busy_pin: P0.07
  irq_pin: P1.01
  irq_dio: 8
  tcxo_voltage: 1_6V
  tcxo_delay: 100ms
  regulator: LDO
  frequency: 915MHz
  modulation: LORA
  spreading_factor: 7
  bandwidth: 250_0kHz
  preamble_size: 16
  crc_enable: true
  pa_power: -9
  rx_start: true
```

**¿Por qué hay dos ajustes de IRQ?** El LR2021 dirige su interrupción a DIO8. El X1 conecta esa señal a P1.01 en el nRF52840. Configura `irq_dio: 8` en el lado de la radio e `irq_pin: P1.01` en el lado del microcontrolador. Es necesario adaptar un ejemplo de SX126x que use `dio1_pin`.

| Ajuste | Propósito | Qué comprobar |
| --- | --- | --- |
| `spi_id`, CS, reinicio, ocupado | Comunicarse con el chip físico | Deben coincidir con las conexiones del X1 indicadas arriba |
| `tcxo_voltage`, `tcxo_delay` | Iniciar el oscilador de referencia | Usa 1,6 V y 100 ms en esta compilación |
| `frequency`, `bandwidth`, `spreading_factor` | Definir el canal y la temporización de los símbolos LoRa | Deben coincidir en ambos extremos |
| Preámbulo y CRC | Ayudar a detectar la trama y comprobar su integridad | Mantén 16 símbolos y CRC activado |
| `rx_start` | Empezar a escuchar después de la configuración | Mantenlo activado en ambas placas |

<details>
<summary>¿Por qué 100 ms? ¿Cómo cambio ambas radios a otro canal?</summary>

La [vista previa del dispositivo X1](https://deploy-preview-2112--esphome-devices.netlify.app/devices/seeed-sensecap-meshtracker-x1/) muestra 5 ms. La [PR #24062](https://github.com/esphome/esphome/pull/24062) indica 100 ms para el X1. El controlador fijado acepta hasta 100 ms. Si el registro informa de un fallo de arranque del TCXO, comprueba la alimentación, el voltaje, el reinicio, BUSY y SPI antes de cambiar el retardo.

Para el primer paquete, edita `frequency` en el YAML y recompila ambos extremos para un canal autorizado. En Finder, el navegador pasa el ajuste predefinido seleccionado al firmware. En Orchestra, usa el botón mientras seleccionas los roles. El [controlador de radio](https://github.com/esphome/esphome/blob/7cd1ba8a1758e599e594859a876be5ad245fa1d3/esphome/components/lr2021/lr2021.cpp) recalibra la etapa de entrada del receptor cuando la nueva frecuencia está al menos a 20 MHz de la última frecuencia de calibración. Los dos ajustes predefinidos están separados por 47 MHz. Verifica el cambio recibiendo un nuevo paquete.

</details>

### Transmitir con el botón

El botón de usuario activo en alto de P0.06 tiene una resistencia de pull-down y un antirrebote de 20 ms. Una pulsación de entre 50 ms y un segundo ejecuta la acción `lr2021.send_packet`. Los dos valores hexadecimales son la carga útil.

```yaml
binary_sensor:
  - platform: gpio
    id: user_button
    pin:
      number: P0.06
      mode:
        input: true
        pulldown: true
    filters:
      - delayed_on_off: 20ms
    on_click:
      - min_length: 50ms
        max_length: 1s
        then:
          - logger.log: "TX requested: 58 31"
          - lr2021.send_packet:
              id: radio
              data: [0x58, 0x31]
```

### Inspeccionar el receptor

El siguiente bloque se encuentra **dentro de** `lr2021:`. ESPHome proporciona los bytes en `x` y las mediciones de señal en `rssi` y `snr`. Comprueba la longitud antes de acceder al búfer por índice. Este ejemplo registra cada paquete recibido y enciende el LED solo para los dos bytes esperados.

```yaml
  on_packet:
    then:
      - lambda: |-
          ESP_LOGI("link", "RX size=%u RSSI=%.1f SNR=%.1f hex=%s",
                   unsigned(x.size()), rssi, snr, format_hex(x).c_str());
      - if:
          condition:
            lambda: return x.size() == 2 && x[0] == 0x58 && x[1] == 0x31;
          then:
            - output.turn_on: led_g
            - delay: 350ms
            - output.turn_off: led_g
```

**Pruébalo.** Pulsa A durante unos 0,3 segundos y suéltalo. Observa si B emite un destello verde de 350 ms. Intercambia A y B y repite. El emisor muestra una solicitud antes de transmitir. Usa el registro del dispositivo opuesto para confirmar la recepción.

| Campo del receptor | Resultado esperado |
| --- | --- |
| Tamaño | Exactamente 2 bytes |
| Hexadecimal | 58 seguido de 31, independientemente del separador |
| RSSI | Intensidad de la señal recibida en dBm |
| SNR | Relación señal-ruido en dB |

**Prueba una discrepancia.** Cambia solo el segundo byte transmitido por A a `0x32`, recompila y flashea A. B debería registrar los nuevos bytes, pero mantener su LED apagado. Esto permite distinguir un problema del enlace de radio de un filtro que rechaza la carga útil. Restaura A antes de continuar.

<details>
<summary>¿Cuándo usaría packet_interface en su lugar?</summary>

Usa la acción de envío sin procesar y la función de devolución de llamada de recepción cuando controles los bytes y necesites tu propio formato de trama. El LR2021 también admite el [transporte de paquetes](https://esphome.io/components/packet_transport/) de ESPHome mediante su interfaz de paquetes para compartir el estado de las entidades. Ambos extremos necesitan un protocolo compatible. Estos ejemplos implementan sus propias tramas y no usan enrutamiento automático ni confirmación de entrega.

</details>

## Demostración 1 · Encuentra a Xixi

**Objetivo** — Esconde un receptor junto a un gato de peluche y usa un segundo X1 para hacerlo sonar. El desafío técnico consiste en aceptar una llamada una sola vez, aunque llegue un duplicado.

**Hardware** — Dos X1, dos cables de datos USB y un peluche. Mantén el zumbador alejado de los oídos y de los animales vivos.

[Descargar Encuentra a Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip)

### Emparejar el dispositivo de mano y la etiqueta

1. Flashea ambos X1 con el UF2 de Finder. Usa `web/X1.html` para DFU y la configuración. Deja solo B conectado después del flasheo.
2. Selecciona **Connect cat tag** y elige el puerto de comandos de B. Si ves **No reply**, prueba el otro puerto COM. Conecta A y selecciona **Connect handheld**.
3. Elige el ajuste predefinido autorizado y un código de cuatro dígitos. Marca **Authorized lab use** y selecciona **Apply to both**. Confirma que aparezcan **Armed** en A y **Listening** en B con la misma frecuencia.
4. Pulsa A. Dos notas cortas y un destello azul indican la transmisión local. Una luz verde y una melodía más larga en B indican la recepción. Comprueba que coincidan los números de secuencia en **Radio activity**. Espera cinco segundos entre llamadas.

![Consola de Finder antes de conectar los dos rastreadores](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Xixi.png)

### Seguir una llamada desde el botón hasta el zumbador

Una pulsación en el dispositivo de mano ejecuta `find_cat`. Este crea una trama, la transmite y reproduce dos notas cortas si la operación local se realiza correctamente. La etiqueta comprueba los bytes entrantes antes de iniciar la melodía. La consola USB lee cada rastreador de forma independiente.

**¿Qué se transmite por radio?** Para el código de emparejamiento 1225, la primera llamada contiene los siguientes bytes.

| Firma | Versión | Código de emparejamiento en ASCII | Secuencia, byte alto primero |
| --- | --- | --- | --- |
| `43 41 54` | `01` | `31 32 32 35` | `00 01` |

<details>
<summary>Consultar el filtro de recepción y personalizar la melodía</summary>

En `demo/finder.h`, la etiqueta comprueba la sesión, el rol, el tiempo de espera, la longitud y el código de emparejamiento antes de aceptar un número de secuencia más reciente. El código se envía en texto claro y no proporciona autenticación.

```cpp
  bool accept(const uint8_t *p, size_t n, uint32_t now) {
    if (!ready("CAT", now) || n != 10) return false;
    if (p[0]!='C' || p[1]!='A' || p[2]!='T' || p[3]!=1) return false;
    if (pair.compare(0, 4, reinterpret_cast<const char *>(p+4), 4)) return false;
    unsigned number = (unsigned(p[8]) << 8) | p[9];
    if (number <= seq) return false;
    record(number, now);
    return true;
  }
```

El emisor llama a `id(radio).transmit_packet(packet)` para poder comprobar el valor devuelto por el controlador. El receptor no envía ninguna confirmación por radio. El navegador obtiene el contador de B por separado a través de USB.

En `demo/packages/demo.yaml`, la función de devolución de llamada de recepción ejecuta el siguiente script. Edita las notas RTTTL después de los segundos dos puntos y recompila la etiqueta.

```yaml
script:
  - id: christmas_bells
    then:
      - output.turn_on: led_g
      - rtttl.play: "Snow:d=8,o=6,b=160:e,e,4e,e,e,4e,e,g,c,d,2e"
      - wait_until:
          lambda: return !id(melody).is_playing();
      - output.turn_off: led_g
      - logger.log: "CAT melody complete"
```

La [PR #24070](https://github.com/esphome/esphome/pull/24070) añade reproducción RTTTL y control dinámico del tono. Las dos notas de A usan `output.zephyr_pwm.set_frequency`. El RGB comienza a 1 kHz en PWM0 y el piezoeléctrico de P0.25 comienza a 2 kHz en PWM1. Los bloques PWM separados permiten que el zumbador cambie de tono sin cambiar el período del LED.

</details>

Una sesión dura diez minutos. Al desconectar el USB, dejan de mostrarse las lecturas en directo. Los rastreadores cargados pueden continuar hasta que expire el tiempo si permanecen encendidos. Selecciona **Stop** mientras ambos están conectados para finalizar la sesión antes de tiempo. Después de un reinicio, configura ambos de nuevo.

**Comprueba el resultado.** Compara un número de secuencia enviado con la secuencia recibida por la etiqueta. Vuelve a pulsar antes de que transcurran cinco segundos. El tiempo de espera debería impedir otra llamada. Espera al menos cinco segundos y vuelve a intentarlo. La siguiente llamada aceptada debería tener un nuevo número de secuencia.

{/* Foto 1 • Encuentra a Xixi con números de secuencia TX y RX coincidentes y el LED verde de la etiqueta */}

## Demostración 2 · LoRa Orchestra V2

**Objetivo** — Pasar una melodía de un rastreador al siguiente y después hacer que todos los participantes interpreten juntos distintas partes de *Jingle Bells*. Empieza con dos X1. Añade tres más para el bajo, los arpegios y las campanas.

El siguiente desafío es decidir **quién toca después** y **cuándo empiezan todos**. Cada X1 almacena su propia partitura. LoRa transporta mensajes de control, por lo que una nota no necesita un viaje de ida y vuelta por radio.

[Descargar Orchestra V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip)

### Configurar primero un dúo

Flashea **V2 en cada dispositivo** usando `Start.html`. Finder y Orchestra V1 no pueden participar. Empieza con ambos LED en rojo fijo. Mientras seleccionas los roles, mantén pulsado durante seis segundos y suelta para cambiar entre ajustes predefinidos. Dos pulsos blancos indican 868 MHz y uno indica 915 MHz. Al encender, se selecciona 915 MHz de forma predeterminada. Confirma la autorización antes de fijar los roles, ya que un participante puede transmitir una respuesta.

| Participante | Pulsaciones desde el encendido | Color de selección | Dúo | Cinco participantes |
| --- | --- | --- | --- | --- |
| B | 1 | Verde | Armonía | Armonía |
| C | 2 | Azul | — | Bajo |
| D | 3 | Amarillo | — | Arpegio |
| E | 4 | Morado | — | Campanas |
| A | 5 | Blanco | Director | — |
| A | 0 | Rojo | — | Director |

1. **Fija B primero.** Pulsa una vez para seleccionar el verde. Mantén pulsado durante dos segundos y suelta. Un pulso breve cada 2,2 segundos indica que está listo.
2. **Fija A al final.** Para un dúo, pulsa cinco veces para seleccionar el blanco y mantén pulsado durante dos segundos. Para cinco participantes, fija primero de B a E y usa el rojo para A.
3. **Pulsa A una vez.** Escucha las notas ascendentes y cómo la melodía pasa de un participante a otro. A continuación suena el conjunto y termina con una luz verde. Pulsa A durante la actuación para transmitir una orden de parada. Si un participante no la recibe, mantén pulsado su botón durante dos segundos para salir localmente.

**Comprueba el resultado.** El relevo debería avanzar a través de cinco notas ascendentes y cinco frases cortas. En un dúo, A y B alternan turnos. Durante la interpretación conjunta, cada participante sigue su propia parte. Una luz verde en todos marca el final de la actuación, que dura aproximadamente 76 segundos.

{/* Foto 2 • Cinco X1 en orden de rol durante la interpretación conjunta */}

### Seguir los mensajes de radio

| Operación | Emisor | Qué hace el receptor |
| --- | --- | --- |
| 1 · PREP | A | Registra la sesión y el tamaño del grupo |
| 2 · READY | Cada participante | A acumula un bit de respuesta por cada rol |
| 3 · PASS | Solista actual | El siguiente participante acepta un nuevo turno e ignora un duplicado |
| 4 · START | A | Añade el retardo restante a su propio reloj y programa la partitura local |
| 5 · STOP | A | Sale de la actuación activa |

<details>
<summary>Decodificar el paquete de 12 bytes y comprobar que todos estén listos</summary>

Lee `demo/bells.h`. Los tres primeros bytes identifican Orchestra V2. A continuación vienen la operación, el número de participantes y el índice del emisor. Los últimos seis bytes contienen un ID de sesión de 32 bits y un valor de 16 bits, como el número de turno o el retardo restante en milisegundos.

```cpp
 template<class IO> bool send(IO &io,int op,int val){
   uint8_t b[12]={'X','B',2,uint8_t(op),uint8_t(n),uint8_t(role())};
   for(int i=0;i<4;i++)b[6+i]=uint8_t(session>>(24-8*i));
   b[10]=uint8_t(val>>8);b[11]=uint8_t(val);
   return io.tx(b,12);
 }
```

Para un dúo, A espera los bits 0 y 1, lo que da `0x03`. Para cinco participantes espera `0x1F`. Si falta un participante, A parpadea en rojo en lugar de comenzar. Comprueba que el registro USB muestre `mask=03` o `mask=1f`. No uses dos grupos en la misma zona y en una misma frecuencia. No hay autenticación de grupo.

A envía tres paquetes de cuenta regresiva. Cada participante usa el primero válido que recibe. Los paquetes posteriores estiman un tiempo de transmisión de 26 ms. Los relojes de los dispositivos pueden desviarse después del inicio. Los valores de época locales tienen distintos orígenes, por lo que comparar sus valores numéricos no mide la sincronización acústica.

</details>

<details>
<summary>Escuchar V2 y editar el mapa de tempo</summary>

Estas son muestras sintetizadas generadas a partir de la partitura. El zumbador real del X1 suena diferente.

**Dúo**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Duet.mp3"></audio>

**Cinco participantes**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Five.mp3"></audio>

**Final**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Finale.mp3"></audio>

En `demo/score.h`, cada entrada de `tick` es la duración en milisegundos de una corchea para un compás. Un valor de 240 da 125 BPM. Con 160, el tempo alcanza 187,5 BPM. Aproximadamente a los 56 segundos de la muestra completa, los participantes intercambian frases cortas antes de acelerar.

```cpp
constexpr int tick[]={
 240,240,236,236,228,224,218,214,
 210,206,202,198,194,190,186,220,
 208,208,200,200,192,188,184,220,
 288,252,
 188,180,174,168,164,160,208,282
};
```

El conjunto usa `update_frequency()` del controlador PWM de Zephyr con un temporizador local. Cambia el mismo mapa de tempo en cada rastreador y vuelve a compilar el grupo. La secuencia introductoria por turnos usa un pulso fijo independiente.

</details>

**Prueba con un participante ausente.** Con solo dos rastreadores disponibles, selecciona el director rojo de cinco participantes y confirma B en verde. A debería parpadear en rojo después de la comprobación de disponibilidad. Devuelve A al modo de selección manteniendo pulsado el botón durante dos segundos mientras está inactivo y, después, elige blanco para un dúo.

### Solución de problemas de Find Xixi y LoRa Orchestra

| Síntoma | Primera comprobación |
| --- | --- |
| El emisor muestra una solicitud, pero el receptor no registra nada | Comprueba el puerto de registro del receptor, que el firmware coincida y la configuración de frecuencia, ancho de banda, SF, palabra de sincronización y encabezado |
| El receptor registra bytes, pero el LED permanece apagado | Comprueba que la longitud exacta y los bytes de la carga útil coincidan con el filtro de recepción |
| El buscador muestra recuentos diferentes | Comprueba los números de secuencia, el tiempo de espera y la caducidad de la sesión. Vuelve a aplicarlos después de reiniciar cualquiera de las placas |
| Orchestra parpadea en rojo | Comprueba la máscara de disponibilidad, los roles y el canal. Una transmisión por turnos interrumpida puede agotar el tiempo de espera después de unos 21 segundos |
| Los roles asignados anteriormente desaparecen | Orchestra vuelve al modo de selección tras 30 minutos de inactividad desde la confirmación. Apagar y encender también restablece los roles |

## Demostración 3 · Un monitor de suelo con botón de llamada prioritaria

¿Puede el LR2021 del X1 recibir datos de un SX1262? En este proyecto, un XIAO mide la humedad del suelo cada pocos cientos de milisegundos y envía una lectura cada minuto. Un X1 monitor convierte esa lectura en un color. Un segundo X1 permite a un trabajador solicitar atención. El monitor sigue recibiendo lecturas del suelo durante una llamada, por lo que puede mostrar la lectura más reciente en cuanto confirmes la llamada.

[Descargar el proyecto Smart Farm · firmware, código fuente de ESPHome y panel USB](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip)

:::caution
Estas imágenes de firmware usan **915 MHz** para pruebas de laboratorio autorizadas. Antes de usarlas, comprueba que tengas autorización para esta frecuencia, ancho de banda, potencia e intervalo de transmisión. Este es un prototipo LoRa directo con un trabajador. No cuenta con autenticación, entrega garantizada ni almacenamiento persistente de alarmas. Nunca dependas de él para responder a emergencias. El flasheo sustituye la aplicación existente, incluido Meshtastic.
:::

### Montar los tres nodos

![Roles de radio del nodo de suelo, el monitor y el trabajador](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Nodes.png)

| Rol | Hardware | Archivo en `firmware/` |
| --- | --- | --- |
| Sensor de suelo | [XIAO ESP32S3 con Wio-SX1262](https://wiki.seeedstudio.com/es/wio_sx1262_with_xiao_esp32s3_kit/), <br/>[Placa de expansión XIAO](https://wiki.seeedstudio.com/es/Seeeduino-XIAO-Expansion-Board/) <br/>[Sensor de humedad Grove](https://www.seeedstudio.com/Grove-Moisture-Sensor.html) | `XIAO-Farm.factory.bin` |
| Monitor | SenseCAP MeshTracker X1 en el escritorio | `X1-monitor.uf2` |
| Trabajador | SenseCAP MeshTracker X1 que se lleva al campo | `X1-worker.uf2` |

![Instalación del hardware](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/20261216-141052.jpg)

1. Conecta la sonda del sensor de humedad Grove al puerto analógico Grove **A0/D0**. 
2. Mantén pulsado BOOT en el XIAO mientras conectas el USB y luego suéltalo. En la [herramienta web de flasheo de Espressif](https://espressif.github.io/esptool-js/), conecta el XIAO, selecciona la única imagen de fábrica en **0x0**, prográmala y reinicia la placa.
3. Conecta un X1 a la vez. Abre el archivo `Farm.html` extraído en Chrome o Edge de escritorio, haz clic en **X1 • Enter DFU** y selecciona su puerto serie. Copia el UF2 correspondiente en la unidad **X1**. Etiqueta cada unidad después de que se reinicie. Si no aparece la unidad, repite el procedimiento de 1200 baudios de la sección 4.

<details>
<summary>Por qué la pantalla OLED y la radio pueden funcionar juntas</summary>

La pantalla OLED usa I²C en 0x3C a través de D4/D5 (GPIO5/6). El botón de la placa de expansión usa D1 (GPIO2). La radio usa SPI en GPIO7/8/9 y el conector inferior para CS, reinicio, ocupado, DIO1 y habilitación de RX (GPIO41/42/40/39/38). El nodo sensor solo transmite. GPIO3 mantiene la tarjeta SD deseleccionada. Una distribución de pines diferente del Wio-SX1262 requiere revisar el cableado y la configuración.

</details>

### Calibrar con dos muestras de suelo

![Mantén pulsado USER dos segundos para suelo seco, cinco para suelo húmedo y pulsa brevemente para transmitir](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Calibration.png)

Usa el **botón USER de la placa de expansión**. Las acciones se ejecutan al soltarlo. Comienza con la transmisión en pausa.

| Paso | Acción | OLED |
| --- | --- | --- |
| Referencia seca | Inserta la sonda en suelo seco, espera unos 5 segundos hasta que el voltaje se estabilice y mantén pulsado USER durante 2 segundos | DRY SAVED |
| Referencia húmeda | Usa suelo regado y drenado a la misma profundidad. Espera a que la lectura se estabilice y mantén pulsado el botón durante 5 segundos | WET SAVED |
| Inicio | Espera 3 segundos para que se guarde y luego pulsa brevemente USER | TX 60s y un contador de intentos |
| Pausa | Pulsa brevemente de nuevo | PAUSED / TAP |

Si ves **CHECK DRY/WET**, la lectura húmeda debe superar la lectura seca en al menos 0,10 V. Guardar una nueva referencia seca borra la referencia húmeda. El índice escala los dos voltajes a un intervalo de 0–100 %. Es relativo al suelo y a la profundidad de inserción. Apaga la sonda después de la demostración para reducir la corrosión de los electrodos. La calibración se conserva tras un reinicio. La transmisión siempre comienza en pausa.

### Seguir el paquete hasta ESPHome

Compara `sensor/soil.yaml` con `x1/packages/demo.yaml`. Ambas radios usan SF7, un ancho de banda de 250 kHz, CRC y un preámbulo de 16 símbolos. El SX1262 escribe los registros de sincronización ampliados `[0x14, 0x24]`. El LR2021 acepta el byte correspondiente `[0x12]`. El sensor usa −3 dBm y el X1 usa −9 dBm. Estos son ajustes de laboratorio.

La función de devolución de llamada del LR2021 que aparece a continuación pasa cada trama a la máquina de estados de `x1/farm.h`. La función completa también registra RSSI y SNR y activa la melodía de confirmación del trabajador.

```yaml
# Excerpt from the monitor configuration
lr2021:
  irq_pin: P1.01
  irq_dio: 8
  tcxo_delay: 100ms
  sync_value: [0x12]
  on_packet:
    then:
      - lambda: |-
          farm::state.rx(x.data(), x.size(), millis());
```

<details>
<summary>Decodificar una trama de ejemplo a mano</summary>

`46 4D 01 25 01 00 00 00 01 3D` representa la muestra 1 al 61 %. Los primeros cuatro bytes identifican el protocolo, la versión y el grupo. El byte 5 selecciona la operación. Los bytes 6–9 contienen una secuencia o un ID de evento en orden de bytes big-endian. El byte 10 contiene el índice para los paquetes de suelo y cero para las llamadas.

| Operación | Dirección | Significado |
| --- | --- | --- |
| 01 | Sensor → monitor | Nueva lectura |
| 02 | Trabajador → monitor | Solicitar atención |
| 03 | Monitor → trabajador | La radio recibió la solicitud |
| 04 | Monitor → trabajador | Una persona pulsó el botón del monitor |
| 05 | Trabajador → monitor | El dispositivo del trabajador recibió la confirmación |

</details>

### Ejecutar la demostración

![Panel de Farm Monitor con datos de humedad simulados](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Dashboard.png)

Abre `Farm.html`, haz clic en **Connect monitor** y selecciona el X1 monitor. Espera al siguiente paquete. La página muestra las últimas 60 muestras y puede guardar registros USB. Los tres dispositivos también funcionan sin la página.

1. **Riega el suelo.** Observa cómo cambia primero la pantalla OLED. En la siguiente transmisión, el monitor muestra naranja entre 20–29 %, amarillo entre 30–49 %, verde entre 50–79 % y azul entre 80–100 %. Los pulsos morados indican que aún no hay lectura o que no ha habido actualizaciones durante 180 segundos.
2. **Mueve la sonda a suelo seco.** Por debajo del 20 %, el monitor parpadea en naranja, reproduce una melodía descendente y vibra dos veces. El estado seco se desactiva al 25 % para evitar alertas repetidas cerca del umbral.
3. **Llama desde el campo.** Mantén pulsado el botón del dispositivo del trabajador durante 2 segundos y suéltalo. Los pulsos naranjas indican reintentos. Los pulsos azules indican que el monitor recibió la llamada. El monitor parpadea en rojo, vibra repetidamente y alterna tonos de 1 kHz y 2 kHz mediante `output.zephyr_pwm.set_frequency`.
4. **Cambia la muestra de suelo durante la llamada.** Espera un paquete nuevo y luego pulsa brevemente el botón del monitor. El monitor vuelve al estado más reciente del suelo. Cuando llega la confirmación, el X1 del trabajador se ilumina brevemente en verde, vibra y reproduce tres notas ascendentes.

![Secuencia esperada del LED del trabajador para una llamada y su confirmación](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-SOS.png)

:::tip
Para grabar en un laboratorio que permita el intervalo más rápido, pausa el sensor y mantén pulsado USER durante 8 segundos para enviar cada 5 segundos. Pulsa para detener el envío y vuelve a pulsar para reanudar los informes normales. El contador OLED registra los intentos. Verifica la recepción en el monitor.
:::

<details>
<summary>¿Qué ocurre si el monitor no reacciona a una llamada?</summary>

Prueba los dos X1 independientemente del nodo de suelo. Mantén pulsado el botón del trabajador durante 2–3 segundos y suéltalo. Si el LED permanece inactivo, comprueba las etiquetas del firmware. Si parpadea en naranja, conecta el monitor a `Farm.html` y busca una trama RX que comience por `464D012502`. Guarda el registro después de 15 segundos. El azul indica una recepción por radio. Espera a que aparezca el verde para verificar que el trabajador recibió la confirmación manual.

</details>

## Soporte técnico y debate sobre productos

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

