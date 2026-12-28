---
title: Primeros pasos con Seeed Studio XIAO ESP32-C5
description: "Placa Espressif ESP32-C5 RISC-V de 32 bits (240 MHz, 8 MB de PSRAM, 8 MB de memoria flash) con Wi-Fi 6 de doble banda de 2,4/5 GHz y BLE 5, y detección del voltaje de la batería en GPIO6 (habilitada mediante GPIO26)."
keywords:
  - xiao
  - esp32c5
image: https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_1.webp
slug: /xiao_esp32c5_getting_started
last_update:
  date: 12/01/2026
  author: Zeller
  sidebar_position: 0
createdAt: '2025-12-15'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/es/xiao_esp32c5_getting_started/
---
## Introducción

<div class="table-center">
 <table>
  <tr>
   <th>Seeed Studio XIAO ESP32-C5</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html
        " target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

### Especificaciones

<table>
    <thead>
        <tr>
            <th>Elemento</th>
            <th>Seeed Studio XIAO ESP32-C5</th>
            <th>Seeed Studio XIAO ESP32-S3</th>
            <th>Seeed Studio XIAO ESP32-C3</th>
            <th>Seeed Studio XIAO ESP32-C6</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th>Procesador</th>
            <td>ESP32-C5 RISC-V de 32 bits a 240 MHz</td>
            <td>ESP32R8N8 Xtensa LX7 de 32 bits y doble núcleo a 240 MHz</td>
            <td>ESP32-C3 RISC-V de 32 bits a 160 MHz</td>
            <td>ESP32-C6 RISC-V de 32 bits a 160 MHz</td>
        </tr>
        <tr>
            <th>Conectividad inalámbrica</th>
            <td>**Wi-Fi 6 de doble banda de 2,4 GHz y 5 GHz** y Bluetooth 5 (LE)</td>
            <td>Wi-Fi de 2,4 GHz y Bluetooth 5 (LE)</td>
            <td>Wi-Fi de 2,4 GHz y Bluetooth 5 (LE)</td>
            <td> Wi-Fi 6 de 2,4 GHz, Bluetooth 5 (LE)</td>
        </tr>
        <tr>
            <th>Memoria</th>
            <td>8 MB de PSRAM y 8 MB de memoria flash</td>
            <td>8 MB de PSRAM y 8 MB de memoria flash</td>
            <td>400 KB de SRAM, 4 MB de memoria flash</td>
            <td>512 KB de SRAM, 4 MB de memoria flash</td>
        </tr>
        <tr>
            <th>Interfaces</th>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
        </tr>
        <tr>
            <th>Pines PWM/analógicos</th>
            <td>11 / 5</td>
            <td>11 / 9</td>
            <td>11 / 4</td>
            <td>11 / 7</td>
        </tr>
        <tr>
            <th>Botones integrados</th>
            <td>Botón de reinicio / arranque</td>
            <td>Botón de reinicio / arranque</td>
            <td>Botón de reinicio / arranque</td>
            <td>Botón de reinicio / botón de arranque</td>
        </tr>
        <tr>
            <th>LED integrados</th>
            <td>LED de carga / usuario</td>
            <td>LED de carga / usuario</td>
            <td>LED de carga</td>
            <td>LED de carga / usuario</td>
        </tr>
        <tr>
            <th>Chip de carga de batería</th>
            <td>SGM40567</td>
            <td>SGM40567</td>
            <td>ETA4054S2F</td>
            <td>SGM40567</td>
        </tr>
    </tbody>
</table>

### Características

