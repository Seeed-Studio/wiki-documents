---
description: "Guía de multiplexación de pines para XIAO CH32X035 (WCH CH32X035G8U6 RISC-V) que abarca 18 E/S digitales, 17 salidas PWM, 10 canales ADC, UART por hardware, I2C y SPI."
title: Multiplexación de pines con Seeed Studio XIAO CH32X035
keywords:
  - Seeed Studio XIAO CH32X035
  - Arduino
  - GPIO
  - UART
  - I2C
  - SPI
image: https://files.seeedstudio.com/wiki/seeed_logo/logo_2023.png
slug: /xiao_ch32x035_pin_multiplexing
last_update:
  date: 12/01/2026
  author: Seraphina
createdAt: '2026-12-10'
url: https://wiki.seeedstudio.com/es/xiao_ch32x035_pin_multiplexing/
updatedAt: '2026-12-15'
---

# Multiplexación de pines con Seeed Studio XIAO CH32X035

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

La Seeed Studio XIAO CH32X035 ofrece pines digitales y analógicos, LED integrados e interfaces UART, I²C y SPI por hardware. Esta guía muestra cómo utilizar estas interfaces mediante ejemplos prácticos.

## Descripción general del hardware

### Parte frontal de XIAO CH32X035

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### Parte posterior de XIAO CH32X035

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## Digital

La Seeed Studio XIAO CH32X035 ofrece entradas y salidas digitales en los pines D0 a D10. Estos ejemplos utilizan D0 para hacer parpadear un LED Grove y D1 para leer el botón USER de la Expansion Base for XIAO.

### Preparación del hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>LED Grove</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-09bazaar939479_1040300054.jpg" alt="Grove LED" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Red-LED.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Coloca la Seeed Studio XIAO CH32X035 en la Grove Base for XIAO.
- Conecta el LED Grove a **A0/D0**.

<div style={{textAlign:'center'}}>{/* Image: grove-led-wiring.png. Grove LED connected to the A0/D0 Grove socket. */}</div>

### Implementación del software

Utiliza el siguiente sketch para hacer parpadear el LED Grove conectado a D0.

**Paso 1.** Copia el sketch en Arduino IDE.

```cpp
void setup() {
  pinMode(D0, OUTPUT);
}

void loop() {
  digitalWrite(D0, HIGH);
  delay(500);
  digitalWrite(D0, LOW);
  delay(500);
}
```

**Paso 2.** Mantén pulsado **R** mientras conectas el cable USB-C para encender la placa, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un sketch compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Acceder al modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

El LED externo se enciende durante unos 500 ms y se apaga durante otros 500 ms.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-01-grove-led-blink.gif" alt="Grove LED blinking" style={{width:480, height:'auto'}}/></div>

<!-- ### Preparación del hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Coloca la Seeed Studio XIAO CH32X035 en la Seeed Studio Expansion Base for XIAO. Su botón **USER**, activo en nivel bajo, está conectado a D1.

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button.png. XIAO mounted on the Expansion Base for XIAO with the USER button and XIAO green LED labeled. */}</div>

### Implementación del software

Utiliza el siguiente sketch para leer el botón USER de la base conectado a D1.

**Paso 1.** Copia el sketch en Arduino IDE.

```cpp
constexpr unsigned long debounceMs = 25;

bool lastReading;
bool stableReading;
unsigned long lastChange;

void setup() {
  pinMode(D1, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
  lastReading = digitalRead(D1);
  stableReading = lastReading;
  digitalWrite(LED_BUILTIN, stableReading);
  Serial.begin(115200);
}

void loop() {
  const bool reading = digitalRead(D1);
  const unsigned long now = millis();
  if (reading != lastReading) {
    lastReading = reading;
    lastChange = now;
  }
  if (reading != stableReading && now - lastChange >= debounceMs) {
    stableReading = reading;
    digitalWrite(LED_BUILTIN, stableReading);
    Serial.println(stableReading == LOW ? "Pressed" : "Released");
  }
}
```

**Paso 2.** Mantén pulsado **R** mientras conectas el cable USB-C para encender la placa, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un sketch compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Acceder al modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

Mantén pulsado el botón **USER** de la Expansion Base for XIAO para encender el LED verde de usuario de la XIAO. Suéltalo para apagar el LED.

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button-result.png. Green user LED lit while the Expansion Base for XIAO USER button is held. */}</div> -->

## Digital como PWM

La Seeed Studio Expansion Base for XIAO tiene un zumbador conectado a D3. Pulsa su botón USER para reproducir un tono.

### Preparación del hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Monta la Seeed Studio XIAO CH32X035 en la Seeed Studio Expansion Base for XIAO. El botón **USER** utiliza D1 y el zumbador pasivo utiliza D3.

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-location.png. Expansion Base for XIAO USER button and onboard buzzer locations. */}</div>

