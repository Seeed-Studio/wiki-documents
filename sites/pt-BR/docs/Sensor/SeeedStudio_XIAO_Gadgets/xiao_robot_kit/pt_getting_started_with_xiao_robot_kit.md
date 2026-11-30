---
description: Introdução ao XIAO Robot Kit — configuração passo a passo, exemplos com botão, IMU, servo e motor com encoder.
title: Introdução ao XIAO Robot Kit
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
url: https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/
---

# Introdução ao XIAO Robot Kit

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
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7054" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Adquira agora 🖱️</font></span></strong></a></div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7055" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Adquira agora 🖱️</font></span></strong></a></div></td>
  </tr>
</table>
</div>

## Introdução

O XIAO Robot Kit é um kit modular de desenvolvimento em robótica construído em torno do **Seeed Studio XIAO ESP32-S3 Plus**. A placa base já contém a eletrônica de um pequeno robô móvel: um controlador ESP32-S3 com Wi-Fi e Bluetooth LE, dois motores de engrenagem N20 com encoders em quadratura, quatro canais para servos, uma IMU de 6 eixos e gerenciamento de bateria. O kit adiciona dois servos Feetech FT1190M com engrenagens metálicas e conectores Grove para o que você conectar depois. O corpo fica por sua conta para projetar e imprimir — o hardware de movimento já está na placa.

### Especificações

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>Componente</th><th>Especificação</th><th>Detalhes</th></tr>
  </thead>
  <tbody>
    <tr><td rowspan="22"><strong>XIAO Robot Board</strong></td><td>Controlador principal</td><td>Seeed Studio XIAO ESP32-S3 Plus</td></tr>
    <tr><td>Processador</td><td>ESP32-S3R8, processador Xtensa LX7 Dual-Core 32 bits, até 240 MHz</td></tr>
    <tr><td>PSRAM</td><td>8 MB</td></tr>
    <tr><td>Flash</td><td>16 MB</td></tr>
    <tr><td>Conectividade sem fio</td><td>Wi-Fi 2,4 GHz (802.11 b/g/n), Bluetooth LE 5.0</td></tr>
    <tr><td>Drivers de motor</td><td>2 × drivers H-Bridge GC9112</td></tr>
    <tr><td>Canais de motor DC</td><td>2 × canais independentes de motor DC 5V</td></tr>
    <tr><td>Interfaces de motor</td><td>2 × portas padrão de motor DC de 2 pinos<br />2 × portas de motor com encoder de 6 pinos</td></tr>
    <tr><td>Feedback de encoder</td><td>2 × interfaces de encoder em quadratura (A/B, lógica 3,3V)</td></tr>
    <tr><td>Interfaces de servo PWM</td><td>4 × portas de servo PWM (alimentação 5V, sinal 3,3V)</td></tr>
    <tr><td>IMU onboard</td><td>LSM6DS3TR-C IMU de 6 eixos (acelerômetro de 3 eixos + giroscópio de 3 eixos)</td></tr>
    <tr><td>Expansão Grove</td><td>2 × I²C<br />1 × UART<br />1 × RGB</td></tr>
    <tr><td>Interfaces USB</td><td>2 × USB-C (placa principal e XIAO)</td></tr>
    <tr><td>Entrada de alimentação</td><td>USB-C 5V / bateria LiPo 7,4V (2S)</td></tr>
    <tr><td>Conector de bateria</td><td>JST-PH 2.0, 2 pinos</td></tr>
    <tr><td>Carregamento de bateria</td><td>Carregamento de bateria onboard via USB-C principal</td></tr>
    <tr><td>Gerenciamento de energia</td><td>Conversão DC-DC integrada e gerenciamento de fonte de alimentação</td></tr>
    <tr><td>Interruptor de energia</td><td>1 × chave deslizante ON/OFF</td></tr>
    <tr><td>Botões onboard</td><td>1 × botão de usuário<br />1 × botão de reset</td></tr>
    <tr><td>Indicadores de status</td><td>1 × LED de alimentação<br />1 × LED de carregamento</td></tr>
    <tr><td>Ambiente de desenvolvimento</td><td>Arduino / ESP-IDF</td></tr>
    <tr><td>Dimensões</td><td>65 × 72 × 10 mm</td></tr>
    <tr><td rowspan="11"><strong>Motores com encoder N20</strong></td><td>Tipo de motor</td><td>Motor DC escovado com engrenagem e encoder em quadratura</td></tr>
    <tr><td>Tensão de operação</td><td>2,5–5,5 V DC</td></tr>
    <tr><td>Relação de engrenagem</td><td>101:1</td></tr>
    <tr><td>Velocidade em vazio</td><td>170 RPM ±10%</td></tr>
    <tr><td>Corrente em vazio</td><td>≤90 mA</td></tr>
    <tr><td>Torque de travamento</td><td>0,4 kgf·cm</td></tr>
    <tr><td>Corrente de travamento</td><td>≤1,3 A</td></tr>
    <tr><td>Tensão de partida</td><td>≤2,0 V</td></tr>
    <tr><td>Eixo de saída</td><td>Eixo em D Ø3 mm, comprimento 8 mm</td></tr>
    <tr><td>Conexão</td><td>Cabo de motor e encoder de 6 pinos</td></tr>
    <tr><td>Peso</td><td>Aprox. 14,8 g</td></tr>
    <tr><td rowspan="16"><strong>Servos Feetech FT1190M</strong></td><td>Modelo</td><td>FT1190M customizado (FT-1190-C016)</td></tr>
    <tr><td>Motor e engrenagens</td><td>Motor coreless, engrenagens metálicas</td></tr>
    <tr><td>Tensão de entrada</td><td>3,3–7,4 V DC</td></tr>
    <tr><td>Método de controle</td><td>PWM</td></tr>
    <tr><td>Faixa de largura de pulso</td><td>500–2500 μs</td></tr>
    <tr><td>Posição neutra</td><td>1500 μs</td></tr>
    <tr><td>Torque de travamento</td><td>2,8 kgf·cm @ 4,8V; 3,5 kgf·cm @ 6V</td></tr>
    <tr><td>Torque nominal</td><td>0,9 kgf·cm @ 4,8V; 1,15 kgf·cm @ 6V</td></tr>
    <tr><td>Velocidade em vazio</td><td>0,125 s/60° @ 4,8V; 0,10 s/60° @ 6V</td></tr>
    <tr><td>Corrente em vazio</td><td>≤150 mA @ 4,8V; ≤170 mA @ 6V</td></tr>
    <tr><td>Corrente nominal</td><td>250 mA @ 4,8V; 300 mA @ 6V</td></tr>
    <tr><td>Corrente de travamento</td><td>900 mA @ 4,8V; 1100 mA @ 6V</td></tr>
    <tr><td>Conector</td><td>PHR-4P (Sinal / NC / VCC / GND)</td></tr>
    <tr><td>Comprimento do cabo</td><td>150 ± 5 mm</td></tr>
    <tr><td>Dimensões</td><td>23,2 × 12,1 × 25,25 mm</td></tr>
    <tr><td>Peso</td><td>13 ± 2 g</td></tr>
    <tr><td rowspan="2"><strong>Rodas</strong></td><td>Rodas de tração</td><td>Ø34 × 6,5 mm, montagem em eixo D de 3 mm</td></tr>
    <tr><td>Rodízios de esfera</td><td>25 × 25 × 13 mm (C × L × A), com esfera de aço</td></tr>
  </tbody>
