---
description: Introdução ao Wio Tracker L1 Pro (1W) e ao Wio Tracker L1 1W Dev Kit, incluindo diferenças entre modelos, especificações, carregamento, conectores e atribuições de pinos.
title: Introdução ao Wio Tracker L1 1W
keywords:
  - Wio Tracker L1 1W
  - Wio Tracker L1 Pro (1W)
  - Wio Tracker L1 1W Dev Kit
  - Meshtastic
  - nRF52840
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg
slug: /wio_tracker_l1_1w_intro
sidebar_position: 1.1
last_update:
  date: 11/04/2026
  author: Seeed Studio
createdAt: '2026-10-09'
updatedAt: '2026-11-04'
url: https://wiki.seeedstudio.com/pt-br/wio_tracker_l1_1w_intro/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg" alt="Wio Tracker L1 Pro (1W) with its enclosure, display, controls, and LoRa antenna" width={600} style={{maxWidth: '100%', height: 'auto'}} /></p>

O Wio Tracker L1 1W é um nó [Meshtastic](https://meshtastic.org/) baseado no Nordic nRF52840, em um módulo LoRa Wio-SX1262-1W e em um receptor GNSS L76KB. Ele combina troca de mensagens e compartilhamento de localização sem depender de infraestrutura de rede com capacidade de transmissão de até 1 W, controles locais e uma interface Grove para periféricos compatíveis.

Para instalação do firmware, pareamento Bluetooth e configuração LoRa, consulte [Primeiros passos com o Wio Tracker L1 1W](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md).

## Modelos L1 1W

:::tip
A série inclui o **Wio Tracker L1 Pro (1W)**, o dispositivo completo com gabinete e **bateria integrada de 2300 mAh**, e o **Wio Tracker L1 1W Dev Kit**, o kit de desenvolvimento fornecido sem bateria. Este guia usa **Pro** e **Dev Kit** para distinguir os dois modelos.
:::

<Tabs groupId="l1-1w-model-overview">
<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-overview.jpg" alt="Wio Tracker L1 Pro 1W product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dev-kit" label="Kit de desenvolvimento 1W">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-overview.jpg" alt="Wio Tracker L1 1W Dev Kit product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

### Comparação de versões {#model-comparison}

| Item | Wio Tracker L1 Pro (1W) | Wio Tracker L1 1W Dev Kit |
| --- | --- | --- |
| SKU | 100069265 | 100098816 |
| Formato | Dispositivo completo com gabinete | Kit de placa de desenvolvimento |
| Hardware LoRa | Wio-SX1262-1W | Wio-SX1262-1W |
| Capacidade de transmissão | Até 1 W (30 dBm) | Até 1 W (30 dBm) |
| Processador | nRF52840 | nRF52840 |
| GNSS | L76KB | L76KB |
| Bateria incluída | Bateria integrada de 2300 mAh | Bateria não incluída |
| Alimentação USB | Fonte regulada de 5 V | Fonte regulada de 5 V capaz de fornecer pelo menos 2 A para operação a 1 W sem bateria |
| Operação com bateria | Use a bateria incluída | Requer uma bateria compatível capaz de fornecer de 2,5 a 5 A para alimentar o dispositivo |
| Uso típico | Troca de mensagens portátil e compartilhamento de localização | Instalações personalizadas e nós com alimentação externa |

A classificação de 1 W descreve a capacidade de saída de RF. A saída real depende das configurações do firmware, da fonte de alimentação e dos requisitos regionais; ela não garante uma distância de comunicação.

## Visão geral

### Recursos

- **Rádio LoRa de 1 W:** O módulo dedicado Wio-SX1262-1W fornece saída de RF de até 30 dBm. Configure a região de operação e a potência de transmissão de acordo com sua localização e a instalação da antena.

- **Posicionamento integrado:** O receptor GNSS L76KB fornece informações de posição para compartilhamento de localização, com uma conexão separada para antena GNSS.

- **Operação com bateria ou alimentação externa:** Escolha o Pro com bateria integrada de 2300 mAh ou o Dev Kit para uso com uma fonte externa ou uma bateria compatível.

- **Entradas de carregamento USB-C e solar:** O circuito de carregamento BQ25616 recebe energia da entrada USB ou solar. Uma chave física separada ativa ou desativa o carregamento da bateria.

- **Controles locais e som:** Um joystick de quatro direções com função de pressionamento, botão de menu, botão de reinicialização e buzzer controlado por PWM permitem a interação no próprio dispositivo.

- **Expansão de periféricos:** O conector Grove fornece duas linhas de sinal e uma alimentação nominal de 5 V para acessórios compatíveis. Uma interface OLED I2C e sinais SWD permitem a integração de telas e o desenvolvimento.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-banner.jpg" alt="Wio-SX1262-1W LoRa module overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

### Especificações {#specifications}

Os detalhes do circuito abaixo descrevem o hardware v1.2. Verifique a revisão indicada na sua placa ao consultar as referências de conectores e pinos.

<table>
  <thead>
    <tr>
      <th scope="col">Item</th>
      <th scope="col">Especificação</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Processador</td>
      <td>Nordic nRF52840<br />Arm Cortex-M4 com FPU, até 64 MHz</td>
    </tr>
    <tr>
      <td>Memória no chip</td>
      <td>1 MB de memória flash interna e 256 KB de RAM</td>
    </tr>
    <tr>
      <td>Memória flash externa</td>
      <td>P25Q16SH-UXH-IR, 16 Mbit (2 MB), QSPI</td>
    </tr>
    <tr>
      <td rowSpan={2}>Comunicação sem fio</td>
      <td>LoRa: módulo Wio-SX1262-1W, interface SPI, capacidade de transmissão de até 1 W (30 dBm)</td>
    </tr>
    <tr>
      <td>Bluetooth LE por meio do nRF52840</td>
    </tr>
    <tr>
      <td>GNSS</td>
      <td>Quectel L76KB, interface UART</td>
    </tr>
    <tr>
      <td rowSpan={3}>Interface</td>
      <td>OLED: interface FPC de 30 contatos com sinais I2C</td>
    </tr>
    <tr>
      <td>Grove: conector de 4 pinos com passo de 2,0 mm, duas linhas de sinal e alimentação nominal de 5 V<br />Saída máxima do circuito elevador de tensão: 200 mA</td>
    </tr>
    <tr>
      <td>SWD: sinais SWDIO, SWCLK, reinicialização, referência de 3,3 V e terra</td>
    </tr>
    <tr>
      <td>Buzzer</td>
      <td>Buzzer controlado por PWM</td>
    </tr>
    <tr>
      <td>Controles do usuário</td>
      <td>Chave de alimentação, chave de ativação do carregamento, botão de menu, botão de reinicialização e joystick de quatro direções com função de pressionamento</td>
    </tr>
    <tr>
      <td>Bateria</td>
      <td>Pro: bateria integrada de 2300 mAh<br />Dev Kit: bateria não incluída; requer uma bateria compatível capaz de fornecer de 2,5 a 5 A para operação com bateria</td>
    </tr>
    <tr>
      <td rowSpan={3}>Entrada de alimentação</td>
      <td>USB tipo C: 5 V<br />Use uma fonte capaz de fornecer pelo menos 2 A para operação a 1 W sem bateria no Dev Kit</td>
    </tr>
    <tr>
      <td>Conector solar: J1, A2001WF-02A, 2 pinos</td>
    </tr>
    <tr>
      <td>Conector da bateria: J2, XH-2A-WT, 2 pinos, passo de 2,5 mm</td>
    </tr>
    <tr>
      <td rowSpan={4}>Carregamento</td>
      <td>Carregador de bateria: BQ25616</td>
    </tr>
    <tr>
      <td>Tensão de regulação de carga: 4,2 V</td>
    </tr>
    <tr>
      <td>Corrente de carga programada: aproximadamente 1,2 A, definida pelo resistor ICHG de 560 Ω</td>
    </tr>
    <tr>
      <td>Limite programado de corrente de entrada do carregador: aproximadamente 2 A, definido pelo resistor ILIM de 240 Ω</td>
    </tr>
    <tr>
      <td rowSpan={2}>Chaves de alimentação</td>
      <td>Chave de ativação do carregamento: SW3 controla o pino CE do carregador</td>
    </tr>
    <tr>
      <td>Chave principal de alimentação: SW1 controla a alimentação dos circuitos do dispositivo</td>
    </tr>
  </tbody>
</table>

#### Alimentação e carregamento

A corrente de carga é uma configuração do circuito, não a capacidade da bateria nem uma corrente constante durante todo o ciclo de carregamento. A autonomia depende da atividade de transmissão, do uso do GNSS, das configurações da tela, dos periféricos e do firmware instalado.

#### Uso do Dev Kit com uma bateria

1. Desconecte a alimentação externa e desligue o dispositivo antes de conectar uma bateria.
2. Use uma bateria recarregável de íons de lítio compatível, de uma única célula, especificada para carregamento a 4,2 V e adequada à corrente de carga configurada. Para operação com bateria, ela deve ser capaz de fornecer de 2,5 a 5 A. Verifique o conector de 2,5 mm e a polaridade: o pino 1 de J2 é o positivo da bateria e o pino 2 é o terra.
3. Coloque a chave `CHARGE` na posição `ON`.
4. Conecte uma fonte USB regulada de 5 V para carregar a bateria.

A chave `CHARGE` é independente da chave principal de alimentação. Quando o carregamento está desativado, nem a entrada USB nem a entrada solar carregam a bateria. Para uso com energia solar, selecione um painel cuja tensão e polaridade atendam aos requisitos de entrada do hardware 1W.

Consulte [Ativar o carregamento da bateria no Dev Kit](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#activate-battery-charging-on-wio-tracker-l1-1w-dev-kit) para ver a ilustração da chave.

### Visão geral do hardware

**Placa de desenvolvimento — Frente e verso**

<Tabs groupId="l1-1w-board-photos">
<TabItem value="front" label="Frente" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front.jpg" alt="Dev Kit front view with OLED display and controls" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="back" label="Verso">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back.jpg" alt="Dev Kit back view with LoRa and GNSS modules" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dimensions" label="Dimensões">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-dimensions.jpg" alt="Dev Kit board dimensions" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

<details>
<summary>Vistas adicionais da placa</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front-angle.jpg" alt="Dev Kit front at an angle, showing the display and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back-angle.jpg" alt="Dev Kit back at an angle, showing modules and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

**Identificação dos conectores e controles**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back, showing the OLED display, reset and menu buttons, joystick, power and charging switches, status LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### Controles e conectores

| Componente | Função |
| --- | --- |
| Chave de alimentação principal, SW1 | Liga ou desliga os circuitos do dispositivo |
| Chave de habilitação de carregamento, SW3 | Habilita ou desabilita o carregamento da bateria |
| Joystick, SW2 | Entradas para cima, baixo, esquerda, direita e pressionamento para navegação |
| Botão de menu, K1 | Entrada de menu; sua ação é definida pelo firmware |
| Botão de reinicialização, K2 | Reinicializa o MCU; o bootloader instalado determina a sequência de entrada no modo DFU |
| USB-C, USB1 | Alimentação e dados USB para atualizações de firmware |
| Conector de bateria, J2 | Conexão da bateria |
| Conector solar, J1 | Conexão de entrada solar |
| Conector Grove, J3 | Sinais de periféricos, 5 V e terra |
| Conector OLED, J7 | Conexão FPC do display |

**Diagramas do sistema e de alimentação**

Selecione seu modelo para visualizar o diagrama de blocos do sistema. Clique em um diagrama para abrir a imagem em tamanho original.

<Tabs groupId="l1-1w-hardware-model">

<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" alt="Wio Tracker L1 Pro 1W system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the Pro assembly without SW3" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>

<TabItem value="dev-kit" label="Kit de desenvolvimento 1W">

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" alt="Wio Tracker L1 1W development board system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the SW3 charging switch" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>
</Tabs>

:::note Referência de conexões
Algumas identificações de GPIO nesses diagramas do sistema diferem das atribuições de pinos do esquema v1.2 listadas abaixo. Use a [Lista de pinos](#lista-de-pinos) para as conexões GPIO e a tabela de [Especificações](#especificações) para os valores elétricos nominais. O diagrama Pro mostra uma montagem sem SW3; o diagrama do kit de desenvolvimento inclui a chave de carregamento.
:::

**Diagrama de blocos de alimentação do kit de desenvolvimento**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/power-block.svg" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/power-block.svg" alt="Wio Tracker L1 1W v1.2 power diagram: USB-C and solar inputs feed the BQ25616 charger, with 4.2 V battery charging at approximately 1.2 A, a main power switch, 3.3 V supplies, and a switched 5 V Grove boost rated at 200 mA maximum" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### Antenas

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-whip-antenna.jpg" alt="Wio Tracker L1 Pro 1W whip antenna" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

Conecte uma antena LoRa adequada à faixa de operação antes de transmitir. Para operação a 1 W, a antena deve suportar pelo menos 1 W de potência de entrada de RF. Mantenha separadas as conexões das antenas GNSS e LoRa.

A recepção GNSS funciona melhor ao ar livre, com uma visão desobstruída do céu. O alcance LoRa depende do posicionamento da antena, do terreno, de obstáculos, de interferências e das configurações do modem.

<details>
<summary>Referência de teste de alcance ao ar livre</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-range-test.jpg" alt="Wio Tracker L1 Pro 1W outdoor range test map" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

O resultado ilustrado é uma referência de teste; a distância de comunicação varia conforme a instalação e as condições de operação.

</details>

#### Display e expansão Grove

O dispositivo oferece uma interface OLED I2C. Use um display com a pinagem FPC correta e um controlador compatível com o firmware instalado; o formato do conector, por si só, não garante a compatibilidade. Desligue a alimentação antes de conectar ou desconectar o display.

O conector Grove fornece aproximadamente 5 V por meio de um circuito elevador chaveado. Verifique os requisitos de tensão, corrente e sinal do periférico e mantenha sua carga dentro da capacidade da fonte disponível. Habilite o suporte ao periférico ou à telemetria correspondente no firmware. Consulte [Conexão de sensores](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#sensor-connection) para obter orientações de configuração.

## Lista de pinos

Essas atribuições se aplicam à PCB Wio Tracker L1 Pro (1W) v1.2. Nomes como `P0.30` são identificadores GPIO do nRF52840, não números de pinos do conector.

### Rádio, GNSS e periféricos

| Função | Sinal no esquema | GPIO do nRF52840 |
| --- | --- | --- |
| Clock SPI LoRa | `LoRa_SCK` | P0.30 |
| Saída de dados SPI LoRa | `LoRa_MOSI` | P0.29 |
| Entrada de dados SPI LoRa | `LoRa_MISO` | P0.02 |
| Seleção de chip LoRa | `LoRa_CS` | P1.15 |
| Interrupção LoRa | `LoRa_DIO1` | P0.07 |
| LoRa ocupado | `LoRa_BUSY` | P1.10 |
| Reinicialização LoRa | `LoRa_RST` | P1.07 |
| Habilitação da alimentação LoRa | `Lora_PWR_EN` | P0.14 |
| Entrada do detector LoRa | `LoRa_VDET` | P0.31 |
| Recepção UART GNSS | `nRF_GNSS_RX` | P0.26 |
| Transmissão UART GNSS | `nRF_GNSS_TX` | P0.27 |
| Ativação GNSS | `nRF_GNSS_WAKEUP` | P1.09 |
| Controle de reinicialização GNSS | `nRF_GNSS_RESET` | P1.06 |
| Clock I2C OLED | `OLED_I2C_SCL` | P0.05 |
| Dados I2C OLED | `OLED_I2C_SDA` | P0.06 |
| Sinal Grove 0 | `Grove_D0` | P1.11 |
| Sinal Grove 1 | `Grove_D1` | P1.14 |
| Habilitação do elevador de tensão Grove | `Boost EN` | P0.13 |
| Buzzer | `BUZ_PWM` | P1.00 |
| Tensão da bateria | `BAT_ADC` | P0.03 |
| Habilitação da medição da bateria | `BAT_ADC_CTR` | P0.04 |
| Entrada de estado de carregamento | `nRF_Sig_Charge_State` | P1.13 |
| LED de malha | `Mesh_LED` | P1.01 |

### Botões e memória flash externa

| Função | GPIO do nRF52840 |
| --- | --- |
| Botão de menu | P0.08 |
| Reinicialização | P0.18 |
| Joystick esquerda / baixo | P0.11 / P0.12 |
| Joystick cima / direita / pressionamento | P1.04 / P1.03 / P1.05 |
| Clock QSPI / seleção de chip | P0.20 / P0.25 |
| QSPI IO0 / IO1 | P0.19 / P0.23 |
| QSPI IO2 / IO3 | P0.21 / P0.22 |

## Compatibilidade de firmware

Use firmware fornecido explicitamente para o hardware Wio Tracker L1 1W. O projeto 1W usa um módulo de rádio dedicado e uma linha de alimentação LoRa controlada por software, portanto, o firmware selecionado deve corresponder à placa, e não apenas ao nome da família de produtos L1.

O [guia de primeiros passos](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md) aborda a instalação do firmware e a configuração do Bluetooth. Suas [instruções de recuperação do bootloader](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#device-bricked--bootloader-installation) seguem o procedimento oficial do L1, com abas para Windows, macOS e Linux que abordam a instalação de ferramentas, a detecção da porta serial e a gravação. Leia a nota de compatibilidade do pacote antes de gravar o firmware em um dispositivo 1W.

## Documento

- [Calculadora de consumo de energia e duração da bateria do Wio Tracker L1 1W (.xlsx)](https://files.seeedstudio.com/wiki/1W/Wio_Tracker_L1_1W_Battery_Life_Hours.xlsx)

Baixe a planilha e edite as células azuis para calcular a duração estimada da bateria em horas.

## Recursos

<details>
<summary>Referência do módulo Wio-SX1262-1W</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-poster.jpg" alt="Wio-SX1262-1W module product poster" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

- [Primeiros passos com o Wio Tracker L1 1W](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)
- [Configuração LoRa do Meshtastic](https://meshtastic.org/docs/configuration/radio/lora/)
- [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/)
- [Fórum técnico da Seeed Studio](https://forum.seeedstudio.com/)

## Suporte técnico e discussão sobre produtos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