### Implementación del software

**Paso 1.** Copia el sketch en Arduino IDE.

<details>
<summary>Sketch de Arduino</summary>

```cpp
constexpr unsigned int buzzerHz = 2700;
constexpr unsigned long debounceMs = 25;

bool lastReading;
bool stableReading;
unsigned long lastChange;

void setup() {
  pinMode(D1, INPUT_PULLUP);
  pinMode(D3, OUTPUT);
  digitalWrite(D3, LOW);
  lastReading = digitalRead(D1);
  stableReading = lastReading;
  if (stableReading == LOW) {
    tone(D3, buzzerHz);
  }
  Serial.begin(115200);
}

void loop() {
  const bool reading = digitalRead(D1);
  const unsigned long now = millis();
  if (reading != lastReading) {
    lastReading = reading;
    lastChange = now;
  }
  if (reading != stableReading && now - lastChange >= debounceMs) {
    stableReading = reading;
    if (stableReading == LOW) {
      tone(D3, buzzerHz);
    } else {
      noTone(D3);
      pinMode(D3, OUTPUT);
      digitalWrite(D3, LOW);
    }
    Serial.println(stableReading == LOW ? "Pressed" : "Released");
  }
}
```

</details>

**Paso 2.** Mantén pulsado **R** mientras conectas el USB-C para encender el dispositivo, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un sketch compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Entrar en el modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

Pulsa y suelta **USER** repetidamente. El zumbador suena mientras mantienes pulsado el botón y se detiene cuando lo sueltas.

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-result.gif. Show the USER button being pressed and released. */}</div>

## Analógico

El Seeed Studio XIAO CH32X035 proporciona de A0 a A3 para entrada analógica externa. El ejemplo lee A0 y muestra el valor ADC de 12 bits en el monitor serie.

### Preparación del hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>Grove Rotary Angle Sensor</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/rotary.jpg" alt="Grove Rotary Angle Sensor" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Monta el Seeed Studio XIAO CH32X035 en la Grove Base for XIAO.
- Conecta el sensor de ángulo giratorio a **A0/D0**.

<div style={{textAlign:'center'}}>{/* Image: rotary-a0-wiring.png. Rotary angle sensor plugged into the A0/D0 Grove socket. */}</div>

### Implementación del software

**Paso 1.** Copia el sketch en Arduino IDE.

```cpp
void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
}

void loop() {
  Serial.print("A0: ");
  Serial.println(analogRead(A0));
  delay(250);
}
```

**Paso 2.** Mantén pulsado **R** mientras conectas el USB-C para encender el dispositivo, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un sketch compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Entrar en el modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**A continuación,** abre el monitor serie a **115200**.

Gira la perilla y observa cómo cambian las lecturas sin procesar de 12 bits. Las lecturas van de **0 a 4095** al girar la perilla.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-02-analog-input-result.png" alt="Analog input bench test" style={{width:600, height:'auto'}}/></div>

## UART

Usa `Serial` para ver la salida en el monitor serie USB. `Serial1` utiliza USART1 en **D6/TX** y **D7/RX**.

### Preparación del hardware

Usa un adaptador USB a UART con **lógica de 3,3 V**.

<div class="table-center">
  <table align="center">
    <tr><th>Adaptador USB a UART</th><th>Seeed Studio XIAO CH32X035</th></tr>
    <tr><td>GND</td><td>GND</td></tr>
    <tr><td>TX</td><td>D7/RX</td></tr>
    <tr><td>RX</td><td>D6/TX</td></tr>
    <tr><td>VCC</td><td>Déjalo sin conectar. Alimenta el XIAO mediante USB-C.</td></tr>
  </table>
</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-connections.png. Center a pin-to-pin diagram showing adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND. */}</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-wiring.png. Adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND, with VCC disconnected and the XIAO powered over USB-C. */}</div>

### Implementación del software

**Paso 1.** Copia el sketch en Arduino IDE.

```cpp
constexpr unsigned long baudRate = 115200;
constexpr unsigned long lineIdleMs = 100;

unsigned long lastByteAt;
bool lineHasData = false;

void setup() {
  Serial.begin(baudRate);   // USB CDC to the Arduino Serial Monitor.
  Serial1.begin(baudRate);  // Hardware USART1: D6/TX and D7/RX.
}

void loop() {
  const int received = Serial1.read();
  if (received >= 0) {
    if (received == '\r' || received == '\n') {
      if (lineHasData) {
        Serial.println();
        lineHasData = false;
      }
    } else {
      Serial.write(static_cast<uint8_t>(received));
      lastByteAt = millis();
      lineHasData = true;
    }
  } else if (lineHasData && millis() - lastByteAt >= lineIdleMs) {
    Serial.println();
    lineHasData = false;
  }
}
```

