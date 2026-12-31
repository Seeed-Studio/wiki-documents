---
description: "Placa de display ePaper XIAO EE04 equipada com XIAO ESP32-S3 Plus, compatível com painéis ePaper FPC de 24 e 50 pinos, com carregamento de bateria Li-Po e 3 botões de usuário."
title: Primeiros passos com a EE04
keywords:
  - epaper
image: https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.webp
slug: /epaper_ee04
sidebar_position: 3
sku: 104990861,100075670,100064541,E25102101
type: gettingstarted
last_update:
  date: 12/30/2026
  author: Nemo
createdAt: '2025-09-25'
updatedAt: '2026-12-30'
url: https://wiki.seeedstudio.com/pt-br/epaper_ee04/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';

# Primeiros passos com a placa de display ePaper XIAO - EE04

<div class="table-center">
<table align="center">
    <tr>
        <th>Placa de display ePaper XIAO EE04</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.jpg" alt="XIAO ePaper Display Board EE04"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## Introdução

Equipada com **XIAO ESP32-S3** Plus, a placa de display EE04 é compatível com displays ePaper de **24 pinos** e **50 pinos**. Ela possui um conector de bateria JST de 2,0 mm com chave liga/desliga, CI de carregamento integrado e vem com um botão de reinicialização e três botões de usuário. É adequada para projetos ePaper de baixo consumo, como sinalização digital, etiquetas eletrônicas e painéis de informação portáteis.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_1.jpg" alt="XIAO ePaper Display Board EE04 with 24-pin and 50-pin ePaper connectors" style={{width:800, height:'auto'}}/></div>

### Características

- **Equipada com XIAO ESP32-S3 Plus:** Funciona imediatamente quando conectada a um display ePaper compatível.
- **Compatibilidade versátil com displays:** Compatível com uma ampla variedade de telas ePaper, com suporte a interfaces de 24 e 50 pinos e alternância fácil por meio de jumpers.
- **Conector BAT com chave:** Facilita a conexão da bateria e integra uma chave, permitindo o gerenciamento eficiente da alimentação e a economia de energia.
- **Botões fáceis de usar:** Inclui 1 botão de reinicialização e 3 botões programáveis pelo usuário, oferecendo flexibilidade para acelerar projetos e personalizar funções.
- **Projeto de baixo consumo**: Adequada para aplicações ePaper alimentadas por bateria, com autonomia típica de 3 meses com carga completa nas configurações padrão.

### Especificações da placa de display ePaper XIAO EE04

<div class="table-center">

| Parâmetro | Descrição |
|-----------|-------------|
| Processador | XIAO ESP32-S3 Plus |
| Conector ePaper | FPC de 24 pinos, 0,5 mm<br />FPC de 50 pinos, 0,5 mm |
| Conector de bateria | JST de 2,0 mm |
| Chave | Liga/desliga da alimentação por bateria |
| Alimentação | - Bateria de lítio de 3,7 V<br />- USB tipo C |
| Botão | - 1x botão de reinicialização<br />- 3x botões de usuário |

</div>

### Guia de seleção de placas ePaper para a EE04

<div class="table-center">

