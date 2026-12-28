---
description: "Primeros pasos con el XIAO Robot Kit: configuración paso a paso, ejemplos de botón, IMU, servo y motor con codificador."
title: Primeros pasos con XIAO Robot Kit
keywords:
  - xiao robot kit
  - esp32s3
  - arduino
  - servo
  - encoder motor
  - imu
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_getting_started
sku: 100058302
sidebar_position: 1
type: gettingstarted
last_update:
  date: 11/17/2026
  author: Atul
createdAt: '2026-11-11'
updatedAt: '2026-11-17'
url: https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/
---

# Primeros pasos con XIAO Robot Kit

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

## Introducción

El XIAO Robot Kit es un kit de desarrollo de robótica modular construido alrededor del **Seeed Studio XIAO ESP32-S3 Plus**. La placa portadora ya incluye la electrónica de un pequeño robot móvil: un controlador ESP32-S3 con Wi-Fi y Bluetooth LE, dos motores con engranajes N20 con codificadores en cuadratura, cuatro canales para servos, una IMU de 6 ejes y gestión de batería. El kit añade dos servos de engranajes metálicos Feetech FT1190M y conectores Grove para lo que quieras conectar después. El cuerpo lo diseñas e imprimes tú: el hardware de movimiento ya está en la placa.

### Especificaciones

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>Componente</th><th>Especificación</th><th>Detalles</th></tr>
  </thead>
  <tbody>
    <tr><td rowspan="22"><strong>XIAO Robot Board</strong></td><td>Controlador principal</td><td>Seeed Studio XIAO ESP32-S3 Plus</td></tr>
    <tr><td>Procesador</td><td>ESP32-S3R8, procesador Xtensa LX7 de doble núcleo de 32 bits, hasta 240 MHz</td></tr>
    <tr><td>PSRAM</td><td>8 MB</td></tr>
    <tr><td>Flash</td><td>16 MB</td></tr>
    <tr><td>Conectividad inalámbrica</td><td>Wi-Fi de 2.4 GHz (802.11 b/g/n), Bluetooth LE 5.0</td></tr>
    <tr><td>Controladores de motor</td><td>2 × controladores H-Bridge GC9112</td></tr>
    <tr><td>Canales de motor DC</td><td>2 × canales independientes de motor DC de 5V</td></tr>
    <tr><td>Interfaces de motor</td><td>2 × puertos estándar de motor DC de 2 pines<br />2 × puertos de motor con codificador de 6 pines</td></tr>
    <tr><td>Realimentación de codificador</td><td>2 × interfaces de codificador en cuadratura (A/B, lógica de 3.3V)</td></tr>
    <tr><td>Interfaces PWM para servos</td><td>4 × puertos para servos PWM (alimentación de 5V, señal de 3.3V)</td></tr>
    <tr><td>IMU integrada</td><td>LSM6DS3TR-C IMU de 6 ejes (acelerómetro de 3 ejes + giroscopio de 3 ejes)</td></tr>
    <tr><td>Expansión Grove</td><td>2 × I²C<br />1 × UART<br />1 × RGB</td></tr>
    <tr><td>Interfaces USB</td><td>2 × USB-C (placa principal y XIAO)</td></tr>
    <tr><td>Entrada de alimentación</td><td>USB-C de 5V / batería LiPo de 7.4V (2S)</td></tr>
    <tr><td>Conector de batería</td><td>JST-PH 2.0, 2 pines</td></tr>
    <tr><td>Carga de batería</td><td>Carga de batería integrada a través del USB-C principal</td></tr>
    <tr><td>Gestión de energía</td><td>Conversión DC-DC integrada y gestión de fuente de alimentación</td></tr>
    <tr><td>Interruptor de encendido</td><td>1 × interruptor deslizante ON/OFF</td></tr>
    <tr><td>Botones integrados</td><td>1 × botón de usuario<br />1 × botón de reinicio</td></tr>
    <tr><td>Indicadores de estado</td><td>1 × LED de encendido<br />1 × LED de carga</td></tr>
    <tr><td>Entorno de desarrollo</td><td>Arduino / ESP-IDF</td></tr>
    <tr><td>Dimensiones</td><td>65 × 72 × 10 mm</td></tr>
    <tr><td rowspan="11"><strong>Motores N20 con codificador</strong></td><td>Tipo de motor</td><td>Motor DC con engranajes y codificador en cuadratura</td></tr>
    <tr><td>Tensión de funcionamiento</td><td>2.5–5.5 V DC</td></tr>
    <tr><td>Relación de engranajes</td><td>101:1</td></tr>
    <tr><td>Velocidad en vacío</td><td>170 RPM ±10%</td></tr>
    <tr><td>Corriente en vacío</td><td>≤90 mA</td></tr>
    <tr><td>Par de bloqueo</td><td>0.4 kgf·cm</td></tr>
    <tr><td>Corriente de bloqueo</td><td>≤1.3 A</td></tr>
    <tr><td>Tensión de arranque</td><td>≤2.0 V</td></tr>
    <tr><td>Eje de salida</td><td>Eje en D de Ø3 mm, longitud de 8 mm</td></tr>
    <tr><td>Conexión</td><td>Arnés de motor y codificador de 6 pines</td></tr>
    <tr><td>Peso</td><td>Aprox. 14.8 g</td></tr>
    <tr><td rowspan="16"><strong>Servos Feetech FT1190M</strong></td><td>Modelo</td><td>FT1190M personalizado (FT-1190-C016)</td></tr>
    <tr><td>Motor y engranajes</td><td>Motor sin núcleo, engranajes metálicos</td></tr>
    <tr><td>Tensión de entrada</td><td>3.3–7.4 V DC</td></tr>
    <tr><td>Método de control</td><td>PWM</td></tr>
    <tr><td>Rango de ancho de pulso</td><td>500–2500 μs</td></tr>
    <tr><td>Posición neutra</td><td>1500 μs</td></tr>
    <tr><td>Par de bloqueo</td><td>2.8 kgf·cm @ 4.8V; 3.5 kgf·cm @ 6V</td></tr>
    <tr><td>Par nominal</td><td>0.9 kgf·cm @ 4.8V; 1.15 kgf·cm @ 6V</td></tr>
    <tr><td>Velocidad en vacío</td><td>0.125 s/60° @ 4.8V; 0.10 s/60° @ 6V</td></tr>
    <tr><td>Corriente en vacío</td><td>≤150 mA @ 4.8V; ≤170 mA @ 6V</td></tr>
    <tr><td>Corriente nominal</td><td>250 mA @ 4.8V; 300 mA @ 6V</td></tr>
    <tr><td>Corriente de bloqueo</td><td>900 mA @ 4.8V; 1100 mA @ 6V</td></tr>
    <tr><td>Conector</td><td>PHR-4P (Señal / NC / VCC / GND)</td></tr>
    <tr><td>Longitud del cable</td><td>150 ± 5 mm</td></tr>
    <tr><td>Dimensiones</td><td>23.2 × 12.1 × 25.25 mm</td></tr>
    <tr><td>Peso</td><td>13 ± 2 g</td></tr>
    <tr><td rowspan="2"><strong>Ruedas</strong></td><td>Ruedas motrices</td><td>Ø34 × 6.5 mm, montaje para eje en D de 3 mm</td></tr>
    <tr><td>Ruedas locas de bola</td><td>25 × 25 × 13 mm (L × A × H), con bola de acero</td></tr>
  </tbody>
