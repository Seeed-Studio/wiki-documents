---
description: "Guia de multiplexação de pinos para XIAO CH32X035 (WCH CH32X035G8U6 RISC-V), abrangendo 18 entradas/saídas digitais, 17 saídas PWM, 10 canais ADC, UART por hardware, I2C e SPI."
title: Multiplexação de pinos com Seeed Studio XIAO CH32X035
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
url: https://wiki.seeedstudio.com/pt-br/xiao_ch32x035_pin_multiplexing/
updatedAt: '2026-12-15'
---

# Multiplexação de pinos com o Seeed Studio XIAO CH32X035

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

O Seeed Studio XIAO CH32X035 oferece pinos digitais e analógicos, LEDs integrados e interfaces UART, I²C e SPI por hardware. Este guia demonstra como usar essas interfaces por meio de exemplos práticos.

## Visão geral do hardware

### Frente do XIAO CH32X035

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### Verso do XIAO CH32X035

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## Digital

O Seeed Studio XIAO CH32X035 oferece entrada e saída digital de D0 a D10. Estes exemplos usam D0 para piscar um Grove LED e D1 para ler o botão USER da Expansion Base for XIAO.

### Preparação do hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>Grove LED</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-09bazaar939479_1040300054.jpg" alt="Grove LED" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Red-LED.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Encaixe o Seeed Studio XIAO CH32X035 na Grove Base for XIAO.
- Conecte o Grove LED a **A0/D0**.

<div style={{textAlign:'center'}}>{/* Image: grove-led-wiring.png. Grove LED connected to the A0/D0 Grove socket. */}</div>

### Implementação do software

Use o sketch a seguir para piscar o Grove LED em D0.

**Etapa 1.** Copie o sketch para o Arduino IDE.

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

**Etapa 2.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de envio com R](/pt-br/xiao-ch32x035-getting-started#envio-com-botão-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

O LED externo acende por cerca de 500 ms e apaga por cerca de 500 ms.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-01-grove-led-blink.gif" alt="Grove LED blinking" style={{width:480, height:'auto'}}/></div>

<!-- ### Preparação do hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Encaixe o Seeed Studio XIAO CH32X035 na Seeed Studio Expansion Base for XIAO. Seu botão **USER**, ativo em nível baixo, está conectado a D1.

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button.png. XIAO mounted on the Expansion Base for XIAO with the USER button and XIAO green LED labeled. */}</div>

### Implementação do software

Use o sketch a seguir para ler o botão USER da base em D1.

**Etapa 1.** Copie o sketch para o Arduino IDE.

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

**Etapa 2.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de envio com R](/pt-br/xiao-ch32x035-getting-started#envio-com-botão-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

Mantenha o botão **USER** da Expansion Base for XIAO pressionado para acender o LED verde de usuário do XIAO. Solte-o para apagar o LED.

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button-result.png. Green user LED lit while the Expansion Base for XIAO USER button is held. */}</div> -->

## Digital como PWM

A Seeed Studio Expansion Base for XIAO possui um buzzer em D3. Pressione seu botão USER para reproduzir um tom.

### Preparação do hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Monte o Seeed Studio XIAO CH32X035 na Seeed Studio Expansion Base for XIAO. O botão **USER** usa D1 e o buzzer passivo usa D3.

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-location.png. Expansion Base for XIAO USER button and onboard buzzer locations. */}</div>

### Implementação do software

**Etapa 1.** Copie o sketch para o Arduino IDE.

<details>
<summary>Sketch do Arduino</summary>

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

**Etapa 2.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de upload com R](/pt-br/xiao-ch32x035-getting-started#upload-com-botão-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

Pressione e solte **USER** repetidamente. O buzzer soa enquanto você mantém o botão pressionado e para quando você o solta.

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-result.gif. Show the USER button being pressed and released. */}</div>

## Analógico

O Seeed Studio XIAO CH32X035 disponibiliza A0 a A3 para entrada analógica externa. O exemplo lê A0 e exibe o valor do ADC de 12 bits no Monitor Serial.