| Produto | Placa de display ePaper EE04 | [Placa de expansão ePaper](https://wiki.seeedstudio.com/pt-br/XIAO-eInk-Expansion-Board/) | [Placa controladora ePaper](https://wiki.seeedstudio.com/pt-br/xiao_eink_expansion_board_v2/) |
|---------|---------------------------|---------------|-----------------|
| Processador | XIAO ESP32-S3 Plus | Série XIAO | Série XIAO |
| Displays ePaper compatíveis | ePaper de 24 pinos<br />ePaper de 50 pinos | ePaper de 24 pinos | ePaper de 24 pinos |
| Conector ePaper | FPC de 24 pinos, 0,5 mm<br />FPC de 50 pinos, 0,5 mm | FPC de 24 pinos, 0,5 mm | FPC de 24 pinos, 0,5 mm |
| Conector de bateria | JST de 2,0 mm | / | JST de 2,0 mm |
| Chave | Liga/desliga da alimentação por bateria | / | Liga/desliga da alimentação por bateria |
| Botão | 1x botão de reinicialização<br />3x botões de usuário | / | / |
| Porta de E/S de expansão | / | conexão de outros controladores | conexão de sensores adicionais |

</div>

### Aplicações

- **Painel de casa inteligente**: Exiba informações em tempo real, como atualizações meteorológicas, eventos do calendário e notificações de vários dispositivos de casa inteligente.
- **Monitoramento de energia**: Exiba dados de consumo de energia de medidores inteligentes, ajudando os moradores a acompanhar e gerenciar o uso de energia com mais eficiência.
- **Alertas de segurança**: Exiba alertas e notificações sobre eventos de segurança, como detecção de movimento ou ativação de sensores de portas e janelas.
- **Display de termostato inteligente**: Exiba os níveis de temperatura e umidade, bem como as configurações de controle do seu termostato inteligente.
- **Porta-retrato digital**: Crie um porta-retrato digital com Wi-Fi que possa exibir imagens da sua rede doméstica inteligente.

## Cuidados com o hardware

:::danger Leia antes de programar o firmware ou conectar a placa de display ePaper XIAO EE04
1. **Nível lógico e alimentação do painel**: Os GPIOs do XIAO ESP32-S3 Plus usam lógica de 3,3 V. A linha de 3,3 V do painel é controlada por `PWR_EN` (**GPIO43**, ativo em nível alto, pull-down de 100K). A Seeed_GFX2 coloca o GPIO43 em nível alto em `display.begin()`; sketches que usam SPI diretamente devem colocar o GPIO43 em nível alto antes de se comunicar com o painel.
2. **Opção de placa obrigatória no Arduino**: selecione **Tools > Board > XIAO ESP32S3 Plus** e **Tools > PSRAM > OPI PSRAM** (opção FQBN `PSRAM=opi`). Compilar sem OPI PSRAM resulta em uma tela em branco.
3. **Botões de usuário**: KEY0 = GPIO2, KEY1 = GPIO3, KEY2 = GPIO5. Todos são ativos em nível baixo, com pull-up externo de 10K e capacitor de 100 nF para eliminação de ruído; configure-os como `INPUT_PULLUP` e coloque os acionamentos em uma fila enquanto o painel é atualizado.
4. **ADC da bateria**: leia `A0` (**GPIO1**) somente enquanto `ADC_EN` (**A5 / GPIO6**) estiver em nível alto; o GPIO6 controla uma chave de carga TPS22916 conectada a um divisor de 10K/10K (proporção 2,0). No ADC de 12 bits, use `(adcValue / 4095.0) * 3.3 * 2.0`.
5. **Jumper**: coloque o jumper no lado correspondente ao conector do painel (24 ou 50 pinos). Uma configuração incorreta do jumper pode deixar a tela em branco ou danificar o painel.
6. **Barramento SPI1 integrado reservado**: a memória flash SPI integrada U5 (ZB25VQ32DSJG) e o chip de fontes U6 (GT30L32S4W) compartilham o barramento SPI1 nos pinos GPIO11 (`SPI1_CLK`), GPIO12 (`SPI1_MISO`), GPIO13 (`SPI1_MOSI`), GPIO39 (`SPI1_CS0`, chip de fontes) e GPIO40 (`SPI1_CS1`, flash). Não reutilize esses pinos. Não atribua GPIO40/GPIO41 ao I2C — os pinos de controle do SY6974B (SY_SCL/SY_SDA/SY_INT) não estão conectados a nenhum GPIO do XIAO no esquema (V1.2 e V1.4).
7. **Tempo de atualização em cores**: um painel Spectra 6 de 7,3 polegadas leva cerca de 30 a 40 s por atualização (medição de aproximadamente 36,5 s). Isso é normal e não indica travamento.
:::

```text title="AI Prompt: Board context for XIAO ePaper Display Board EE04"
You are helping me develop firmware for Seeed Studio XIAO ePaper Display Board EE04.
Key hardware facts:
- MCU / FQBN: XIAO ESP32-S3 Plus; esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Logic level: 3.3 V; panel power enable GPIO43 (PWR_EN) is active high
- Battery ADC: drive GPIO6 (ADC_EN) HIGH, read GPIO1 (A0); formula (adcValue / 4095.0) * 3.3 * 2.0
- User buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP)
- Jumper cap must match the 24-pin or 50-pin panel; required library: Seeed_GFX2 1.0.0
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
Follow these constraints in all wiring advice and code.
Compile with arduino-cli before giving me the final code.
```

## Visão geral do hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/hardwareoview.png" alt="XIAO ePaper Display Board EE04 hardware overview and pinout" style={{width:900, height:'auto'}}/></div>

<div class="table-center">

| Identificação do pino | GPIO | Funções | Observações |
| :--- | :--- | :--- | :--- |
| A0 / D0 | GPIO1 | ADC da bateria (BAT_ADC) | Leia somente enquanto ADC_EN (GPIO6) estiver em nível alto; divisor de 10K/10K, proporção 2,0 |
| D1 / A1 | GPIO2 | Botão de usuário KEY0 | Ativo em nível baixo, pull-up de 10K |
| D2 / A2 | GPIO3 | Botão de usuário KEY1 | Ativo em nível baixo, pull-up de 10K |
| D3 | GPIO4 | Painel ocupado (EDP_BUSY) | Sinal de painel ocupado |
| D4 / A4 | GPIO5 | Botão de usuário KEY2 | Ativo em nível baixo, pull-up de 10K |
| D5 / A5 | GPIO6 | Habilitação do ADC da bateria (ADC_EN) | Ativo em nível alto; controla a chave de carga U17 TPS22916 |
| D6 | GPIO43 | Habilitação da alimentação do painel (PWR_EN) | Ativo em nível alto, pull-down de 100K; controla a linha de 3,3 V do painel |
| D7 | GPIO44 | Seleção do chip SPI do painel (SPI0_CS) | |
| D8 | GPIO7 | Clock SPI do painel (SPI0_CLK) | |
| D9 | GPIO8 | Não conectado ao painel | Sem MISO na EE04 |
| D10 | GPIO9 | Saída de dados SPI do painel (SPI0_MOSI) | |
| D11 | GPIO38 | Reinicialização do painel (EDP_RES) | |
| D12 | GPIO39 | Seleção do chip de fontes integrado (SPI1_CS0) | SPI1 integrado reservado; não reutilize |
| D13 | GPIO40 | Seleção da memória flash SPI integrada (SPI1_CS1) | SPI1 integrado reservado; não reutilize |
| D16 | GPIO10 | Dados/comando do painel (EDP_DC) | |
| D17 | GPIO13 | MOSI do SPI1 integrado (SPI1_MOSI) | Compartilhado pela memória flash U5 e pelo chip de fontes U6; não reutilize |
| D18 | GPIO12 | MISO do SPI1 integrado (SPI1_MISO) | Compartilhado pela memória flash U5 e pelo chip de fontes U6; não reutilize |
| D19 | GPIO11 | Clock do SPI1 integrado (SPI1_CLK) | Compartilhado pela memória flash U5 e pelo chip de fontes U6; não reutilize |
| EN | EN | Botão de reinicialização (SW2) | Conectado ao pino EN do XIAO |

</div>

:::tip

Esta versão da placa de display ePaper XIAO (ESP32-S3) - EE04 não oferece suporte à funcionalidade NFC.

:::

### Displays ePaper compatíveis com a EE04

#### Conector de 24 pinos para a EE04

- [ePaper de 1,54 polegada - Monocromático 200x200](https://www.seeedstudio.com/1-54-Monochrome-ePaper-Display-with-200x200-Pixels-p-5776.html)
- [ePaper de 2,13 polegadas - Monocromático 122x250](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html)
- [ePaper de 2,13 polegadas - Quatro cores 122x250](https://www.seeedstudio.com/2-13-Quadruple-Color-ePaper-Display-with-122x250-Pixels-p-5779.html)
- [ePaper de 2,9 polegadas - Monocromático 296x128](https://www.seeedstudio.com/2-9-Monochrome-ePaper-Display-with-296x128-Pixels-p-5782.html)
- [ePaper de 2,9 polegadas - Monocromático flexível 296x128](https://www.seeedstudio.com/2-9-Flexible-Monochrome-ePaper-Display-with-296x128-Pixels-p-5780.html)
- [ePaper de 2,9 polegadas - Quatro cores 128x296](https://www.seeedstudio.com/2-9-Quadruple-Color-ePaper-Display-with-128x296-Pixels-p-5783.html)
- [ePaper de 4,2 polegadas - Monocromático 400x300](https://www.seeedstudio.com/4-2-Monochrome-ePaper-Display-with-400x300-Pixels-p-5784.html)
- [ePaper de 4,26 polegadas - Monocromático 800x480](https://www.seeedstudio.com/4-26-Monochrome-SPI-ePaper-Display-p-6398.html)
- [ePaper de 5,83 polegadas - Monocromático 648x480](https://www.seeedstudio.com/5-83-Monochrome-ePaper-Display-with-648x480-Pixels-p-5785.html)
- [ePaper de 7,5 polegadas - Monocromático 800x480](https://www.seeedstudio.com/7-5-Monochrome-ePaper-Display-with-800x480-Pixels-p-5788.html)
- [ePaper de 7,5 polegadas - Tricolor 800x480](https://www.seeedstudio.com/7-5-3-Color-SPI-ePaper-Display-p-6399.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/37.png" alt="XIAO ePaper Display Board EE04 24-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>

:::tip
Ao usar a XIAO ePaper Display Board, certifique-se de ajustar o jumper de acordo com o tipo de tela ePaper:

- Para telas ePaper de 24 pinos → ajuste o jumper para 24 pinos

⚠️ Uma configuração incorreta do jumper pode impedir a exibição na tela ePaper ou causar a exibição de conteúdo anormal. Sempre confira a posição do jumper antes de ligar o dispositivo.

:::

#### Conector de 50 pinos para EE04

- [ePaper Spectra6 de 7,3 polegadas](https://www.seeedstudio.com/7-3inch-Six-Color-eInk-ePaper-Display-with-800x480-Pixels-p-6567.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/36.png" alt="XIAO ePaper Display Board EE04 50-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>
:::tip
Ao usar a XIAO ePaper Display Board, certifique-se de ajustar o jumper de acordo com o tipo de tela ePaper:
- Para telas ePaper de 50 pinos → ajuste o jumper para 50 pinos

⚠️ Uma configuração incorreta do jumper pode impedir a exibição na tela ePaper ou causar a exibição de conteúdo anormal. Sempre confira a posição do jumper antes de ligar o dispositivo.

:::

### Botões da XIAO ePaper Display Board EE04

A EE04 é equipada com 1 botão de reinicialização e 3 botões programáveis pelo usuário, oferecendo flexibilidade para interação e personalização do projeto.

<div class="table-center">

| Botão | Identificação do pino | GPIO | Função | Observações |
| :--- | :--- | :--- | :--- | :--- |
| KEY0 | D1 / A1 | GPIO2 | Botão do usuário (programável) | Ativo em nível baixo, pull-up de 10K, debounce de 100 nF |
| KEY1 | D2 / A2 | GPIO3 | Botão do usuário (programável) | Ativo em nível baixo, pull-up de 10K, debounce de 100 nF |
| KEY2 | D4 / A4 | GPIO5 | Botão do usuário (programável) | Ativo em nível baixo, pull-up de 10K, debounce de 100 nF |
| RESET | EN | EN | Botão de reinicialização (SW2) | Conectado ao pino EN do XIAO |

</div>

:::note
Os botões do usuário são programáveis e podem ser configurados para diversas funções, como alternar páginas, selecionar modos ou acionar ações específicas no seu projeto ePaper.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/39.jpg" alt="XIAO ePaper Display Board EE04 user buttons and reset button" style={{width:700, height:'auto'}}/></div>

### Seleção da posição do jumper para EE04

A EE04 é compatível com telas ePaper de 24 e 50 pinos. Use o jumper para selecionar a configuração de pinos correta para sua tela:

- **Modo de 24 pinos**: coloque o jumper no lado de 24 pinos
- **Modo de 50 pinos**: coloque o jumper no lado de 50 pinos

:::caution
Certifique-se de que o jumper esteja posicionado corretamente de acordo com o número de pinos da sua tela ePaper. O posicionamento incorreto do jumper pode causar problemas de exibição ou danificar a tela.
:::

### Conector de bateria na EE04

A placa possui um conector de bateria JST de 2,0 mm com uma chave liga/desliga, permitindo alimentar o dispositivo com uma bateria de lítio de 3,7 V para aplicações portáteis. O CI de carregamento integrado permite carregar a bateria via USB Type-C.

:::note
O carregador integrado é o SY6974B (U12). Nos esquemas V1.2 e V1.4, seus sinais de controle (SY_SCL/SY_SDA/SY_INT, conectados a +3,3 V por resistores de pull-up R113/R137/R61) não estão conectados a nenhum GPIO do XIAO, e o GPIO40 está conectado à memória flash SPI integrada (SPI1_CS1); portanto, não reutilize GPIO40 ou GPIO41 para I2C.
:::

Quando o dispositivo é alimentado por bateria, os fenômenos a seguir são comportamentos normais inerentes ao próprio firmware SenseCraft Seeedash.

- O dispositivo entrará automaticamente no modo de baixo consumo entre as atualizações
- A duração da bateria depende da frequência de atualização (normalmente 3 meses com carga completa e configurações padrão)
- O dispositivo exibirá um ícone de bateria fraca no canto superior direito quando o nível da bateria estiver abaixo de 20%

## Primeiros passos com o SenseCraft Seeedash

Esta seção orientará você na conexão da EE04 à plataforma SenseCraft Seeedash, permitindo atualizar facilmente o conteúdo da tela sem fio.

:::note
**Qual tela este guia utiliza?** Diferentemente das placas para um único painel, a EE04 é compatível com vários painéis ePaper (consulte a seção **ePaper compatíveis** acima). Este guia usa a **tela ePaper monocromática de 7,5 polegadas (800 x 480)** como exemplo em todas as etapas — todas as capturas de tela abaixo foram feitas com esse painel. Se você tiver uma tela diferente, basta selecionar o modelo do seu painel ao gravar o firmware na Etapa 2; as demais etapas são exatamente as mesmas.
:::

:::caution
**Nenhuma tela de boas-vindas ao ligar pela primeira vez? Isso é normal.** Como a EE04 é compatível com vários painéis ePaper, o firmware de fábrica não vem pré-gravado para nenhuma tela específica. Ao conectar uma tela e ligar uma placa nova, é provável que a tela permaneça em branco — isso **não** significa que a placa ou a tela esteja com defeito. Primeiro, é necessário gravar o firmware SenseCraft Seeedash correspondente ao modelo da sua tela (Etapa 2 abaixo); as interfaces de boas-vindas e de configuração de rede aparecerão após a gravação.
:::
### Instalação do equipamento para EE04

**Etapa 1. Conecte a tela e a placa**
Conecte cuidadosamente o cabo FPC da sua tela ePaper ao conector na placa controladora EE04. Certifique-se de que o mecanismo de trava esteja firme.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/Connect.gif" alt="Connecting the ePaper FPC cable to the XIAO ePaper Display Board EE04" style={{width:800, height:'auto'}}/></div>

**Etapa 2. Grave o firmware HMI para sua tela**

Mantenha a placa EE04 conectada ao computador com um cabo USB Type-C de **dados** (o mesmo cabo é usado para alimentação e gravação) e, em seguida:

1. Acesse a [plataforma SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) e entre na sua conta.
2. Abra **Tools** → **Firmware Flasher** no menu à esquerda.
3. Na lista de dispositivos, selecione **XIAO EE04 DIY Kit**.
4. Selecione a opção de firmware correspondente ao modelo de tela conectado à sua placa. **Neste guia, usamos a tela monocromática de 7,5" 800 x 480** — selecione seu próprio painel aqui se ele for diferente.
5. Clique em **Flash**, escolha a porta serial da sua placa na janela pop-up e aguarde a conclusão da gravação.

:::tip
Se nenhuma porta serial aparecer, pressione o botão **RESET** na placa e tente novamente. Certifique-se também de que seu cabo USB-C seja compatível com transferência de dados, e não apenas com carregamento.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_7.png" alt="Selecting XIAO EE04 DIY Kit in the SenseCraft Seeedash Firmware Flasher" style={{width:800,height:'auto'}}/></div>

**Etapa 3. Entre no modo de configuração de rede**
Após a conclusão da gravação do firmware, a placa reinicia automaticamente. A tela primeiro mostra a imagem de boas-vindas e, em seguida, é atualizada para a interface de configuração de rede. Isso indica que o dispositivo está pronto para se conectar ao Wi-Fi.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_1.png" alt="EE04 network configuration screen" style={{width:300,height:'auto'}}/></div>


### Configuração de rede para EE04

**Etapa 4. Configure o Wi-Fi pelo celular**
Use seu celular para escanear o código QR exibido na tela. Siga as instruções no celular para inserir o SSID e a senha da sua rede Wi-Fi local e conectar a EE04 à internet.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" alt="Scanning the QR code to configure Wi-Fi" style={{width:600,height:'auto'}}/></div>

**Etapa 5. Obtenha o código de pareamento**
Após a configuração bem-sucedida da rede, a tela será atualizada novamente e exibirá um **código de pareamento** exclusivo. Você precisará desse código para a próxima etapa.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_2.png" alt="EE04 pair code screen" style={{width:300,height:'auto'}}/></div>

### Vinculação à plataforma e atualização na EE04

**Etapa 6. Vincule o dispositivo ao SenseCraft Seeedash**
Acesse a [plataforma SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi/device). Entre na sua conta. Acesse a seção de gerenciamento de dispositivos e selecione "New Device". Insira o código de pareamento exibido na sua tela E-ink.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" alt="Adding a new device on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" alt="Entering the pair code on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**Etapa 7. Crie e envie uma nova interface**     
Na plataforma SenseCraft Seeedash, selecione o modelo adequado para a tela de 7,5 polegadas para criar uma nova interface ou enviar uma imagem.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" alt="Creating a new UI on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_5.png" alt="Selecting the 7.5-inch screen template on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**Etapa 8. Aplique suas imagens**
Ao terminar, clique no botão "Apply" e selecione seu dispositivo EE04.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_6.png" alt="Applying the image to the EE04 device" style={{width:800, height:'auto'}}/></div>

**Etapa 9. Exiba o conteúdo na tela**
Por fim, a EE04 receberá os dados e atualizará a tela de 7,5 polegadas com seu novo conteúdo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_4.png" alt="EE04 displaying the new image" style={{width:300, height:'auto'}}/></div>


## Primeiros passos com Arduino

### Instale a biblioteca Seeed_GFX2 para EE04

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

:::tip
Esta biblioteca tem a mesma função que a biblioteca TFT e **não** é compatível com ela. Se você instalou a biblioteca TFT ou outras bibliotecas de exibição semelhantes, desinstale-as primeiro.
:::

**Passo 1.** Baixe a biblioteca Seeed_GFX2 do GitHub.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" alt="Downloading Seeed_GFX2 from GitHub" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Clique aqui para baixar</button></p>
</a>
</div>

**Passo 2.** Acesse **Sketch > Include Library > Add .ZIP Library** e selecione a biblioteca baixada.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" alt="Arduino IDE Add .ZIP Library dialog" style={{width:500, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**Passo 1.** Instale o pacote de placas ESP32 (compilação verificada com `esp32:esp32` 3.3.10):

```bash
arduino-cli config init
arduino-cli config add board_manager.additional_urls https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
arduino-cli core update-index
arduino-cli core install esp32:esp32
```

**Passo 2.** Instale a Seeed_GFX2 do GitHub. Ela não está no índice do Gerenciador de Bibliotecas do Arduino; o repositório tem a tag de lançamento `v1.0.0`. As instalações com `--git-url` são desativadas por padrão no `arduino-cli`, portanto, ative-as primeiro:

```bash
arduino-cli config set library.enable_unsafe_install true
arduino-cli lib install --git-url https://github.com/Seeed-Studio/Seeed_GFX2.git#v1.0.0
```

</TabItem>
</Tabs>

### Configure e envie o exemplo HelloWorld da EE04

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

**Passo 1.** Abra o exemplo por este menu:
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE04 → 7.5-inch ePaper - Monochrome 800x480 → 7_5_inch_Monochrome_HelloWorld

:::note
Este guia usa a **tela ePaper monocromática de 7,5 polegadas (800 x 480)** como exemplo. Se você tiver uma tela diferente, abra a pasta de exemplo correspondente ao modelo do seu painel em `EE04`.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo_1.png" alt="Seeed_GFX2 EE04 examples in the Arduino IDE Examples menu" style={{width:800, height:'auto'}}/></div>

**Passo 2.** Selecione a placa em **Tools > Board > XIAO ESP32S3 Plus** e sua porta serial em **Tools > Port**.

**Passo 3.** Ative a PSRAM em **Tools > PSRAM > OPI PSRAM**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" alt="Selecting OPI PSRAM in the Arduino IDE Tools menu" style={{width:400, height:'auto'}}/></div>

**Passo 4.** Clique em **Upload**.

</TabItem>
<TabItem value="cli" label="CLI">

**Passo 1.** Abra um terminal na pasta do exemplo dentro da biblioteca Seeed_GFX2 e compile o sketch:

```bash
arduino-cli compile --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**Passo 2.** Envie o sketch para a placa:

```bash
arduino-cli upload -p <PORT> --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**Passo 3.** Abra o monitor serial a 115200 baud:

```bash
arduino-cli monitor -p <PORT> -c baudrate=115200
```

:::note
`PSRAM=opi` no FQBN equivale a selecionar **Tools > PSRAM > OPI PSRAM** na Arduino IDE.
:::

</TabItem>
</Tabs>

Agora você verá o resultado na tela ePaper. A seguir está o resultado do exemplo HelloWorld.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo.png" alt="HelloWorld example output on the 7.5-inch ePaper display" style={{width:300, height:'auto'}}/></div>

## Visão geral do software

### Botões do usuário na XIAO ePaper Display Board(ESP32-S3) - EE04

Esta seção demonstra como ler os estados dos botões e responder aos seus acionamentos usando o Arduino.
Todos os botões são ativos em nível baixo, ou seja, são lidos como BAIXO quando pressionados e ALTO quando soltos.
Exemplo básico de leitura de botões
Este exemplo demonstra como detectar o acionamento dos botões e imprimir mensagens no monitor serial.

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
// reTerminal E Series - Button Test
// Based on hardware schematic

// Define button pins according to schematic
const int BUTTON_KEY0 = 2;   // KEY0 - GPIO2
const int BUTTON_KEY1 = 3;   // KEY1 - GPIO3
const int BUTTON_KEY2 = 5;   // KEY2 - GPIO5

// Button state variables
bool lastKey0State = HIGH;
bool lastKey1State = HIGH;
bool lastKey2State = HIGH;

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  while (!Serial) {
    delay(10); // Wait for serial port to connect
  }

  Serial.println("=================================");
  Serial.println("Press any button to see output");
  Serial.println();

  // Configure button pins as inputs
  // Hardware already has pull-up resistors, so use INPUT mode
  pinMode(BUTTON_KEY0, INPUT_PULLUP);
  pinMode(BUTTON_KEY1, INPUT_PULLUP);
  pinMode(BUTTON_KEY2, INPUT_PULLUP);

  // Read initial states
  lastKey0State = digitalRead(BUTTON_KEY0);
  lastKey1State = digitalRead(BUTTON_KEY1);
  lastKey2State = digitalRead(BUTTON_KEY2);

  Serial.println("Setup complete. Ready to detect button presses...");
}

void loop() {
  // Read current button states
  bool key0State = digitalRead(BUTTON_KEY0);
  bool key1State = digitalRead(BUTTON_KEY1);
  bool key2State = digitalRead(BUTTON_KEY2);

  // Check KEY1
  if (key0State != lastKey0State) {
    if (key0State == LOW) {
      Serial.println("KEY0 (GPIO2) pressed!");
    } else {
      Serial.println("KEY0 (GPIO2) released!");
    }
    lastKey0State = key0State;
    delay(50); // Debounce delay
  }

  // Check KEY2
  if (key1State != lastKey1State) {
    if (key1State == LOW) {
      Serial.println("KEY1 (GPIO3) pressed!");
    } else {
      Serial.println("KEY1 (GPIO3) released!");
    }
    lastKey1State = key1State;
    delay(50); // Debounce delay
  }

  // Check KEY3
  if (key2State != lastKey2State) {
    if (key2State == LOW) {
      Serial.println("KEY2 (GPIO5) pressed!");
    } else {
      Serial.println("KEY2 (GPIO5) released!");
    }
    lastKey2State = key2State;
    delay(50); // Debounce delay
  }

  delay(10); // Small delay to prevent excessive CPU usage
}
```

#### Saída esperada

```text title="Expected serial output"
=================================
Press any button to see output

Setup complete. Ready to detect button presses...
KEY0 (GPIO2) pressed!
KEY0 (GPIO2) released!
KEY1 (GPIO3) pressed!
KEY1 (GPIO3) released!
KEY2 (GPIO5) pressed!
KEY2 (GPIO5) released!
```

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: user buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP); panel power enable GPIO43 is active high
- Serial baud rate: 115200
Start from "### User Buttons on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

### Uso da bateria na XIAO ePaper Display Board(ESP32-S3) - EE04

Ao operar com alimentação por bateria:

- O dispositivo entrará automaticamente no modo de baixo consumo entre as atualizações

- A duração da bateria depende da frequência de atualização (normalmente, 3 meses com carga completa e configurações padrão)

- O dispositivo exibirá um ícone de bateria fraca no canto superior direito quando o nível da bateria estiver abaixo de 20%

:::tip
Se você quiser escrever seu próprio código para ler a tensão da bateria, adicione um atraso de 10 ms antes da função analogRead() para obter maior precisão.
:::


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/ee04battery.jpg" alt="XIAO ePaper Display Board EE04 battery connector and power switch" style={{width:700, height:'auto'}}/></div>

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
#define VOLTAGE_PIN A0 //GPIO1
#define ADC_ENABLE_PIN A5 //GPIO6

void setup() {
  Serial.begin(115200);
  delay(10);

  pinMode(VOLTAGE_PIN, INPUT);
  pinMode(ADC_ENABLE_PIN, OUTPUT);
  digitalWrite(ADC_ENABLE_PIN , HIGH);
}


void loop() {
  analogReadResolution(12); 
  int adcValue = analogRead(VOLTAGE_PIN);
  // A0/GPIO1 sees VBAT through a 10K/10K divider (ratio 2.0);
  // 12-bit ADC full scale is 3.3 V: (adcValue / 4095.0) * 3.3 * 2.0
  float voltage = (adcValue / 4095.0) * 3.3 * 2.0;
  Serial.print("ADC Value: ");
  Serial.print(adcValue);
  Serial.print(" Voltage: ");
  Serial.print(voltage, 3);
  Serial.println(" V");
  delay(10);
}
```

#### Saída esperada

```text title="Expected serial output"
ADC Value: 2048 Voltage: 3.301 V
ADC Value: 2050 Voltage: 3.304 V
```

Os valores impressos seguem `(adcValue / 4095.0) * 3.3 * 2.0` e variam conforme a tensão da bateria.

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: battery ADC on A0/GPIO1 with enable A5/GPIO6 HIGH while sampling; formula (adcValue / 4095.0) * 3.3 * 2.0
- Serial baud rate: 115200
Start from "### User Battery on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

## Solução de problemas

### P1: Por que a tela fica em branco em uma XIAO ePaper Display Board EE04 nova?

A EE04 é compatível com muitos painéis, por isso o firmware de fábrica não vem gravado para uma tela específica. Ao conectar uma tela e ligar uma placa nova, é provável que a tela permaneça em branco — isso não significa que a placa ou a tela esteja com defeito.

- Primeiro, grave o firmware do SenseCraft Seeedash correspondente ao modelo da sua tela: abra **Tools > Firmware Flasher** na plataforma SenseCraft Seeedash, selecione **XIAO EE04 DIY Kit** e escolha a opção correspondente ao seu painel.
- Verifique se o jumper corresponde ao conector do painel (24 ou 50 pinos).

### P2: Por que o envio do sketch falha no Arduino IDE?

A causa mais comum é uma configuração incorreta da placa, da porta ou do cabo.

- Selecione **Tools > Board > XIAO ESP32S3 Plus** e a porta correta em **Tools > Port**.
- Use um cabo USB-C compatível com transferência de dados, não apenas com carregamento.
- Pressione o botão **RESET** na placa e tente novamente.
- Ative **Tools > PSRAM > OPI PSRAM** antes de enviar o sketch.

### P3: Por que o painel continua em branco após o envio de um exemplo do Seeed_GFX2?

- Verifique se o cabo FPC está inserido na orientação correta e travado no conector.
- Verifique se o jumper corresponde ao conector do painel (24 ou 50 pinos); uma configuração incorreta do jumper pode deixar a tela em branco ou danificar o painel.
- Abra o exemplo do Seeed_GFX2 correspondente ao modelo exato do seu painel em `XIAO ePaper Display Board - EE04`.
- Ative **Tools > PSRAM > OPI PSRAM**.
- Para sketches personalizados com SPI direto sem o Seeed_GFX2, coloque GPIO43 (PWR_EN) em nível alto antes de se comunicar com o painel; o Seeed_GFX2 faz isso automaticamente.

### P4: Por que a leitura da tensão da bateria parece incorreta?

- Use a fórmula de 12 bits `(adcValue / 4095.0) * 3.3 * 2.0`; A0/GPIO1 lê a bateria por meio de um divisor de 10K/10K (proporção de 2,0).
- Coloque A5/GPIO6 (ADC_EN) em nível alto durante a amostragem; isso ativa a chave de carga TPS22916 que alimenta o divisor.

### P5: Por que um painel Spectra 6 de 7,3 polegadas leva de 30 a 40 s para atualizar?

Isso é normal para painéis coloridos Spectra 6 (cerca de 36,5 s por atualização, conforme medido) e não indica um travamento. Considere esse tempo nos limites de espera e no projeto da interface.

```text title="AI Prompt: Debug XIAO ePaper Display Board EE04 issues"
You are helping me troubleshoot Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: OPI PSRAM must be enabled; jumper cap must match the 24-pin or 50-pin panel; panel power enable GPIO43 is active high
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
What I ran: [command or sketch name]
What happened: [paste the full serial log here]
Identify the likely cause and give a minimal fix to test.
```

## Recursos

- **[PDF]** [Esquema do Seeed Studio XIAO ePaper Display EE04](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_SCH_V1.2.pdf)
- **[PDF]** [Arquivo 3D do Seeed Studio XIAO ePaper Display EE04 no GrabCAD](https://grabcad.com/library/xiao-epaper-display-board-esp32-s3-ee04-1)
- **[ZIP]** [Esquema e PCB do Seeed Studio XIAO ePaper Display EE04](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_V1.2_SCH&PCB.zip)
- **[PDF]** [Esquema do Seeed Studio XIAO ePaper Display EE04 V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.pdf) (placa de suporte V1.4 compartilhada entre EE04 e EN04; o esquema é intitulado EN04)
- **[ZIP]** [Esquema e PCB do Seeed Studio XIAO ePaper Display EE04 V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.zip) (placa de suporte V1.4 compartilhada entre EE04 e EN04)
- **[GitHub]** [Biblioteca Seeed_GFX2](https://github.com/Seeed-Studio/Seeed_GFX2)



## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