**Paso 2.** Mantén pulsado **R** mientras conectas el USB-C para encender el dispositivo, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un sketch compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Entrar en el modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**Paso 3.** Primero alimenta el XIAO mediante USB-C y después conecta el adaptador USB a UART a tu ordenador.

**Paso 4.** Abre el monitor serie de Arduino a **115200** y envía un mensaje desde el adaptador USB a UART.

El monitor serie de Arduino muestra el mensaje enviado desde el adaptador USB a UART.

:::warning

Con USB CDC habilitado, el XIAO aparece como un puerto serie USB (un puerto COM en Windows) cuando se ejecuta el sketch y llama a `Serial.begin(...)`. Selecciona ese puerto en Arduino IDE para ver la salida en **Serial Monitor**.

**Ten en cuenta que el puerto serie USB no se puede usar como puerto de carga.** Para cargar un sketch, sigue los [pasos de carga con el botón R](/es/xiao-ch32x035-getting-started#carga-con-botón-r).

:::

<div style={{textAlign:'center'}}>{/* Image: uart-receive-result.png. Adapter terminal sending CH32 hello and XIAO Serial Monitor showing the received line. */}</div>

## I²C

El bus I²C predeterminado utiliza D4 para SDA y D5 para SCL. La pantalla OLED y el RTC de la Expansion Base for XIAO utilizan este bus compartido.

### Preparación del hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Monta el Seeed Studio XIAO CH32X035 en la Seeed Studio Expansion Base for XIAO. La pantalla OLED y el PCF8563 comparten el mismo bus I²C.

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-wiring.png. Center a photo of the Seeed Studio XIAO CH32X035 mounted on the expansion base. */}</div>

### Implementación del software

#### Mostrar texto en la pantalla OLED

**Paso 1.** En Arduino IDE, abre **Library Manager** e instala la versión más reciente de cada biblioteca indicada a continuación.

- **U8g2**

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry in Arduino IDE Library Manager. */}</div>

También puedes descargar el ZIP de la versión más reciente desde los enlaces siguientes. En Arduino IDE, selecciona **Sketch > Include Library > Add .ZIP Library...** y elige el ZIP descargado.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Descargar el código</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Paso 2.** Copia el sketch en Arduino IDE.

```cpp
#include <Wire.h>
#include <U8x8lib.h>

U8X8_SSD1306_128X64_NONAME_HW_I2C display(U8X8_PIN_NONE);

void setup() {
  display.begin();
  display.setFlipMode(1);
  display.setFont(u8x8_font_chroma48medium8_r);
  display.drawString(0, 0, "CH32 hello world");
}

void loop() {}
```

**Paso 3.** Mantén pulsado **R** mientras conectas el cable USB-C para encender el dispositivo, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un sketch compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Entrar en el modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-R).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

La pantalla muestra `CH32 hello world` en una línea con la orientación correcta.

<div style={{textAlign:'center'}}>{/* Image: expansion-oled-result.png. OLED showing CH32 hello world in the correct orientation. */}</div>

#### Mostrar la hora del RTC en la pantalla OLED

**Paso 1.** Instala la versión más reciente de **U8g2** desde el **Library Manager** de Arduino IDE y, a continuación, instala **PCF8563** desde el archivo ZIP siguiente mediante **Sketch > Include Library > Add .ZIP Library...**.

También puedes instalar U8g2 desde su archivo ZIP siguiendo la [guía de instalación de bibliotecas de Arduino](https://wiki.seeedstudio.com/es/How_to_install_Arduino_Library/).

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Descargar U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Bill2462/PCF8563-Arduino-Library/archive/a8873df0cb853346aff47680160c9805399bc6e4.zip" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Descargar PCF8563</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Paso 2.** Copia el sketch en Arduino IDE.

```cpp
#include <Wire.h>
#include <PCF8563.h>
#include <U8x8lib.h>

PCF8563 rtc;
U8X8_SSD1306_128X64_NONAME_HW_I2C display(U8X8_PIN_NONE);

void setup() {
  display.begin();
  display.setFlipMode(1);
  display.setFont(u8x8_font_chroma48medium8_r);
  display.drawString(0, 0, "CH32 hello world");

  rtc.init();
  rtc.stopClock();
  rtc.setHour(12);
  rtc.setMinut(0);
  rtc.setSecond(0);
  rtc.startClock();
}

void loop() {
  const Time time = rtc.getTime();
  char line[9];
  snprintf(line, sizeof(line), "%02u:%02u:%02u",
           static_cast<unsigned>(time.hour),
           static_cast<unsigned>(time.minute),
           static_cast<unsigned>(time.second));
  display.drawString(0, 2, line);
  delay(250);
}
```

**Paso 3.** Mantén pulsado **R** mientras conectas el cable USB-C para encender el dispositivo, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un sketch compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Entrar en el modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-R).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