- **CPU potente:** ESP32-C5, procesador RISC-V de 32 bits y un solo núcleo que funciona hasta a 240 MHz
- **Subsistema Wi-Fi completo:** Subsistema Wi-Fi 6 de doble banda (2,4 GHz y 5 GHz) compatible con IEEE 802.11 a/b/g/n/ac/ax, que admite los modos estación, SoftAP, funcionamiento simultáneo SoftAP+estación y modo promiscuo (monitor).
- **Subsistema Bluetooth LE:** Admite funciones de Bluetooth 5 y Bluetooth mesh
- **Mejor rendimiento de RF:** Incluye una antena de RF externa.
- **Chip de carga de batería:** Admite la gestión de carga y descarga de baterías de litio.
- **Abundantes recursos integrados:** 384 KB de SRAM y 320 KB de ROM integrados en el chip
- **Tamaño ultrapequeño:** Tan pequeño como un pulgar (21x17,8 mm), con el formato clásico de la serie XIAO para dispositivos portátiles y proyectos pequeños
- **Funciones de seguridad fiables**: Aceleradores criptográficos por hardware compatibles con AES-128/256, funciones hash de la familia SHA, HMAC, un periférico dedicado de firma digital y arranque seguro (V2).
- **Amplia variedad de interfaces**: 1×I2C, 1×SPI, 2×UART, hasta 11×GPIO (compatibles con PWM), 5×canales ADC y una interfaz JTAG con contactos de conexión (en la parte posterior).
- Componentes en una sola cara y diseño de montaje superficial

## Descripción general del hardware

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=c5" target="_blank" rel="noopener noreferrer">Explora el diagrama interactivo de pines</a>
</div>

### Parte frontal

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/XIAO_ESP32-C5_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### Parte posterior

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/XIAO_ESP32-C5_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

## Mapa de pines

| Pin XIAO                | Función   | Pin del chip  | Funciones alternativas       | Descripción                  |
| :--------------------: | :-------: | :-------: | :----------------------: | :-------------------------- |
| 5V                     | VBUS       |           |                          | Entrada/salida de alimentación           |
| GND                    |            |           |                          |                              |
| 3V3                    | 3V3_OUT    |           |                          | Salida de alimentación                 |
| D0                     | Analógico     | GPIO1     | LP_UART_DSRN, LP_GPIO1   | GPIO, ADC                    |
| D1                     |            | GPIO0     | LP_UART_DTRN, LP_GPIO0   | GPIO                         |
| D2                     |            | GPIO25    |                          | GPIO                         |
| D3                     |            | GPIO7     | SDIO_DATA1               | GPIO                         |
| D4                     | SDA        | GPIO23    |                          | GPIO, datos I2C               |
| D5                     | SCL        | GPIO24    |                          | GPIO, reloj I2C              |
| D6                     | TX         | GPIO11    |                          | GPIO, transmisión UART          |
| D7                     | RX         | GPIO12    |                          | GPIO, recepción UART           |
| D8                     | SCK        | GPIO8     |                          | GPIO, reloj SPI              |
| D9                     | MISO       | GPIO9     |                          | GPIO, datos SPI               |
| D10                    | MOSI       | GPIO10    |                          | GPIO, datos SPI               |
| MTDO                   |            | GPIO5     | LP_UART_TXD, LP_GPIO5    | JTAG                         |
| MTDI                   |            | GPIO3     | LP_I2C_SCL, LP_GPIO3     | JTAG, ADC                    |
| MTCK                   |            | GPIO4     | LP_UART_RXD, LP_GPIO4    | JTAG, ADC                    |
| MTMS                   |            | GPIO2     | LP_I2C_SDA, LP_GPIO2     | JTAG, ADC                    |
| ADC_BAT                |            | GPIO6    |                          | Lee el valor de tensión de BAT   |
| ADC_CRL                |            | GPIO26    |                          | Controla (activa/desactiva) el circuito de medición para ahorrar energía.   |
| Reinicio                  |            | CHIP_EN   |                          | EN                           |
| Arranque                   |            | GPIO28    |                          | Entrar en modo de arranque              |
| U.FL-R-SMT1            |            | LNA_IN    |                          | Antena UFL                  |
| CHARGE_LED             |            | VCC_3V3   |                          | LED de carga rojo                  |
| USER_LED               |            | GPIO27    |                          | LED de usuario amarillo            |
## Primeros pasos