</table>

> **Nota:** Los puertos de servo en la XIAO Robot Board proporcionan alimentación de 5V. El rendimiento de motores y servos varía según la tensión de alimentación y la carga mecánica.

### Características

- **Controlador de robot todo en uno**

- **Muévete con realimentación. Actúa con libertad.**

- **Percibe más. Construye más.**

- **Alimenta tu robot, a tu manera.**

- **Conectado por diseño**

- **Del código al movimiento**

<div style={{display:'flex', justifyContent:'space-between', alignItems:'center', width:'90%', marginLeft:'5%'}}>
  <div style={{flex:1}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/all_in_one_robot_controller.png" style={{width:'100%', height:'auto'}}/></div>
  <div style={{flex:1}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/one_kit_endless_creations.png" style={{width:'100%', height:'auto'}}/></div>
</div>

## Descripción general del hardware

### XIAO Robot Board

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/XIAO_Robot_Board_Overview_all_annotated_261126.png" style={{width:700, height:'auto'}}/></div>

Los conectores de motor y servo, la IMU, los dos puertos USB-C, el interruptor de encendido y el conector de batería están todos en esta placa. Las secciones posteriores usan los mismos nombres.

:::tip
Los motores y servos consumen una gran corriente. El puerto USB de un ordenador por sí solo puede ser demasiado débil, así que alimenta el kit desde el **conector de batería** para los Ejemplos 3 y 4.
:::

### Asignación de pines de periféricos integrados

El módulo **XIAO ESP32-S3 Plus** forma el núcleo del kit. La tabla siguiente asigna cada función de hardware integrada a su pin dedicado.

:::caution `Dxx` is a silkscreen marking, not a GPIO number
A `Dxx` marking is **not** a GPIO number. For example, `D11` maps to `GPIO38`.
:::

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>Función</th><th>Pin</th><th>GPIO</th><th>Nota</th></tr>
  </thead>
  <tbody>
    <tr><td>SERVO3</td><td>D0</td><td>GPIO1</td><td>Servo 3</td></tr>
    <tr><td>M1 PWM1</td><td>D1</td><td>GPIO2</td><td>Accionamiento del motor 1</td></tr>
    <tr><td>M1 PWM2</td><td>D2</td><td>GPIO3</td><td>Accionamiento del motor 1</td></tr>
    <tr><td>M1 Encoder A</td><td>D3</td><td>GPIO4</td><td>Codificador A del motor 1</td></tr>
    <tr><td>I²C SDA</td><td>D4</td><td>GPIO5</td><td>IMU integrada</td></tr>
    <tr><td>I²C SCL</td><td>D5</td><td>GPIO6</td><td>IMU integrada</td></tr>
    <tr><td>UART TX</td><td>D6</td><td>GPIO43</td><td>Grove UART TX</td></tr>
    <tr><td>UART RX</td><td>D7</td><td>GPIO44</td><td>Grove UART RX</td></tr>
    <tr><td>SERVO4</td><td>D8</td><td>GPIO7</td><td>Servo 4</td></tr>
    <tr><td>SERVO2</td><td>D9</td><td>GPIO8</td><td>Servo 2</td></tr>
    <tr><td>M2 Encoder B</td><td>D10</td><td>GPIO9</td><td>Codificador B del motor 2</td></tr>
    <tr><td>KEY</td><td>D11</td><td>GPIO38</td><td>Botón de usuario</td></tr>
    <tr><td>IMU Heater PWM</td><td>D12</td><td>GPIO39</td><td>Acciona la resistencia calefactora junto a la IMU</td></tr>
    <tr><td>RGB</td><td>D13</td><td>GPIO40</td><td>Grove RGB / Digital</td></tr>
    <tr><td>M1 Encoder B</td><td>D14</td><td>GPIO41</td><td>Codificador B del motor 1</td></tr>
    <tr><td>SERVO1</td><td>D15</td><td>GPIO42</td><td>Servo 1</td></tr>
    <tr><td>ADC</td><td>D16</td><td>GPIO10</td><td>ADC integrado</td></tr>
    <tr><td>M2 Encoder A</td><td>D17</td><td>GPIO13</td><td>Codificador A del motor 2</td></tr>
    <tr><td>M2 PWM2</td><td>D18</td><td>GPIO12</td><td>Accionamiento del motor 2</td></tr>
    <tr><td>M2 PWM1</td><td>D19</td><td>GPIO11</td><td>Accionamiento del motor 2</td></tr>
  </tbody>
</table>

## Primeros pasos

### Preparación del hardware

**Paso 1. Conectar al ordenador**

##### Método 1

Usa un **cable de datos USB-C** para conectar el puerto USB-C del **XIAO ESP32-S3 Plus** a tu ordenador y luego alimenta el puerto USB-C / de batería inferior del kit desde una fuente de alimentación independiente, como un power bank o una batería.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/demo_hardware_connection1.png" style={{width:700, height:'auto'}}/></div>

##### Método 2

Utiliza un **cable de datos USB-C** para conectar el kit a tu ordenador a través del puerto USB-C inferior, dejando el puerto USB-C del **XIAO ESP32-S3 Plus** desconectado. Desliza el interruptor de encendido a **ON**. Nota: este método requiere que el puerto USB-C del ordenador esté conectado a una base o hub autoalimentado, de modo que la corriente de alimentación sea suficiente.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/demo_hardware_connection2.png" style={{width:700, height:'auto'}}/></div>

:::caution Usa un cable de datos
Un cable solo de carga aparece como si no hubiera puerto COM, o el dispositivo no responde en absoluto — prueba primero con un cable de datos.
:::

### Preparación de software

¿Nunca has usado un **XIAO ESP32-S3 Plus**, o el Arduino IDE, antes? Detente aquí y lee primero la [guía de inicio](https://wiki.seeedstudio.com/es/xiao_esp32s3_getting_started/) de la placa. Te guía para instalar el Arduino IDE, añadir el paquete de placas ESP32 y seleccionar **XIAO_ESP32S3_PLUS** con el puerto correcto.

Vuelve cuando **Tools > Port** liste tu placa. Todos los ejemplos de esta página se cargan de la misma manera.

## Ejemplo 1: Botón + impresión serie de Hola Mundo

El "hola mundo" del kit, y la prueba más rápida de que la cadena de herramientas funciona: imprime `hello world N` una vez por segundo y cuenta las pulsaciones del botón **KEY** integrado. No hay nada que cablear.

`setup()` abre el puerto serie y pone el pin KEY en `INPUT_PULLUP`, por lo que el pin se lee como `HIGH` en reposo y `LOW` solo mientras se mantiene pulsado el botón. `loop()` nunca llama a `delay(1000)`: compara `millis()` con el siguiente plazo, de modo que la impresión y la comprobación del botón siguen ejecutándose en paralelo. Un nuevo nivel solo se cuenta después de que se haya mantenido durante 10 ms, lo que convierte una pulsación física en una línea de salida.

**Paso 1. Crea el sketch**

En el Arduino IDE, abre **File > New Sketch**, borra el código de plantilla y pega el sketch de abajo:

<details>

<summary> Código completo </summary>

```c
/* Example 1: prints "hello world N" once per second,
 * and counts presses of the on-board KEY button.
 *
 * Nothing to wire: the KEY button and the USB serial port are on the board. */
#include <Arduino.h>

#define PIN_BUTTON  38          /* silkscreen KEY = GPIO38 */

void setup()
{
    Serial.begin(115200);       /* must match the Serial Monitor baud rate */
    delay(200);                 /* give the port a moment to come up */

    /* KEY shorts to ground when pressed, so the internal pull-up holds the
     * pin HIGH at rest and lets it drop to LOW while the button is held. */
    pinMode(PIN_BUTTON, INPUT_PULLUP);

    Serial.println("01 button + hello world");
    Serial.println("press the on-board key to count");
}

void loop()
{
    uint32_t now = millis();

    /* ---- print one line every 1000 ms, without blocking the loop ---- */
    static uint32_t nextHello = 0;      /* when the next line is due */
    static uint32_t n = 0;              /* how many lines printed so far */
    if ((int32_t)(now - nextHello) >= 0) {
        nextHello = now + 1000;
        Serial.print("hello world ");
        Serial.println(++n);
    }

    /* ---- watch the button ---- */
    static bool     lastRaw    = HIGH;  /* last level seen on the pin */
    static bool     lastStable = HIGH;  /* last level we accepted */
    static uint32_t lastChange = 0;     /* when that level last moved */
    static uint32_t presses    = 0;

    bool cur = (digitalRead(PIN_BUTTON) == LOW);    /* true = pressed */
    if (cur != lastRaw) { lastRaw = cur; lastChange = now; }

    /* A new level counts only after it has held for 10 ms, so one press
     * becomes one line instead of a burst of them. */
    if (now - lastChange >= 10 && cur != lastStable) {
        lastStable = cur;
        if (lastStable) {               /* count on press */
            presses++;
            Serial.print("button pressed = ");
            Serial.println(presses);
        }
    }

    delay(10);                  /* keeps the loop light for everything else */
}
```

</details>

**Paso 2. Carga el sketch**

Confirma que **Tools > Board** es `XIAO_ESP32S3_PLUS` y que **Tools > Port** muestra tu placa, luego haz clic en **Upload** (→).

**Paso 3. Observa el resultado**

Abre el **Serial Monitor** (icono de lupa, arriba a la derecha) y ajusta la velocidad en baudios a **115200**. Deberías ver una línea `hello world N` por segundo. Ahora pulsa el botón **KEY** integrado unas cuantas veces — cada pulsación añade una línea `button pressed = N`:

```
01 button + hello world
press the on-board key to count
hello world 1
hello world 2
button pressed = 1
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example1_button_demo.gif" style={{width:700, height:'auto'}}/></div>

Ahora mira el **Serial Monitor** — la misma ejecución se ve así:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example1_button_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip
Si el Serial Monitor permanece vacío o imprime texto ilegible, comprueba el puerto seleccionado y el ajuste de 115200 baudios — consulta las [FAQs](#faqs).
:::

## Ejemplo 2: Datos en bruto de IMU de 6 ejes + temperatura

Lee la IMU de 6 ejes **LSM6DS3TR-C** integrada a través de I2C y muestra los siete canales a 20 Hz: aceleración en `g`, velocidad angular en `dps` y la temperatura del chip en `°C`.

El chip se encuentra en el bus de dos hilos en `D4`/`D5`, por lo que el sketch solo necesita tres pequeñas funciones auxiliares: `wr()` escribe un registro, `rd()` extrae bytes de él en ráfaga, e `i16()` une dos bytes little-endian en una muestra con signo de 16 bits. `setup()` lee primero `WHO_AM_I` — una respuesta incorrecta significa un problema en el bus, y el sketch se detiene con `IMU init failed` en lugar de enviar ceros para siempre — luego establece la frecuencia de salida y el rango de escala completa. Cada bucle lee temperatura, giroscopio y acelerómetro en una ráfaga de 14 bytes y escala los recuentos con la sensibilidad que implican esos ajustes.

**Paso 1. Crea el sketch**

Crea un nuevo sketch (**File > New Sketch**) y pega el código completo de abajo:

<details>

<summary> Código completo </summary>

```c
/* Example 2: streams 6-axis acceleration (g), angular rate (dps)
 * and temperature (C) from the LSM6DS3TR-C IMU over I2C.
 *
 * The IMU is on the board: SDA = D4, SCL = D5, address 0x6A. */
#include <Arduino.h>
#include <Wire.h>
#include <stdlib.h>

#define ADDR     0x6A      /* I2C address of the on-board IMU */
#define PIN_SDA  5         /* silkscreen D4 */
#define PIN_SCL  6         /* silkscreen D5 */

/* Registers used below, straight out of the LSM6DS3TR-C datasheet. */
#define WHO_AM_I 0x0F      /* identity register, always reads 0x6A */
#define CTRL1_XL 0x10      /* accelerometer: output rate + full scale */
#define CTRL2_G  0x11      /* gyroscope: output rate + full scale */
#define CTRL3_C  0x12      /* block data update + register auto-increment */
#define OUT_TEMP 0x20      /* first of the 14 output bytes read here */

/* Write one 8-bit register. */
static void wr(uint8_t r, uint8_t v) {
    Wire.beginTransmission(ADDR); Wire.write(r); Wire.write(v); Wire.endTransmission(true);
}

/* Read n bytes starting at register r; false = the bus did not answer. */
static bool rd(uint8_t r, uint8_t *b, uint8_t n) {
    Wire.beginTransmission(ADDR); Wire.write(r);
    if (Wire.endTransmission(false)) return false;
    if (Wire.requestFrom((int)ADDR, (int)n) != n) return false;
    for (uint8_t i = 0; i < n; i++) b[i] = Wire.read();
    return true;
}

/* Join two little-endian bytes into one signed 16-bit sample. */
static int16_t i16(const uint8_t *p) { return (int16_t)(p[0] | p[1] << 8); }

/* Print one "tag=value" field: value right-aligned in w characters,
 * d digits after the decimal point. */
static void p(const char *tag, float v, int w, int d) {
    char s[10];
    Serial.print(tag);
    Serial.print(dtostrf(v, w, d, s));
    Serial.print(' ');
}

void setup() {
    Serial.begin(115200);
    delay(200);

    Wire.begin(PIN_SDA, PIN_SCL);   /* start the I2C bus on D4 / D5 */
    Wire.setClock(400000);          /* 400 kHz fast mode, plenty for this */

    /* Read the identity register first: a wrong answer means the bus or the
     * address is wrong, so stop with a clear message instead of streaming
     * meaningless zeros forever. */
    uint8_t id = 0;
    if (!rd(WHO_AM_I, &id, 1) || id != 0x6A) {
        Serial.println("IMU init failed");
        while (1) delay(1000);
    }

    wr(CTRL1_XL, 0x40);     /* accel 104 Hz, +/-2 g     -> 0.061 mg/LSB */
    wr(CTRL2_G,  0x4C);     /* gyro  104 Hz, +/-2000 dps -> 0.070 dps/LSB */
    wr(CTRL3_C,  0x44);     /* block data update + register auto-increment */
    Serial.println("IMU ready  (ax/ay/az in g, gx/gy/gz in dps, t in C)");
}

void loop() {
    /* One burst covers temperature, gyro and accelerometer: 14 bytes. */
    uint8_t b[14];
    if (!rd(OUT_TEMP, b, 14)) { delay(50); return; }

    /* Convert the raw counts with the sensitivity set in setup(). */
    float t  = 25.0f + i16(&b[0])  / 256.0f;
    float gx = i16(&b[2])  * 0.070f;
    float gy = i16(&b[4])  * 0.070f;
    float gz = i16(&b[6])  * 0.070f;
    float ax = i16(&b[8])  * 0.000061f;
    float ay = i16(&b[10]) * 0.000061f;
    float az = i16(&b[12]) * 0.000061f;

    /* All seven channels on one line, so a plotter sees one sample per row. */
    p("ax=", ax, 6, 3);
    p("ay=", ay, 6, 3);
    p("az=", az, 6, 3);
    p("gx=", gx, 8, 2);
    p("gy=", gy, 8, 2);
    p("gz=", gz, 8, 2);
    p("t=",  t,  6, 2);
    Serial.println("C");

    delay(50);      /* 50 ms + the read time is about 20 Hz */
}
```

</details>

**Paso 2. Carga el sketch**

Cárgalo como en el Ejemplo 1. Al arrancar, el sketch comprueba el registro `WHO_AM_I` de la IMU e imprime `IMU init failed` si el chip no responde — de lo contrario obtendrás `IMU ready`.

**Paso 3. Observa el resultado**

Con la placa tumbada sobre el escritorio, el Monitor Serie muestra un flujo constante a 20 Hz. Prueba estas comprobaciones:

- **Plana y quieta**: `az ≈ 1.0` (la gravedad apunta hacia abajo), `ax ≈ ay ≈ 0`, los tres ejes del giroscopio cerca de `0`.
- **Inclina la placa**: `ax`/`ay` cambian al girarla — miden la dirección de la gravedad.
- **Agita la placa**: las lecturas del giroscopio se disparan con el movimiento.

```
IMU ready  (ax/ay/az in g, gx/gy/gz in dps, t in C)
ax= 0.012 ay= 0.008 az= 0.995 gx=   0.12 gy=  -0.03 gz=   0.05 t=25.31 C
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example2_imu_demo.gif" style={{width:700, height:'auto'}}/></div>

Ahora mira el **Monitor Serie**: la misma ejecución se ve así:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example2_imu_data.gif" style={{width:700, height:'auto'}}/></div>

## Ejemplo 3: Ejemplo mínimo de servo

Mueve un servo de posición en **SERVO1** con una señal PWM de 50 Hz cuya anchura de pulso barre entre 500 µs y 2500 µs — un ciclo completo cada 4 s.

Un servo de hobby no recibe un ángulo, recibe una anchura de pulso. `servoPulseUs()` convierte una posición entre -1.0 y +1.0 en 500–2500 µs y limita cualquier valor fuera de ese rango, y `servoWrite()` convierte la anchura de pulso en el ciclo de trabajo que el periférico LEDC necesita a una resolución de 14 bits sobre un periodo de 20 ms. `loop()` le pasa el `sinf()` del tiempo transcurrido, así que el brazo se desliza en lugar de saltar.

### Montaje de hardware

Solo conecta el servo incluido y su cable al conector **SERVO1** de la placa.

**Paso 1. Crea el sketch**

Crea un nuevo sketch y pega el código completo que aparece a continuación:

<details>

<summary> Código completo </summary>

```c
/* Example 3: sweeps a position servo smoothly across its full range
 * (one sine cycle every 4 s) on servo port SERVO1.
 *
 * Plug the servo cable into SERVO1; nothing else to wire. */
#include <Arduino.h>
#include <math.h>

#define PIN_SERVO      42          /* silkscreen SERVO1 = GPIO42 */

#define PWM_FREQ       50          /* hobby servos expect 50 Hz, i.e. 20 ms */
#define PWM_RES_BITS   14          /* 16384 steps across one period */
#define PWM_PERIOD_US  20000       /* 1 / 50 Hz, in microseconds */

#define SERVO_PULSE_CENTER   1500  /* center position */
#define SERVO_PULSE_MIN      500   /* full travel one way */
#define SERVO_PULSE_MAX      2500  /* full travel the other way */

#define SWEEP_PERIOD         4000  /* one complete sweep, milliseconds */
#define TWO_PI               6.2831853f

/* Map a position between -1.0 and +1.0 to a pulse width in microseconds.
 * Anything outside that range is clamped, so a bad number cannot drive the
 * servo past its mechanical stop. */
static float servoPulseUs(float normPos) {
    if (normPos < -1.0f) normPos = -1.0f;
    if (normPos >  1.0f) normPos =  1.0f;
    return (normPos < 0.0f)
        ? (float)SERVO_PULSE_CENTER + normPos * (float)(SERVO_PULSE_CENTER - SERVO_PULSE_MIN)
        : (float)SERVO_PULSE_CENTER + normPos * (float)(SERVO_PULSE_MAX - SERVO_PULSE_CENTER);
}

/* Move the servo: -1.0 = one end, 0.0 = center, +1.0 = the other end.
 * The pulse width becomes a duty cycle out of 2^14 steps. */
static void servoWrite(float normPos) {
    float us = servoPulseUs(normPos);
    uint32_t duty = (uint32_t)(us * (1u << PWM_RES_BITS) / (float)PWM_PERIOD_US + 0.5f);
    ledcWrite(PIN_SERVO, duty);
}

void setup() {
    Serial.begin(115200);
    delay(200);

    Serial.println("servo - full-range sweep (SERVO1)");
    Serial.println("WARN: servos on Motor_5V rail - use battery / external 5V");

    /* Park the pin low first, then hand it to the LEDC peripheral at 50 Hz
     * with 14-bit resolution. */
    pinMode(PIN_SERVO, OUTPUT); digitalWrite(PIN_SERVO, LOW);
    ledcAttach(PIN_SERVO, PWM_FREQ, PWM_RES_BITS);
    servoWrite(0.0f);       /* start from the center position */
}

void loop() {
    static unsigned long tPrint = 0;
    uint32_t now = millis();

    /* sinf() of the elapsed time gives a smooth -1 .. +1 over SWEEP_PERIOD;
     * the modulo keeps the argument small so precision never degrades. */
    float normPos = sinf(TWO_PI * (float)(now % SWEEP_PERIOD) / (float)SWEEP_PERIOD);
    servoWrite(normPos);

    /* Print 10 times a second: enough to follow, not enough to flood. */
    if (now - tPrint >= 100) {
        tPrint = now;
        Serial.print("normPos=");   Serial.print(normPos, 2);
        Serial.print("  us=");      Serial.println(servoPulseUs(normPos), 0);
    }

    delay(20);
}
```

</details>

**Paso 2. Sube el sketch**

Súbelo como antes. Al arrancar, se ordena al servo que se centre (`normPos = 0`, 1500 µs) antes de que comience el barrido.

**Paso 3. Observa el resultado**

Después de encender, el brazo se mueve primero al centro y luego empieza a barrer. El Monitor Serie imprime una línea cada 100 ms: `normPos=` es la posición ordenada entre -1.00 y 1.00, `us=` la anchura de pulso correspondiente en microsegundos. Observa el brazo y los números a la vez: suben y bajan al unísono, como en las dos figuras siguientes.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example3_servo_demo.gif" style={{width:700, height:'auto'}}/></div>

Ahora mira el **Monitor Serie**: la misma ejecución se ve así:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example3_servo_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip Calibrar las anchuras de pulso
Las tres macros `SERVO_PULSE_MIN / CENTER / MAX` mapean una posición normalizada a una anchura de pulso. Si tu servo zumba en los extremos del recorrido, reduce `MIN`/`MAX`: los límites mecánicos difieren entre modelos de servo y dependen de la articulación.
:::

## Ejemplo 4: Ejemplo mínimo de motor con encoder

Hace girar el motor de engranajes **M1** con un ciclo de trabajo en forma de seno y lee su encoder en cuadratura, de modo que el Monitor Serie puede imprimir el ciclo de trabajo ordenado, el conteo del encoder y la velocidad medida.

`motorSet()` recibe de -100 a +100 y pone la magnitud en uno de los dos pines de dirección. El encoder se decodifica en una interrupción: `onEncoderChange()` lee ambos canales y suma -1, 0 o +1 a partir de una tabla de cuadratura de 16 entradas, mientras que `readEnc()` copia el total con las interrupciones desactivadas para que una lectura de 32 bits no pueda quedar partida. La velocidad se obtiene a partir de los conteos ganados entre dos impresiones, divididos por los 4848 conteos que produce una vuelta de rueda.

### Montaje de hardware

Solo conecta el motor incluido y su cable al **conector del motor con encoder**.

**Paso 1. Crea el sketch**

Crea un nuevo sketch y pega el código completo que aparece a continuación:

<details>

<summary> Código completo </summary>

```c
/* Example 4: drives the M1 gear motor with a sine-shaped duty cycle
 * (one cycle every 4 s) and prints encoder count and speed (rpm).
 *
 * Plug the motor cable into the M1 connector; nothing else to wire. */
#include <Arduino.h>
#include <math.h>

#define PIN_M1_IN1  2       /* silkscreen M1 PWM1, D1 */
#define PIN_M1_IN2  3       /* silkscreen M1 PWM2, D2 */
#define PIN_ENC_A   4       /* silkscreen M1 Encoder A, D3 */
#define PIN_ENC_B   41      /* silkscreen M1 Encoder B, D14 */

#define DRIVE_PERIOD 4000   /* one drive cycle, milliseconds */
#define TWO_PI       6.2831853f
#define DEAD_ZONE    15     /* duty below this cannot move the gearbox */

/* 12 pulses per motor revolution x 4 (quadrature x4) x 101 (gear ratio). */
const uint32_t kCountsPerRev = 4848;

/* Quadrature table: index = (previous state << 2) | new state, where a state
 * is (A << 1) | B. The value is the direction of that one step: -1, 0 or +1. */
static const int8_t kQuad[16] = {
     0,  1, -1,  0,
    -1,  0,  0,  1,
     1,  0,  0, -1,
     0, -1,  1,  0
};
static volatile int32_t encCount = 0;   /* written by the ISR, read by loop */
static volatile uint8_t  encState = 0;  /* previous A/B level */

/* Runs on every edge of A or B and adds -1, 0 or +1 to the count. */
void IRAM_ATTR onEncoderChange() {
    uint8_t a    = (uint8_t)digitalRead(PIN_ENC_A);
    uint8_t b    = (uint8_t)digitalRead(PIN_ENC_B);
    uint8_t next = (uint8_t)((a << 1) | b);
    encCount += kQuad[(encState << 2) | next];
    encState  = next;
}

/* Copy the count with interrupts off, so a 32-bit read cannot be torn. */
static int32_t readEnc() {
    noInterrupts();
    int32_t c = encCount;
    interrupts();
    return c;
}

/* Apply a duty cycle from -100 (reverse) to +100 (forward); 0 = coast.
 * The magnitude goes to one direction pin, the other one stays at zero. */
static void motorSet(int duty) {
    if (duty >  100) duty =  100;
    if (duty < -100) duty = -100;
    if (duty > -DEAD_ZONE && duty < DEAD_ZONE) duty = 0;

    uint32_t d = (uint32_t)((duty < 0 ? -duty : duty) * 1023 / 100);   /* 10-bit */
    if (duty > 0)      { ledcWrite(PIN_M1_IN1, d); ledcWrite(PIN_M1_IN2, 0); }
    else if (duty < 0) { ledcWrite(PIN_M1_IN1, 0); ledcWrite(PIN_M1_IN2, d); }
    else               { ledcWrite(PIN_M1_IN1, 0); ledcWrite(PIN_M1_IN2, 0); }
}

void setup() {
    Serial.begin(115200);
    delay(200);

    Serial.println("encoder motor - auto duty");

    /* Both direction pins low = motor stopped. */
    pinMode(PIN_M1_IN1, OUTPUT); digitalWrite(PIN_M1_IN1, LOW);
    pinMode(PIN_M1_IN2, OUTPUT); digitalWrite(PIN_M1_IN2, LOW);

    /* Encoder channels use the internal pull-ups and interrupt on any edge. */
    pinMode(PIN_ENC_A, INPUT_PULLUP);
    pinMode(PIN_ENC_B, INPUT_PULLUP);
    encState = (uint8_t)((digitalRead(PIN_ENC_A) << 1) | digitalRead(PIN_ENC_B));
    attachInterrupt(digitalPinToInterrupt(PIN_ENC_A), onEncoderChange, CHANGE);
    attachInterrupt(digitalPinToInterrupt(PIN_ENC_B), onEncoderChange, CHANGE);

    /* 20 kHz PWM sits above the audible range, so the motor does not whine. */
    ledcAttach(PIN_M1_IN1, 20000, 10);
    ledcAttach(PIN_M1_IN2, 20000, 10);
    motorSet(0);
}

void loop() {
    static unsigned long tPrint   = 0;
    static int32_t      lastCount = 0;
    uint32_t now = millis();

    /* The sine takes the duty from 0 up to 100, back through 0 down to -100:
     * the wheel speeds up, stops and reverses with no abrupt step. */
    int duty = (int)(100.0f * sinf(TWO_PI * (float)(now % DRIVE_PERIOD) / (float)DRIVE_PERIOD));
    motorSet(duty);

    /* Every 200 ms: turn the counts gained since the last print into rpm. */
    if (now - tPrint >= 200) {
        int32_t c  = readEnc();
        float   dt = (now - tPrint) / 1000.0f;
        int32_t d  = c - lastCount;
        lastCount  = c;
        tPrint     = now;
        float rpm  = dt > 0.0f ? (float)d * 60.0f / ((float)kCountsPerRev * dt) : 0.0f;

        Serial.print("duty="); Serial.print(duty);
        Serial.print("  count="); Serial.print(c);
        Serial.print("  rpm="); Serial.println(rpm, 1);
    }

    delay(5);
}
```

</details>

**Paso 2. Carga el sketch**

Cárgalo como antes. El motor permanece quieto hasta que el primer cuarto ascendente de la onda sinusoidal aumenta el ciclo de trabajo.

**Paso 3. Observa el resultado**

La rueda acelera, se detiene y luego invierte el sentido, al compás de la senoide. El Monitor Serie imprime una línea cada 200 ms: `duty=` es el valor ordenado, `count=` el total del codificador, `rpm=` la velocidad calculada a partir de él. `count` sube y baja a medida que la rueda gira en ambos sentidos; `rpm` cambia de signo junto con `duty`. Compáralo con las dos figuras de abajo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example4_motor_demo.gif" style={{width:700, height:'auto'}}/></div>

Ahora mira el **Monitor Serie**: la misma ejecución se ve así:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example4_motor_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip Cuentas por revolución
`kCountsPerRev = 4848` = 12 PPR × 4 (decodificación en cuadratura ×4) × 101 (relación de engranajes). Si cambias el motor con engranajes, actualiza esta constante para que la lectura de rpm siga siendo correcta.
:::

## Ejemplo 5: Un teléfono también puede ser un robot {#example-5-robot-phone}

El **Honor Robot Phone** es el cerebro de IA. El **XIAO Robot Kit** es el cuerpo. Juntos forman un rover de marca compartida: el teléfono decide, el kit se mueve.

En el lanzamiento de Honor Robot Phone en Guangzhou el 12 de agosto, el rover saludó, bailó, condujo y aparcó en el escenario. El diseño es abierto, así que puedes reproducirlo, remezclarlo y llevarlo más lejos.

Lo que conecta a ambos es el conjunto de comandos Bluetooth. El teléfono convierte una frase hablada en comandos de firmware y los envía por una característica: los mismos comandos que acepta el shell `robot>`, de modo que no hace falta volver a flashear nada para un comportamiento nuevo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_honor_robot_phone_demo.gif" style={{width:1000, height:'auto'}}/></div>

Para conocer toda la historia, lee la publicación de Seeed Studio: **[Seeed Studio put the Honor Robot Phone in motion](https://x.com/seeedstudio/status/2089915461253402929)**.

### Cómo usarlo

1. En la placa, flashea `examples/xiao_robot_kit_ble_skill/` tal cual — un proyecto ESP-IDF; [Application, Application 2](https://wiki.seeedstudio.com/es/xiao_robot_kit_application/#app-2-ble) cubre la instalación, el objetivo y el flasheo.
2. En el teléfono, instala la skill base desde la tienda de agentes YOYO: busca la palabra clave en chino **机甲小车**. El coche responde una vez que está conectado, y no se necesita una cuenta de desarrollador para esta parte.
3. Habla con YOYO como hablarías con una persona: "cheer up", "happy dance". Él mismo deduce la intención y el coche empieza a moverse.

Para publicar una versión propia, inicia sesión en la [plataforma de desarrolladores de Honor](https://developer.honor.com/) y abre **Management Center → Ecosystem Services → Agent Services**. Luego **My Skills → Import Skill**, sube el ZIP y revisa y publica con **Private Release**.

:::note
Los nombres de los menús y la capacidad Bluetooth siguen la propia guía de Honor: consulta [la guía de integración de skills](https://developer.honor.com/cn/doc/guides/101776) cuando una etiqueta haya cambiado de lugar.
:::

## Preguntas frecuentes

### P1: No aparece ningún puerto COM después de conectar la placa

R: Lo más probable es que estés usando un cable USB solo de carga: cámbialo por un cable de datos. Si el puerto sigue sin aparecer, prueba con otro puerto USB del PC.

### P2: La carga falla y la consola sigue repitiendo `Connecting.....`

R: Mantén pulsado el botón **BOOT** en la XIAO, toca **RST**, suelta **BOOT** para forzar que la placa entre en modo bootloader y luego inicia de nuevo la carga.

### P3: El Monitor Serie imprime caracteres ilegibles

R: Los ejemplos se ejecutan a **115200** baudios: asegúrate de que la velocidad en baudios seleccionada en la esquina inferior derecha del Monitor Serie coincida.

### P4: El servo o el motor dan tirones y la placa se reinicia

R: El raíl Motor_5V se queda sin alimentación cuando se usa solo la energía del USB. Usa una batería de litio en el conector de batería o una fuente externa de 5 V; consulta la nota de alimentación en la Descripción general del hardware.

### P5: El Ejemplo 4 imprime `rpm=0.0` aunque la rueda gira

R: Asegúrate de que el cable esté completamente insertado en su conector y bloqueado. Si `rpm` sigue quedándose en 0, cambia a un motor que nunca se haya caído ni golpeado: un codificador dañado dentro del motor deja de informar.

## Recursos {#resources}

**Diseño de hardware**
- **📄[Esquemático]** [XIAO Robot Board V1.0 Schematic](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Board_V1_0_SCH_261111.pdf)
- **🗃️[Archivos de diseño de PCB]**
  - [XIAO Robot Board V1.0 KiCad Project](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Board_V1_0_KICAD_261111.zip)
- **📄[Hoja de datos]** [N20 Encoder Motor with Cable Harness Spec (5 V / 170 RPM)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/HR-N20-1218-5V-170-101_Encoder_Motor_with_Cable_Spec_261111.pdf)
- **📄[Hoja de datos]** [FT-1190-C016 Digital Servo Spec (6 V / 3.5 kg·cm)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/FT-1190-C016_Servo_6V_1.8kgcm_Spec_261111.pdf)
<!-- - **[PDF]** [HD-N20 Encoder Motor Datasheet (6 V / 270 RPM, short shaft)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/HD_N20_Encoder_Motor_1218_ShortShaft_6V_270RPM_Datasheet_261111.pdf) -->

**Diseño mecánico**
- **📄[Modelo 3D]** [XIAO Robot Kit 3D Print Files (0924 optimized version)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Kit_3D_Print_Files_0924_Optimized.stp)