- **Primera línea:** `CH32 hello world`.
- **Segunda línea:** La hora del RTC comienza en `12:00:00` y avanza una vez por segundo.

:::note Hora inicial
Para cambiar la hora inicial, edita `setHour()`, `setMinut()` y `setSecond()`. El sketch establece la hora inicial en cada arranque.
:::

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-result.png. OLED retaining CH32 hello world with HH:MM:SS underneath. */}</div>

## SPI

La ranura microSD de la Seeed Studio Expansion Base for XIAO utiliza el bus SPI de XIAO y D2 como señal de selección de chip.

### Preparación del hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Monta la Seeed Studio XIAO CH32X035 en la Seeed Studio Expansion Base for XIAO.
- Inserta una tarjeta microSD FAT16 o FAT32. Este ejemplo se probó con una tarjeta **FAT32 de 8 GB**.
- La ranura utiliza **D2/CS**, **D8/SCK**, **D9/MISO** y **D10/MOSI**.

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-slot.png. Back of the Expansion Base for XIAO with the microSD slot and insertion orientation visible. */}</div>

### Implementación del software

**Paso 1.** En el **Library Manager** de Arduino IDE, instala las versiones más recientes de **SdFat** de Bill Greiman y **U8g2**.

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-sdfat.png. Show the SdFat entry by Bill Greiman. */}</div>

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry. */}</div>

También puedes descargar los archivos ZIP siguientes e instalarlos mediante **Sketch > Include Library > Add .ZIP Library...** en Arduino IDE.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/greiman/SdFat/releases/latest" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Descargar SdFat</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Descargar U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Paso 2.** Copia el programa en Arduino IDE.

<details>
<summary>Programa de Arduino</summary>

```cpp
#include <SPI.h>
#include <SdFat.h>
#include <Wire.h>
#include <U8x8lib.h>

constexpr auto chipSelect = D2;
constexpr char filename[] = "CH32-01.TXT";
constexpr char payload[] = "CH32 microSD read/write";
SdFat32 SD;
U8X8_SSD1306_128X64_NONAME_HW_I2C display(U8X8_PIN_NONE);
const char* result;

const char* testCard() {
  if (!SD.begin(SdSpiConfig(chipSelect, SHARED_SPI, SD_SCK_MHZ(4)))) {
    return "Card init failed";
  }
  if (SD.exists(filename)) {
    return "File exists";
  }

  File32 output = SD.open(filename, O_WRONLY | O_CREAT | O_EXCL);
  if (!output) {
    return "Open failed";
  }
  const size_t written = output.print(payload);
  if (!output.close() || written != sizeof(payload) - 1) {
    return "Write failed";
  }

  File32 input = SD.open(filename, O_RDONLY);
  if (!input) {
    return "Read open failed";
  }
  bool matches = input.size() == sizeof(payload) - 1;
  for (size_t i = 0; matches && i < sizeof(payload) - 1; ++i) {
    matches = input.read() == payload[i];
  }
  input.close();
  return matches ? "PASS" : "Readback failed";
}

void setup() {
  Serial.begin(115200);
  display.begin();
  display.setFlipMode(1);
  display.setFont(u8x8_font_chroma48medium8_r);
  display.drawString(0, 0, "microSD R/W");
  display.drawString(0, 2, filename);
  result = testCard();
  display.drawString(0, 4, result);
}

void loop() {
  Serial.print("microSD read/write: ");
  Serial.println(result);
  Serial.print("File: ");
  Serial.println(filename);
  delay(1000);
}
```

</details>

**Paso 3.** Mantén pulsado **R** mientras conectas el USB-C para encender el dispositivo, o mantén pulsado **R** durante unos 2 segundos mientras se ejecuta un programa compatible con esta función. Cuando aparezca **XIAO035BOOT**, haz clic en **Upload** en Arduino IDE. Consulta [Acceder al modo de carga con R](/es/xiao-ch32x035-getting-started#carga-con-botón-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**A continuación,** abre Serial Monitor a **115200**.

- **OLED:** lectura/escritura de microSD, CH32-01.TXT y PASS.
- **Serial Monitor:** lectura/escritura de microSD: PASS.
- **Si el archivo existe:** El programa muestra File exists y conserva el archivo existente.

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-result.png. OLED showing microSD R/W, CH32-01.TXT, and PASS. */}</div>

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