</table>

> **Nota:** As portas de servo na XIAO Robot Board fornecem alimentação de 5V. O desempenho de motores e servos varia dependendo da tensão de alimentação e da carga mecânica.

### Recursos

- **Controlador de robô tudo-em-um**

- **Movimente-se com feedback. Aja com liberdade.**

- **Sinta mais. Construa mais.**

- **Alimente seu robô do seu jeito.**

- **Conectado por design**

- **Do código ao movimento**

<div style={{display:'flex', justifyContent:'space-between', alignItems:'center', width:'90%', marginLeft:'5%'}}>
  <div style={{flex:1}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/all_in_one_robot_controller.png" style={{width:'100%', height:'auto'}}/></div>
  <div style={{flex:1}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/one_kit_endless_creations.png" style={{width:'100%', height:'auto'}}/></div>
</div>

## Visão geral do hardware

### XIAO Robot Board

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/XIAO_Robot_Board_Overview_all_annotated_261126.png" style={{width:700, height:'auto'}}/></div>

Conectores de motor e servo, a IMU, as duas portas USB-C, o interruptor de alimentação e o conector de bateria ficam todos nesta placa. As seções posteriores usam os mesmos nomes.

:::tip
Motores e servos consomem uma corrente elevada. A porta USB de um computador sozinha pode ser fraca demais, portanto alimente o kit pelo **conector de bateria** para os Exemplos 3 e 4.
:::

### Mapeamento de pinos dos periféricos onboard

O módulo **XIAO ESP32-S3 Plus** forma o núcleo do kit. A tabela abaixo mapeia cada função de hardware onboard para seu pino dedicado.

:::caution `Dxx` is a silkscreen marking, not a GPIO number
A marcação `Dxx` **não** é um número de GPIO. Por exemplo, `D11` corresponde a `GPIO38`.
:::

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>Função</th><th>Pino</th><th>GPIO</th><th>Observação</th></tr>
  </thead>
  <tbody>
    <tr><td>SERVO3</td><td>D0</td><td>GPIO1</td><td>Servo 3</td></tr>
    <tr><td>M1 PWM1</td><td>D1</td><td>GPIO2</td><td>Acionamento do motor 1</td></tr>
    <tr><td>M1 PWM2</td><td>D2</td><td>GPIO3</td><td>Acionamento do motor 1</td></tr>
    <tr><td>M1 Encoder A</td><td>D3</td><td>GPIO4</td><td>Encoder A do motor 1</td></tr>
    <tr><td>I²C SDA</td><td>D4</td><td>GPIO5</td><td>IMU onboard</td></tr>
    <tr><td>I²C SCL</td><td>D5</td><td>GPIO6</td><td>IMU onboard</td></tr>
    <tr><td>UART TX</td><td>D6</td><td>GPIO43</td><td>Grove UART TX</td></tr>
    <tr><td>UART RX</td><td>D7</td><td>GPIO44</td><td>Grove UART RX</td></tr>
    <tr><td>SERVO4</td><td>D8</td><td>GPIO7</td><td>Servo 4</td></tr>
    <tr><td>SERVO2</td><td>D9</td><td>GPIO8</td><td>Servo 2</td></tr>
    <tr><td>M2 Encoder B</td><td>D10</td><td>GPIO9</td><td>Encoder B do motor 2</td></tr>
    <tr><td>KEY</td><td>D11</td><td>GPIO38</td><td>Botão de usuário</td></tr>
    <tr><td>IMU Heater PWM</td><td>D12</td><td>GPIO39</td><td>Aciona o resistor de aquecimento ao lado da IMU</td></tr>
    <tr><td>RGB</td><td>D13</td><td>GPIO40</td><td>Grove RGB / Digital</td></tr>
    <tr><td>M1 Encoder B</td><td>D14</td><td>GPIO41</td><td>Encoder B do motor 1</td></tr>
    <tr><td>SERVO1</td><td>D15</td><td>GPIO42</td><td>Servo 1</td></tr>
    <tr><td>ADC</td><td>D16</td><td>GPIO10</td><td>ADC onboard</td></tr>
    <tr><td>M2 Encoder A</td><td>D17</td><td>GPIO13</td><td>Encoder A do motor 2</td></tr>
    <tr><td>M2 PWM2</td><td>D18</td><td>GPIO12</td><td>Acionamento do motor 2</td></tr>
    <tr><td>M2 PWM1</td><td>D19</td><td>GPIO11</td><td>Acionamento do motor 2</td></tr>
  </tbody>
</table>

## Primeiros passos

### Preparação de hardware

**Passo 1. Conectar ao computador**

##### Método 1

Use um **cabo de dados USB-C** para conectar a porta USB-C no **XIAO ESP32-S3 Plus** ao seu computador e, em seguida, alimente a porta USB-C / bateria inferior do kit a partir de uma fonte de alimentação separada, como um power bank ou uma bateria.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/demo_hardware_connection1.png" style={{width:700, height:'auto'}}/></div>

##### Método 2

Use um **cabo de dados USB-C** para conectar o kit ao seu computador pela porta USB-C inferior, deixando a porta USB-C no **XIAO ESP32-S3 Plus** desconectada. Deslize a chave de energia para **ON**. Observação: este método exige que a porta USB-C do computador esteja ligada a um dock ou hub autoalimentado, para que a corrente de alimentação seja suficiente.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/demo_hardware_connection2.png" style={{width:700, height:'auto'}}/></div>

:::caution Use um cabo de dados
Um cabo apenas de carregamento aparece sem porta COM, ou o dispositivo não responde de forma alguma — troque primeiro por um cabo de dados.
:::

### Preparação de software

Nunca usou um **XIAO ESP32-S3 Plus**, ou a Arduino IDE, antes? Pare aqui e leia primeiro o [guia de introdução](https://wiki.seeedstudio.com/pt-br/xiao_esp32s3_getting_started/) da placa. Ele explica como instalar a Arduino IDE, adicionar o pacote de placas ESP32 e selecionar **XIAO_ESP32S3_PLUS** com a porta correta.

Volte quando **Tools > Port** listar sua placa. Todo exemplo nesta página é enviado da mesma forma.

## Exemplo 1: Botão + Impressão Serial Hello World

O "hello world" do kit, e a prova mais rápida de que a cadeia de ferramentas funciona: ele imprime `hello world N` uma vez por segundo e conta os pressionamentos do botão **KEY** integrado. Não há nada para conectar.

`setup()` abre a porta serial e coloca o pino do KEY em `INPUT_PULLUP`, então o pino lê `HIGH` em repouso e `LOW` apenas enquanto o botão é mantido pressionado. `loop()` nunca chama `delay(1000)`: ele compara `millis()` com o próximo prazo, de modo que a impressão e a verificação do botão continuam rodando lado a lado. Um novo nível só é contado depois de permanecer estável por 10 ms, o que transforma um pressionamento físico em uma linha de saída.

**Etapa 1. Crie o sketch**

Na Arduino IDE, abra **File > New Sketch**, apague o código de modelo e cole o sketch abaixo:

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

**Etapa 2. Envie o sketch**

Confirme que **Tools > Board** está em `XIAO_ESP32S3_PLUS` e que **Tools > Port** mostra sua placa, então clique em **Upload** (→).

**Etapa 3. Observe o resultado**

Abra o **Serial Monitor** (ícone de lupa, canto superior direito) e defina a taxa de baud para **115200**. Você deve ver uma linha `hello world N` por segundo. Agora pressione o botão **KEY** integrado algumas vezes — cada pressionamento acrescenta uma linha `button pressed = N`:

```
01 button + hello world
press the on-board key to count
hello world 1
hello world 2
button pressed = 1
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example1_button_demo.gif" style={{width:700, height:'auto'}}/></div>

Agora olhe para o **Serial Monitor** — a mesma execução se parece com isto:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example1_button_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip
Se o Serial Monitor permanecer vazio ou imprimir texto ilegível, verifique a porta selecionada e a configuração de 115200 baud — veja [FAQs](#faqs).
:::

## Exemplo 2: Dados Brutos do IMU de 6 Eixos + Temperatura

Lê o IMU de 6 eixos **LSM6DS3TR-C** integrado via I2C e imprime todos os sete canais a 20 Hz: aceleração em `g`, taxa angular em `dps` e a temperatura do chip em `°C`.

O chip fica no barramento de dois fios em `D4`/`D5`, então o sketch precisa apenas de três pequenos auxiliares: `wr()` grava um registrador, `rd()` lê bytes sequenciais dele, e `i16()` junta dois bytes little-endian em uma amostra assinada de 16 bits. `setup()` lê `WHO_AM_I` primeiro — uma resposta errada significa um problema no barramento, e o sketch para com `IMU init failed` em vez de transmitir zeros para sempre — depois define a taxa de saída e a faixa de escala completa. Cada loop lê temperatura, giroscópio e acelerômetro em um único bloco de 14 bytes e escala as contagens com a sensibilidade que essas configurações implicam.

**Etapa 1. Crie o sketch**

Crie um novo sketch (**File > New Sketch**) e cole o código completo abaixo:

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

**Etapa 2. Envie o sketch**

Envie como no Exemplo 1. Na inicialização o sketch verifica o registrador `WHO_AM_I` do IMU e imprime `IMU init failed` se o chip não responder — caso contrário você verá `IMU ready`.

**Etapa 3. Observe o resultado**

Com a placa deitada na mesa, o Serial Monitor mostra um fluxo constante a 20 Hz. Faça estas verificações:

- **Plana e parada**: `az ≈ 1.0` (a gravidade aponta para baixo), `ax ≈ ay ≈ 0`, todos os três eixos do giroscópio próximos de `0`.
- **Incline a placa**: `ax`/`ay` mudam conforme você a gira — eles medem a direção da gravidade.
- **Chacoalhe a placa**: as leituras do giroscópio apresentam picos com o movimento.

```
IMU ready  (ax/ay/az in g, gx/gy/gz in dps, t in C)
ax= 0.012 ay= 0.008 az= 0.995 gx=   0.12 gy=  -0.03 gz=   0.05 t=25.31 C
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example2_imu_demo.gif" style={{width:700, height:'auto'}}/></div>

Agora observe o **Serial Monitor** — a mesma execução se parece com isto:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example2_imu_data.gif" style={{width:700, height:'auto'}}/></div>

## Exemplo 3: Exemplo mínimo de servo

Aciona um servo de posição em **SERVO1** com um sinal PWM de 50 Hz cujo tempo de pulso varia entre 500 µs e 2500 µs — um ciclo completo a cada 4 s.

Um servo de hobby não recebe um ângulo, ele recebe uma largura de pulso. `servoPulseUs()` transforma uma posição entre -1.0 e +1.0 em 500–2500 µs e limita qualquer coisa fora desse intervalo, e `servoWrite()` converte a largura de pulso no ciclo de trabalho que o periférico LEDC precisa, com resolução de 14 bits em um período de 20 ms. `loop()` fornece o `sinf()` do tempo decorrido, de modo que o braço se mova suavemente em vez de dar saltos.

### Configuração de hardware

Basta conectar o servo incluído e seu cabo ao conector **SERVO1** na placa.

**Passo 1. Crie o sketch**

Crie um novo sketch e cole o código completo abaixo:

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

**Passo 2. Envie o sketch**

Envie como antes. Na inicialização, o servo é comandado para o centro (`normPos = 0`, 1500 µs) antes que a varredura comece.

**Passo 3. Observe o resultado**

Após ligar, o braço se move primeiro para o centro e então começa a varrer. O Serial Monitor imprime uma linha a cada 100 ms: `normPos=` é a posição comandada entre -1.00 e 1.00, `us=` é a largura de pulso correspondente em microssegundos. Observe o braço e os números juntos — eles sobem e descem em sincronia, como nas duas figuras abaixo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example3_servo_demo.gif" style={{width:700, height:'auto'}}/></div>

Agora observe o **Serial Monitor** — a mesma execução se parece com isto:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example3_servo_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip Calibrando as larguras de pulso
As três macros `SERVO_PULSE_MIN / CENTER / MAX` mapeiam uma posição normalizada para uma largura de pulso. Se o seu servo vibrar nas extremidades do curso, reduza `MIN`/`MAX` — os limites mecânicos diferem entre modelos de servo e dependem da ligação mecânica.
:::

## Exemplo 4: Exemplo mínimo de motor com encoder

Gira o motor de engrenagens **M1** com um ciclo de trabalho em forma de seno e lê seu encoder em quadratura, para que o Serial Monitor possa imprimir o ciclo de trabalho comandado, a contagem do encoder e a velocidade medida.

`motorSet()` recebe de -100 a +100 e coloca a magnitude em um dos dois pinos de direção. O encoder é decodificado em uma interrupção: `onEncoderChange()` lê ambos os canais e soma -1, 0 ou +1 a partir de uma tabela de quadratura de 16 entradas, enquanto `readEnc()` copia o total com as interrupções desativadas para que uma leitura de 32 bits não seja corrompida. A velocidade vem das contagens obtidas entre duas impressões, divididas pelos 4848 pulsos que uma volta completa da roda produz.

### Configuração de hardware

Basta conectar o motor incluído e seu cabo ao **conector do motor com encoder**.

**Passo 1. Crie o sketch**

Crie um novo sketch e cole o código completo abaixo:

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

**Passo 2. Faça o upload do sketch**

Envie como antes. O motor permanece parado até que o primeiro quarto de subida da onda senoidal aumente o duty cycle.

**Passo 3. Observe o resultado**

A roda acelera, para e depois inverte o sentido, em sincronia com a senoide. O Serial Monitor imprime uma linha a cada 200 ms: `duty=` é o valor comandado, `count=` o total do encoder, `rpm=` a velocidade calculada a partir dele. `count` sobe e desce conforme a roda gira nos dois sentidos; `rpm` muda de sinal junto com `duty`. Compare com as duas figuras abaixo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example4_motor_demo.gif" style={{width:700, height:'auto'}}/></div>

Agora olhe o **Serial Monitor** — a mesma execução fica assim:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example4_motor_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip Counts per revolution
`kCountsPerRev = 4848` = 12 PPR × 4 (decodificação em quadratura ×4) × 101 (relação de engrenagem). Se você trocar o motor com engrenagem, atualize esta constante para que a leitura de rpm continue correta.
:::

## Exemplo 5: Um telefone também pode ser um robô {#example-5-robot-phone}

O **Honor Robot Phone** é o cérebro de IA. O **XIAO Robot Kit** é o corpo. Juntos, eles formam um rover co-branded: o telefone decide, o kit se move.

No lançamento do Honor Robot Phone em Guangzhou em 12 de agosto, o rover acenou, dançou, dirigiu e estacionou no palco. O design é aberto, então você pode reproduzi-lo, remixá-lo e levá-lo além.

O que conecta os dois é o conjunto de comandos Bluetooth. O telefone transforma uma frase falada em comandos de firmware e os envia por uma característica — os mesmos comandos que o shell `robot>` aceita, então nada precisa ser regravado para um novo comportamento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_honor_robot_phone_demo.gif" style={{width:1000, height:'auto'}}/></div>

Para a história completa, leia o post da Seeed Studio: **[Seeed Studio put the Honor Robot Phone in motion](https://x.com/seeedstudio/status/2089915461253402929)**.

### Como usar

1. Na placa, grave `examples/xiao_robot_kit_ble_skill/` como está — um projeto ESP-IDF; [Application, Application 2](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_application/#app-2-ble) cobre a instalação, o alvo e o flash.
2. No telefone, instale a skill base na loja de agentes YOYO — pesquise a palavra-chave em chinês **机甲小车**. O carrinho responde assim que estiver conectado, e nenhuma conta de desenvolvedor é necessária para esta parte.
3. Fale com o YOYO como você falaria com uma pessoa: "cheer up", "happy dance". Ele deduz a intenção sozinho e o carrinho começa a se mover.

Para publicar uma versão sua, faça login na [plataforma de desenvolvedores Honor](https://developer.honor.com/) e abra **Management Center → Ecosystem Services → Agent Services**. Depois, em **My Skills → Import Skill**, envie o ZIP e revise e publique com **Private Release**.

:::note
Os nomes de menu e o recurso de Bluetooth seguem o próprio guia da Honor — consulte [o guia de integração de skills](https://developer.honor.com/cn/doc/guides/101776) quando algum rótulo tiver mudado.
:::

## FAQs

### P1: Nenhuma porta COM aparece depois que conecto a placa

R: Você provavelmente está usando um cabo USB apenas para carregamento — troque por um cabo de dados. Se a porta ainda não aparecer, tente outra porta USB no PC.

### P2: O upload falha e o console continua repetindo `Connecting.....`

R: Mantenha pressionado o botão **BOOT** no XIAO, toque em **RST**, solte **BOOT** para forçar a placa a entrar no modo bootloader e então inicie o upload novamente.

### P3: O Serial Monitor imprime caracteres ilegíveis

R: Os exemplos rodam a **115200** baud — certifique-se de que a taxa de baud selecionada no canto inferior direito do Serial Monitor corresponda.

### P4: O servo ou motor dá trancos e a placa reinicia

R: O barramento Motor_5V fica sem energia quando se usa apenas a alimentação USB. Use uma bateria de lítio no conector de bateria ou uma fonte externa de 5 V — veja a observação sobre alimentação em Hardware Overview.

### P5: O Exemplo 4 imprime `rpm=0.0` mesmo que a roda esteja girando

R: Certifique-se de que o cabo esteja totalmente inserido no soquete e travado. Se `rpm` ainda permanecer em 0, troque por um motor que nunca tenha sido derrubado ou batido — um encoder danificado dentro do motor para de reportar.

## Recursos {#resources}

**Projeto de hardware**
- **📄[Schematic]** [XIAO Robot Board V1.0 Schematic](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Board_V1_0_SCH_261111.pdf)
- **🗃️[PCB Design Files]**
  - [XIAO Robot Board V1.0 KiCad Project](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Board_V1_0_KICAD_261111.zip)
- **📄[Datasheet]** [N20 Encoder Motor with Cable Harness Spec (5 V / 170 RPM)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/HR-N20-1218-5V-170-101_Encoder_Motor_with_Cable_Spec_261111.pdf)
- **📄[Datasheet]** [FT-1190-C016 Digital Servo Spec (6 V / 3.5 kg·cm)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/FT-1190-C016_Servo_6V_1.8kgcm_Spec_261111.pdf)
<!-- - **[PDF]** [HD-N20 Encoder Motor Datasheet (6 V / 270 RPM, short shaft)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/HD_N20_Encoder_Motor_1218_ShortShaft_6V_270RPM_Datasheet_261111.pdf) -->

**Projeto mecânico**
- **📄[3D Model]** [XIAO Robot Kit 3D Print Files (0924 optimized version)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Kit_3D_Print_Files_0924_Optimized.stp)