Para que puedas empezar a usar XIAO ESP32-C5 más rápidamente, consulta la preparación del hardware y el software a continuación.

### Hardware

Necesitas preparar lo siguiente:

- 1 x [Seeed Studio XIAO ESP32-C5](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html)
- 1 x ordenador
- 1 x cable USB tipo C

<div class="table-center">
 <table>
  <tr>
   <th>Seeed Studio XIAO ESP32-C5</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/3-100010048-Seeed-Studio-XIAO-ESP32C5.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html
        " target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

:::tip
Algunos cables USB solo pueden suministrar energía y no pueden transferir datos. Si no tienes un cable USB o no sabes si el tuyo puede transmitir datos, puedes consultar el [cable USB tipo C de Seeed compatible con USB 3.1](https://www.seeedstudio.com/USB-3-1-Type-C-to-A-Cable-1-Meter-3-1A-p-4085.html).
:::

### Software

La herramienta de programación recomendada para XIAO ESP32-C5 es Arduino IDE, por lo que debes completar la instalación de Arduino como parte de la preparación del software.

:::tip
Si es la primera vez que usas Arduino, te recomendamos encarecidamente consultar [Primeros pasos con Arduino](https://wiki.seeedstudio.com/es/Getting_Started_with_Arduino/).
:::

- **Paso 1.** Descarga e instala la versión estable de Arduino IDE correspondiente a tu sistema operativo.

  <div class="download_arduino_container" style={{textAlign: 'center'}}>
      <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Descargar Arduino IDE</font></span></strong></a>
  </div>
  <br></br>

- **Paso 2.** Inicia la aplicación Arduino.
- **Paso 3.**  Abre BOARDS MANAGER -> Busca **esp32** -> Instala la versión 3.3.5 o una versión posterior

 <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/board_2.png" style={{width:800, height:'auto'}}/></div>

### Cargar un programa

Tomemos como ejemplo el siguiente programa de iluminación

**Paso 1.** Selecciona **XIAO_ESP32C5** y el puerto. Si no sabes cuál es el puerto, puedes conectar y desconectar el XIAO_ESP3-2C5 para comprobarlo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/select_board.png" style={{width:800, height:'auto'}}/></div>

**Paso 2.** Pega el código en tu sketch

**LED_BUILTIN** corresponde al **LED L** de la placa de desarrollo.

```cpp
void setup() {
  // put your setup code here, to run once:
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // put your main code here, to run repeatedly:
  digitalWrite(LED_BUILTIN, LOW);
  Serial.print("LED ON \n");
  delay(1000);
  digitalWrite(LED_BUILTIN, HIGH);
  Serial.print("LED OFF \n");
  delay(1000);
}
```

**Paso 3.** Haz clic y carga el programa

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/upload_1.png" style={{width:800, height:'auto'}}/></div><br/>

Demostración del resultado:

Después de cargar el programa, verás que el indicador L parpadea a intervalos de 1 segundo y, al mismo tiempo, el monitor serie mostrará LED ENCENDIDO y LED APAGADO.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/upload_2.gif" style={{width:300, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/uoload_2.png" style={{width:800, height:'auto'}}/></div>

## Modo de suspensión profunda

El XIAO ESP32-C5 cuenta con funciones de suspensión profunda y activación. Este ejemplo utiliza una señal de nivel alto en el pin **D0** para activar el dispositivo desde la suspensión profunda.<br/>
Es importante tener en cuenta que esta opción es configurable, ya que el hardware admite señales de activación tanto de nivel alto como de nivel bajo para adaptarse a diferentes diseños de circuitos.

```cpp
#define WAKEUP_PIN D0 // LP_GPIO1

RTC_DATA_ATTR int bootCount = 0;

void print_wakeup_reason(){
  esp_sleep_wakeup_cause_t wakeup_reason = esp_sleep_get_wakeup_cause();

  switch(wakeup_reason)
  {
    case ESP_SLEEP_WAKEUP_EXT0 : Serial.println("Wakeup caused by external signal using RTC_IO"); break;
    case ESP_SLEEP_WAKEUP_EXT1 : Serial.println("Wakeup caused by external signal using RTC_CNTL"); break;
    case ESP_SLEEP_WAKEUP_TIMER : Serial.println("Wakeup caused by timer"); break;
    case ESP_SLEEP_WAKEUP_TOUCHPAD : Serial.println("Wakeup caused by touchpad"); break;
    case ESP_SLEEP_WAKEUP_ULP : Serial.println("Wakeup caused by ULP program"); break;
    case ESP_SLEEP_WAKEUP_GPIO : Serial.println("Wakeup caused by GPIO"); break;
    default : Serial.printf("Wakeup was not caused by deep sleep: %d\n",wakeup_reason); break;
  }
}

void setup(){
  Serial.begin(115200);
  delay(1000);

  ++bootCount;
  Serial.println("Boot number: " + String(bootCount));
  print_wakeup_reason();

  pinMode(WAKEUP_PIN, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);

  uint64_t mask = 1ULL << WAKEUP_PIN;
  esp_deep_sleep_enable_gpio_wakeup(mask, ESP_GPIO_WAKEUP_GPIO_HIGH);

  digitalWrite(LED_BUILTIN, LOW);
  delay(100);
  digitalWrite(LED_BUILTIN, HIGH);

  delay(2000);  //Delay time depends on the serial port / Give the PC time to stabilize
  Serial.println("Going to sleep now");
  esp_deep_sleep_start();
}

void loop(){}
```

Si abres el monitor serie con suficiente rapidez antes de que el XIAO entre en suspensión profunda, podrás ver el mensaje de salida que se muestra a continuación. Esto significa que el XIAO está ahora **en suspensión**. También puedes comprobarlo y activarlo pulsando el botón. Puedes observar el estado de encendido o apagado del **LED L** para comprobar si el dispositivo se ha activado. Una vez activado, parpadeará.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/deepsleepmode_1.png" style={{width:800, height:'auto'}}/></div>

:::tip
Después de entrar en el modo de suspensión profunda, el puerto del XIAO desaparecerá y tendrás que activarlo para volver a ver su número de puerto.
:::

:::caution
El XIAO ESP32-C5 admite la activación mediante GPIO y temporizador. Para evitar la pérdida de las capacidades de depuración de hardware y una mayor dificultad al flashear el firmware durante el desarrollo de bajo consumo, se recomienda encarecidamente reservar los pines JTAG (MTMS, MTDI, MTCK, MTDO) para su uso específico y no emplearlos como fuentes de activación del modo de suspensión profunda.
:::

## Uso de la batería

El XIAO ESP32-C5 puede utilizar una batería de litio de 3,7 V como fuente de alimentación. Puedes consultar el siguiente diagrama para conocer el método de conexión.

<div align="center"><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/battery_wiring.png" alt="pir" width="800" height="auto"/></div>

:::caution
Al soldar, ten cuidado de no cortocircuitar los terminales positivo y negativo y quemar la batería y el equipo.
:::

**Instrucciones para el uso de baterías:**

1. Utiliza baterías homologadas que cumplan las especificaciones.
2. El XIAO puede conectarse al ordenador mediante un cable de datos mientras utiliza la batería. Puedes estar tranquilo, ya que el XIAO incorpora un chip de protección de circuitos que garantiza la seguridad.
3. Cuando el XIAO ESP32-C5 recibe alimentación de una batería, el **LED C** se encenderá. Puedes utilizarlo para determinar si se ha realizado la gestión de carga.

:::note

**Limitación de alimentación por batería de la placa de expansión**

Cuando el XIAO ESP32-C5 está conectado a la [placa de expansión XIAO](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html), alimentar únicamente el conector JST de la placa de expansión con una batería LiPo de 3,7 V **no puede suministrar alimentación estable al C5**.

Esto ocurre porque la salida regulada de 3,3 V de la placa de expansión se conecta al pin `3V3_OUT` del C5, que es un pin de salida de alimentación con protección contra corriente inversa.
:::

### Comprobar el voltaje de la batería

El XIAO ESP32-C5 está equipado con el chip de carga de batería SGM40567 y el chip de adquisición de voltaje de batería TPS22916CYFPR. Puedes habilitar **BAT_VOLT_PIN_EN** para activar la función de adquisición del voltaje de la batería y leerlo a través de **BAT_VOLT_PIN**.

:::tip
En el XIAO ESP32C5, el pin correspondiente a BAT_VOLT_PIN es GPIO6 y el pin correspondiente a BAT_VOLT_PIN_EN es GPIO26.
:::

```cpp
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  pinMode(BAT_VOLT_PIN, INPUT);         // Configure A0 as ADC input
  pinMode(BAT_VOLT_PIN_EN , OUTPUT);
  digitalWrite(BAT_VOLT_PIN_EN , HIGH);
}

void loop() {
  uint32_t Vbatt = 0;
  for(int i = 0; i < 16; i++) {
    Vbatt += analogReadMilliVolts(BAT_VOLT_PIN ); // Read and accumulate ADC voltage
  }
  float Vbattf = 2 * Vbatt / 16 / 1000.0;     // Adjust for 1:2 divider and convert to volts
  Serial.println(Vbattf, 3);                  // Output voltage to 3 decimal places
  delay(1000);                                // Wait for 1 second
}
```

- **`analogReadMilliVolts(BAT_Voltage_Read)`**

  - Esta función se utiliza para leer el voltaje analógico actual del pin `BAT_VOLT_PIN` y devolver un valor de voltaje calibrado en milivoltios (mV).
  - A diferencia de la función convencional `analogRead()`, que solo proporciona un valor ADC sin procesar, `analogReadMilliVolts()` aplica automáticamente los parámetros de calibración de fábrica integrados en el chip. Esto proporciona una mayor precisión y una mejor linealidad en la medición del voltaje, y elimina la necesidad de convertir manualmente el valor ADC a voltaje.
  - Durante el proceso de muestreo del voltaje, se realiza un **muestreo repetido 16 veces** mediante un bucle `for` y se acumulan los resultados. El propósito del muestreo múltiple es reducir el ruido transitorio y los errores discretos, mejorando así la estabilidad de la medición. Por último, el valor acumulado se divide por el número de muestras (16) para obtener un valor de voltaje promedio más uniforme y fiable.

<div align="center"><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/battery_print_1.png" alt="pir" width="800" height="auto"/></div>

:::tip
Según la hoja de datos, el rango de medición efectivo del ESP32-C5 abarca de 0 a 3300 mV. Por lo tanto, el circuito integrado de adquisición del voltaje de la batería del XIAO ESP32-C5 está diseñado con dos resistencias de 100K para dividir el voltaje, lo que permite leer los valores con precisión.
:::

## Recursos

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos del Espressif ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/esp32-c5_datasheet_en.pdf )
- **📄[Esquema]** [Esquema del XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.pdf )
- **🗃️[Archivos de diseño de PCB]** [Proyecto KiCad del XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.zip )
- **🗃️[Bibliotecas de diseño de PCB]** 
  - [Huellas de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [Símbolos esquemáticos de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pines]** [Hoja de distribución de pines del XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/XIAO_ESP32C5_Pinout.xlsx )

**Diseño mecánico**
- **📄[Modelo 3D]** [Modelo 3D del XIAO ESP32-C5](https://grabcad.com/library/seeed-studio-xiao-esp32-c5-1 )

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