### Preparação do hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Base Grove para XIAO</th><th>Sensor de ângulo rotativo Grove</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/rotary.jpg" alt="Grove Rotary Angle Sensor" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Monte o Seeed Studio XIAO CH32X035 na base Grove para XIAO.
- Conecte o sensor de ângulo rotativo a **A0/D0**.

<div style={{textAlign:'center'}}>{/* Image: rotary-a0-wiring.png. Rotary angle sensor plugged into the A0/D0 Grove socket. */}</div>

### Implementação do software

**Etapa 1.** Copie o sketch para o Arduino IDE.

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

**Etapa 2.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de upload com R](/pt-br/xiao-ch32x035-getting-started#upload-com-botão-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**Em seguida,** abra o Monitor Serial a **115200**.

Gire o botão e observe a mudança nas leituras brutas de 12 bits. As leituras variam de **0 a 4095** conforme você gira o botão.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-02-analog-input-result.png" alt="Analog input bench test" style={{width:600, height:'auto'}}/></div>

## UART

Use `Serial` para visualizar a saída no Monitor Serial USB. `Serial1` usa USART1 em **D6/TX** e **D7/RX**.

### Preparação do hardware

Use um adaptador USB para UART com **lógica de 3,3 V**.

<div class="table-center">
  <table align="center">
    <tr><th>Adaptador USB para UART</th><th>Seeed Studio XIAO CH32X035</th></tr>
    <tr><td>GND</td><td>GND</td></tr>
    <tr><td>TX</td><td>D7/RX</td></tr>
    <tr><td>RX</td><td>D6/TX</td></tr>
    <tr><td>VCC</td><td>Deixe desconectado. Alimente o XIAO via USB-C.</td></tr>
  </table>
</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-connections.png. Center a pin-to-pin diagram showing adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND. */}</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-wiring.png. Adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND, with VCC disconnected and the XIAO powered over USB-C. */}</div>

### Implementação do software

**Etapa 1.** Copie o sketch para o Arduino IDE.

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

**Etapa 2.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de upload com R](/pt-br/xiao-ch32x035-getting-started#upload-com-botão-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**Etapa 3.** Primeiro, alimente o XIAO via USB-C e, em seguida, conecte o adaptador USB para UART ao computador.

**Etapa 4.** Abra o Monitor Serial do Arduino a **115200** e envie uma mensagem pelo adaptador USB para UART.

O Monitor Serial do Arduino exibe a mensagem enviada pelo adaptador USB para UART.

:::warning

Com o USB CDC ativado, o XIAO aparece como uma porta serial USB (uma porta COM no Windows) quando o sketch é executado e chama `Serial.begin(...)`. Selecione essa porta no Arduino IDE para visualizar a saída no **Serial Monitor**.

**Atenção: a porta serial USB não pode ser usada como porta de upload.** Para enviar um sketch, siga as [etapas de upload com o botão R](/pt-br/xiao-ch32x035-getting-started#upload-com-botão-r).

:::

<div style={{textAlign:'center'}}>{/* Image: uart-receive-result.png. Adapter terminal sending CH32 hello and XIAO Serial Monitor showing the received line. */}</div>

## I²C

O barramento I²C padrão usa D4 para SDA e D5 para SCL. O OLED e o RTC da base de expansão para XIAO usam esse barramento compartilhado.

### Preparação do hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Base de expansão Seeed Studio para XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Monte o Seeed Studio XIAO CH32X035 na base de expansão Seeed Studio para XIAO. O OLED e o PCF8563 compartilham o mesmo barramento I²C.

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-wiring.png. Center a photo of the Seeed Studio XIAO CH32X035 mounted on the expansion base. */}</div>

### Implementação do software

#### Exibir texto no OLED

**Etapa 1.** No Arduino IDE, abra o **Library Manager** e instale a versão mais recente de cada biblioteca abaixo.

- **U8g2**

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry in Arduino IDE Library Manager. */}</div>

Você também pode baixar o ZIP da versão mais recente pelos links abaixo. No Arduino IDE, selecione **Sketch > Include Library > Add .ZIP Library...** e escolha o ZIP baixado.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Baixar o código</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Passo 2.** Copie o sketch para o Arduino IDE.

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

**Passo 3.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de upload com R](/pt-br/xiao-ch32x035-getting-started#upload-com-botão-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

A tela exibe `CH32 hello world` em uma linha, com a orientação correta.

<div style={{textAlign:'center'}}>{/* Image: expansion-oled-result.png. OLED showing CH32 hello world in the correct orientation. */}</div>

#### Exibir a hora do RTC no OLED

**Passo 1.** Instale a versão mais recente da **U8g2** no **Library Manager** do Arduino IDE e, em seguida, instale a **PCF8563** a partir do ZIP abaixo usando **Sketch > Include Library > Add .ZIP Library...**.

Você também pode instalar a U8g2 a partir do ZIP seguindo o [guia de instalação de bibliotecas do Arduino](https://wiki.seeedstudio.com/pt-br/How_to_install_Arduino_Library/).

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Baixar U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Bill2462/PCF8563-Arduino-Library/archive/a8873df0cb853346aff47680160c9805399bc6e4.zip" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Baixar PCF8563</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Passo 2.** Copie o sketch para o Arduino IDE.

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

**Passo 3.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de upload com R](/pt-br/xiao-ch32x035-getting-started#upload-com-botão-r).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

- **Primeira linha:** `CH32 hello world`.
- **Segunda linha:** A hora do RTC começa em `12:00:00` e avança a cada segundo.

:::note Hora inicial
Para alterar a hora inicial, edite `setHour()`, `setMinut()` e `setSecond()`. O sketch define a hora inicial a cada inicialização.
:::

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-result.png. OLED retaining CH32 hello world with HH:MM:SS underneath. */}</div>

## SPI

O slot microSD da Expansion Base for XIAO usa o barramento SPI do XIAO e D2 como seleção de chip.

### Preparação do hardware

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Encaixe o Seeed Studio XIAO CH32X035 na Seeed Studio Expansion Base for XIAO.
- Insira um cartão microSD FAT16 ou FAT32. Este exemplo foi testado com um cartão **FAT32 de 8 GB**.
- O slot usa **D2/CS**, **D8/SCK**, **D9/MISO** e **D10/MOSI**.

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-slot.png. Back of the Expansion Base for XIAO with the microSD slot and insertion orientation visible. */}</div>

### Implementação do software

**Passo 1.** No **Library Manager** do Arduino IDE, instale as versões mais recentes da **SdFat**, de Bill Greiman, e da **U8g2**.

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-sdfat.png. Show the SdFat entry by Bill Greiman. */}</div>

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry. */}</div>

Você também pode baixar os arquivos ZIP abaixo e instalá-los usando **Sketch > Include Library > Add .ZIP Library...** no Arduino IDE.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/greiman/SdFat/releases/latest" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Baixar SdFat</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Baixar U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-0.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Etapa 2.** Copie o sketch para o Arduino IDE.

<details>
<summary>Sketch do Arduino</summary>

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

**Etapa 3.** Mantenha **R** pressionado enquanto conecta o USB-C para ligar o dispositivo ou mantenha **R** pressionado por cerca de 2 segundos enquanto um sketch compatível com esse recurso estiver em execução. Quando **XIAO035BOOT** aparecer, clique em **Upload** no Arduino IDE. Consulte [Entrar no modo de envio com R](/pt-br/xiao-ch32x035-getting-started#envio-com-botão-R).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**Em seguida,** abra o Serial Monitor a **115200**.

- **OLED:** leitura/gravação do microSD, CH32-01.TXT e APROVADO.
- **Serial Monitor:** leitura/gravação do microSD: APROVADO.
- **Se o arquivo existir:** O sketch exibe Arquivo existente e preserva o arquivo existente.

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-result.png. OLED showing microSD R/W, CH32-01.TXT, and PASS. */}</div>

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
