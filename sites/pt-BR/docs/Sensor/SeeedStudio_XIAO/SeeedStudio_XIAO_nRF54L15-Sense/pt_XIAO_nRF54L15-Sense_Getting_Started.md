---
title: Seeed Studio XIAO nRF54L15(Sense)
description: "Placa Nordic nRF54L15 (Arm Cortex-M33 de 128 MHz + coprocessador RISC-V, 1,5 MB de NVM, 256 KB de RAM) com BLE 6.0, Matter, Thread, Zigbee e NFC; a versão Sense adiciona IMU de 6 eixos e microfone PDM."
image: https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.webp
slug: /xiao_nrf54l15_sense_getting_started
sku: 101991421, 101991422, 114993696, 114993697, 100039813
keywords:
  - XIAO
  - nRF54L15
last_update:
  date: 11/13/2026
  author: Jason
sidebar_position: 0
createdAt: '2025-07-28'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/pt-br/xiao_nrf54l15_sense_getting_started/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:600, height:'auto'}}/></div>

# Primeiros passos com Seeed Studio XIAO nRF54L15(Sense)

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO nRF54L15</th>
   <th>Seeed Studio XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991421-XIAO-nRF54L14.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-p-6493.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-Sense-p-6494.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## Introdução

A **Seeed Studio XIAO nRF54L15** é uma placa de desenvolvimento compacta e de alto desempenho equipada com o avançado chip Nordic nRF54L15. Esse SoC de última geração integra um rádio multiprotocolo de 2,4 GHz de consumo ultrabaixo a um MCU com um **processador Arm® Cortex®-M33 de 128 MHz** e um **coprocessador RISC-V de 128 MHz**. Oferece memória escalável de até **1,5 MB de NVM e 256 KB de RAM**, além de um projeto interno de consumo ultrabaixo que prolonga significativamente a vida útil da bateria. Seu potente rádio oferece suporte a **Bluetooth® 6.0 (incluindo Channel Sounding), Matter, Thread, Zigbee** e modos proprietários de 2,4 GHz de alta taxa de transferência de até **4 Mbps**. A placa inclui um conjunto abrangente de periféricos, um **coprocessador RISC-V de 128 MHz** integrado e recursos avançados de segurança, como isolamento **TrustZone®** e proteção do mecanismo criptográfico. Com **gerenciamento integrado de bateria de íons de lítio**, a XIAO nRF54L15 é ideal para soluções de IoT compactas, seguras e eficientes em termos de energia, como dispositivos vestíveis inteligentes, sensores industriais e IHMs avançadas.


### Especificações

<table align="center">
  <tr>
      <th>Item</th>
      <th>XIAO nRF54L15</th>
      <th>XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
      <th>MCU</th>
      <td align="center">Arm Cortex-M33 de 128 MHz<br/>Coprocessador RISC-V FLPR de 128 MHz</td>
      <td align="center">Arm Cortex-M33 de 128 MHz<br/>Coprocessador RISC-V FLPR de 128 MHz</td>
  </tr>
  <tr>
      <th>Conectividade sem fio</th>
      <td align="center">
        Bluetooth LE 6.0（inclui Channel Sounding）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        Protocolos proprietários de 2,4 GHz<br/>
      </td>
      <td align="center">
        Bluetooth LE 6.0（inclui Channel Sounding）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        Protocolos proprietários de 2,4 GHz<br/>
      </td>
  </tr>
  <tr>
      <th>Memória</th>
      <td align="center">NVM de 1,5 MB + RAM de 256 KB</td>
      <td align="center">NVM de 1,5 MB + RAM de 256 KB</td>
  </tr>
  <tr>
      <th>Sensor integrado</th>
      <td align="center">Não se aplica</td>
      <td align="center">IMU de 6 graus de liberdade (LSM6DS3TR-C)<br/>Microfone (MSM261DGT006)</td>
  </tr>
  <tr>
      <th>Potência de TX</th>
      <td align="center">+8 dBm</td>
      <td align="center">+8 dBm</td>
  </tr>
  <tr>
      <th>Sensibilidade de RX</th>
      <td align="center">-96 dBm</td>
      <td align="center">-96 dBm</td>
  </tr>
  <tr>
      <th>Periféricos em destaque</th>
      <td align="center">ADC de 14 bits, RTC global</td>
      <td align="center">ADC de 14 bits, RTC global</td>
  </tr>
  <tr>
      <th>Alimentação</th>
      <td align="center">
        Alimentação pela interface USB Type-C<br/>
        PMIC interno com suporte à alimentação por bateria de lítio<br/>
        Suporte à coleta de energia de bateria de lítio
      </td>
      <td align="center">
        Alimentação pela interface USB Type-C<br/>
        PMIC interno com suporte à alimentação por bateria de lítio<br/>
        Suporte à coleta de energia de bateria de lítio
      </td>
  </tr>
  <tr>
      <th>Temperatura de operação</th>
      <td align="center">-40 a 105 °C</td>
      <td align="center">-40 a 105 °C</td>
  </tr>
  <tr>
      <th>Faixa de tensão de alimentação</th>
      <td align="center">3,7 a 5 V</td>
      <td align="center">3,7 a 5 V</td>
  </tr>
  <tr>
      <th>ESB e protocolos proprietários de 2,4 GHz</th>
      <td align="center">até 4 Mbps</td>
      <td align="center">até 4 Mbps</td>
  </tr>
  <tr>
      <th>Detectores de violação</th>
      <td align="center">SIM</td>
      <td align="center">SIM</td>
  </tr>
  <tr>
      <th>Sondagem de canal Bluetooth</th>
      <td align="center">SIM</td>
      <td align="center">SIM</td>
  </tr>
</table>

### Recursos

- **CPU potente**: processador Arm® Cortex®-M33 de 128 MHz com suporte a instruções DSP e operações de ponto flutuante por FPU, arquitetura RISC de 32 bits e coprocessador RISC-V integrado de 128 MHz.
- **Consumo ultrabaixo**: projetada para oferecer consumo de energia ultrabaixo, prolonga significativamente a vida útil da bateria e inclui gerenciamento avançado de energia.
- **Transmissão sem fio multimodo**: o transceptor sem fio multiprotocolo integrado de 2,4 GHz oferece suporte a Bluetooth Low Energy (incluindo Channel Sounding), 802.15.4-2020, Matter, Thread, Zigbee e modos proprietários de 2,4 GHz (até 4 Mbps).
- **Segurança robusta**: recursos avançados de segurança, incluindo isolamento TrustZone®, detecção de violação e proteção contra vazamento por canais laterais no mecanismo de criptografia.
- **Ampla variedade de recursos no chip**: configurações de memória escaláveis de até 1,5 MB de NVM e 256 KB de RAM oferecem amplo espaço de armazenamento.
- **Ampla variedade de interfaces**: conjunto abrangente de periféricos, incluindo o novo RTC global (disponível no modo System OFF), ADC de 14 bits e interfaces seriais de alta velocidade. Gerenciamento integrado de bateria de lítio.

## Visão geral do hardware

<Tabs>
<TabItem  value="XIAO nRF54L15" label="XIAO nRF54L15" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

### XIAO nRF54L15 V1.2 (atual)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

Identifique a V1.2 pela inscrição <code>v1.2</code> impressa na parte traseira da PCB — não se baseie na data de compra. Os conectores laterais permanecem inalterados entre as revisões. Na parte traseira, os contatos <strong>3V3</strong>, <strong>RST2</strong>, <strong>SWCLK2</strong> e <strong>SWDIO2</strong> mudaram de posição; portanto, dispositivos de teste, pinos de contato com mola e projetos de alimentação pelos contatos traseiros devem ser verificados com a imagem específica da versão. Uma imagem dedicada da pinagem frontal da V1.2 está pendente de aprovação; as identificações dos conectores laterais abaixo se aplicam a ambas as revisões.

### XIAO nRF54L15 Revisão anterior do hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_front_pinout.png" alt="XIAO nRF54L15 earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_back_pinout.png" alt="XIAO nRF54L15 earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
<TabItem value="XIAO nRF54L15 Sense" label="XIAO nRF54L15 Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15sense" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

### XIAO nRF54L15 Sense V1.2 (atual)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 Sense V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

Identifique a V1.2 pela inscrição <code>v1.2</code> impressa na parte traseira da PCB — não se baseie na data de compra. Os conectores laterais permanecem inalterados entre as revisões. Na parte traseira, os contatos <strong>3V3</strong>, <strong>RST2</strong>, <strong>SWCLK2</strong> e <strong>SWDIO2</strong> mudaram de posição; portanto, dispositivos de teste, pinos de contato com mola e projetos de alimentação pelos contatos traseiros devem ser verificados com a imagem específica da versão. Uma imagem dedicada da pinagem frontal da V1.2 está pendente de aprovação; as identificações dos conectores laterais abaixo se aplicam a ambas as revisões.

### XIAO nRF54L15 Sense Revisão anterior do hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_front_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_back_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

## Mapa de pinos

| Pino XIAO              | Função     | Pino do chip | Descrição                    |
| :--------------------: | :-------: | :-------:| :-------------------------- |
| 5V                     | VBUS       |                               | Entrada/saída de alimentação |
| GND                    |            |                               |                              |
| 3V3                    | 3V3_OUT    |                              | Saída de alimentação         |
| D0                     | Analógico  | P1.04                        | GPIO, ADC                    |
| D1                     | Analógico  | P1.05                        | GPIO, ADC                    |
| D2                     | Analógico  | P1.06                         | GPIO, ADC                    |
| D3                     | Analógico  | P1.07                         | GPIO, ADC                    |
| D4                     | SDA-0      | P1.10                         | GPIO, dados I2C              |
| D5                     | SCL-0      | P1.11                         | GPIO, clock I2C              |
| D6                     | TX         | P2.08                         | GPIO, transmissão UART       |
| D7                     | RX         | P2.07                         | GPIO, recepção UART          |
| D8                     | SPI_SCK    | P2.01                         | GPIO, clock SPI              |
| D9                     | SPI_MISO   | P2.04                         | GPIO, dados SPI              |
| D10                    | SPI_MOSI   | P2.02                         | GPIO, dados SPI              |
| D11                    | SCL-1      | P0.03                         | GPIO, I2C                    |
| D12                    | SDA-1      | P0.04                         | GPIO,I2C                     |
| D13                    | GPIO       | P2.10                         | GPIO                         |
| D14                    | GPIO       | P2.09                         | GPIO                         |
| D15                    | GPIO       | P2.06                         | GPIO                         |
| nRF54L15_SWCLK         |            | SWDCLK                        | JTAG                         |
| nRF54L15_SWD-IO        |            | SWDIO                         | JTAG                         |
| nRF54L15_RST           |            | RST                           | JTAG                         |
| SAMD11_SWCLK           |            | PA30                          | JTAG                         |
| SAMD11_SWDIO           |            | PA31                          | JTAG                         |
| SAMD11_RST             |            | RST2                          | JTAG                         |
| NFC1                   |            | P1.02                         | NRF                          |
| NFC2                   |            | P1.03                         | NRF                          |
| Reinicialização        |            | nRF54_RESET                    | EN                           |
| BOTÃO DO USUÁRIO       |            | P0.00                         | Botão do usuário             |
| Seleção da porta do comutador de RF |            | P2.05                         | Comutar antena integrada     |
| Alimentação do comutador de RF |            | P2.03                         | Alimentação                  |
| AIN7_VBAT              |            | P1.14                         | Ler o valor da tensão BAT    |
| CHARGE_LED             |            | charge_LED                    | CHG-LED_Red                  |
| USER_LED               |            | P2.00                         | Luz do usuário               |


## Uso do nRF Connect SDK

O nRF Connect SDK (NCS) é um kit de desenvolvimento de software extensível e unificado da Nordic Semiconductor, projetado especificamente para criar aplicações sem fio de baixo consumo para dispositivos sem fio baseados nas séries Nordic nRF52, nRF53, nRF54, nRF70 e nRF91.

O NCS oferece um amplo ecossistema de aplicações de exemplo prontas para uso, pilhas de protocolos, bibliotecas e drivers de hardware projetados para simplificar o processo de desenvolvimento e acelerar a chegada ao mercado. Sua natureza modular e configurável oferece aos desenvolvedores flexibilidade para criar software com tamanho otimizado para dispositivos com memória limitada, bem como funcionalidades robustas para aplicações mais avançadas e complexas. O NCS é um projeto de código aberto hospedado no GitHub e oferece excelente suporte a ambientes de desenvolvimento integrado, como o Visual Studio Code.

### Usando o nRF Connect SDK no VSCode

<details>

<summary>Conhecimentos prévios sobre a instalação do nRF Connect SDK</summary>

Este documento detalha como instalar o ambiente de desenvolvimento do nRF Connect SDK em um computador com Windows 11. A seguir, apresentamos uma visão geral das ferramentas que precisam ser instaladas

- Instalar o VS Studio Code

  [Visual Studio Code - Edição de código redefinida](https://code.visualstudio.com/ )

- nRF Command Line Tools
- nRF Connect for Desktop
- Git

- Ninja

```cpp
ninja --version
```

- CMake

```cpp
cmake --version
```

- Zephyr SDK

```cpp
west --version
```

- nRF Connect SDK
- Plugin nRF Connect para VSCode

***Se você já o instalou no computador, pode verificar o número da versão da ferramenta usando o comando abaixo***

</details>

<Steppers>

<!-- #### Instalação do SEGGER J-Link v8.18
Baixe o instalador para sua plataforma em https://www.segger.com/downloads/jlink/#J-LinkSoftwareAndDocumentationPack. Execute o instalador; quando a janela “Select Optional Components” aparecer durante a instalação, marque “Install legacy USB driver for J-Link”, que é um componente necessário para alguns kits de desenvolvimento compatíveis.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/jlink2.png" style={{width:600, height:'auto'}}/></div>
#### Instale o nrfutil e os comandos de dispositivo do nrfutil.

- 2.1. Baixe um arquivo binário compatível com seu sistema operacional em https://www.nordicsemi.com/Products/Development-tools/nRF-Util/Download?lang=en#infotabs e salve-o na unidade de disco (por exemplo, no Windows). No Windows, salve-o como C:\nordic_tools\nrfutil.exe. 
Se estiver usando macOS ou Linux, salve-o em um diretório que tenha sido adicionado ao PATH do sistema (por exemplo, /usr/bin/). Nesse caso, você pode pular a etapa 2.2.

- 2.2. (Windows) Atualize o PATH do sistema para incluir o local onde o nrfutil está armazenado. Abra “Edit account environment variables” e adicione o caminho onde os binários do nrfutil estão armazenados (C:\nordic_tools\). 

- 2.3. Os binários do nrfutil que você acabou de baixar não contêm comandos pré-instalados. Nesta etapa, atualizaremos o núcleo do nrfutil e baixaremos os comandos de dispositivo.

- 2.3.1 Para garantir que temos a versão mais recente do nrfutil, execute o comando a seguir em um terminal (Prompt de Comando ou PowerShell). Não importa qual terminal você use, pois o nrfutil foi configurado globalmente na etapa 2.2.
```cpp
nrfutil self-upgrade
```

- 2.3.2 Instalação do comando de dispositivo do nrfutil 
Precisamos gravar o binário no kit de desenvolvimento usando o comando de dispositivo.
No terminal atualmente ativo, digite: nrfutil install device 
Você deverá ver a seguinte saída:
```cpp
[00:00:02] ###### 100% [Install packages] Install packages
```
-->

#### O VSCode configura a placa e compila o arquivo para gravação

Abra o VS Code e procure por nRF Connect for VS Code Extension Pack na central de plugins. Esse pacote instalará automaticamente outros plugins do VS Code necessários para o nRF Connect.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Learn8.png" style={{width:600, height:'auto'}}/></div>
<br />
A extensão nRF Connect for VS Code permite que desenvolvedores usem o popular ambiente de desenvolvimento integrado Visual Studio Code (IDE VS Code) para desenvolver, compilar, depurar e implantar aplicações embarcadas baseadas no nRF Connect SDK (kit de desenvolvimento de software) da Nordic. A extensão inclui ferramentas úteis de desenvolvimento, como uma interface de compilador, vinculador, sistema de compilação completo, depurador com suporte a RTOS, integração direta com o nRF Connect SDK, editor de visualização de árvore de dispositivos e terminal serial integrado.

O pacote de extensões nRF Connect para VS Code inclui os seguintes componentes:

- nRF Connect for VS Code: A extensão principal contém a interface entre o sistema de compilação e o nRF Connect SDK, além de uma interface para gerenciar a versão do nRF Connect SDK e o conjunto de ferramentas.
- nRF DeviceTree: Oferece suporte à linguagem de árvore de dispositivos e um editor de visualização de árvore de dispositivos.
- nRF Kconfig: Oferece suporte à linguagem Kconfig.
- nRF Terminal: Terminais seriais e RTT.
- Microsoft C/C++: Adiciona suporte à linguagem C/C++, incluindo recursos do IntelliSense.
- CMake: Suporte à linguagem CMake.
- GNU Linker Mapping Files: Suporte a arquivos de mapeamento do vinculador.
Podemos baixar qualquer versão desejada do nRF Connect SDK e seu conjunto de ferramentas por meio da extensão. A documentação completa do nRF Connect for VS Code está disponível em https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html.

#### Instalação do conjunto de ferramentas

O conjunto de ferramentas é uma coleção de ferramentas que trabalham juntas para compilar aplicações do nRF Connect SDK, incluindo montador, compilador, vinculador e componentes do CMake.
Na primeira vez que você abrir o nRF Connect for VS Code, será solicitado que instale o conjunto de ferramentas. Isso geralmente acontece se a extensão não detectar nenhum conjunto de ferramentas instalado no computador.
Clique em Install Toolchain e será exibida uma lista de versões do conjunto de ferramentas que podem ser baixadas e instaladas no computador. Selecione a versão do conjunto de ferramentas correspondente à versão do nRF Connect SDK que você pretende usar. Sempre recomendamos usar a versão mais recente identificada por uma tag do nRF Connect SDK.

Por padrão, o nRF Connect for VS Code exibe apenas a aba Released (ou seja, a versão estável) do conjunto de ferramentas. Se você estiver avaliando um novo recurso e quiser usar a aba Preview ou outro tipo de aba (por exemplo, Customer Sampling -cs), clique em "Show all toolchain versions", conforme mostrado abaixo:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/toolchain2.png" style={{width:800, height:'auto'}}/></div>

:::note
**O conjunto de ferramentas usado aqui é a versão 3.0.1 ou superior**
:::

#### Instalação do nRF Connect SDK

Na extensão nRF Connect para VS Code, clique em Manage SDK. No menu Manage SDK, podemos instalar ou desinstalar versões do nRF Connect SDK. Como esta é a primeira vez que usamos a extensão, a interface mostrará apenas duas opções.

Ao clicar em Install SDK, serão listadas todas as versões disponíveis do nRF Connect SDK que podem ser baixadas e instaladas localmente. Selecione a versão do nRF Connect SDK necessária para o desenvolvimento do seu projeto.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/install_sdk.png" style={{width:800, height:'auto'}}/></div>

Se você tiver aberto a pasta do SDK no VS Code, verá Manage west workspace em vez da opção de menu Manage SDK. Para resolver esse problema, abra outra janela ou pasta no VS Code.

:::note
**O nRF Connect SDK usado aqui é a versão 3.0.1 ou superior**
:::

:::tip
Se você não vir nenhuma dessas opções, verifique se a versão mais recente do pacote de extensões nRF Connect for VS Code está instalada.
É importante observar que o nRF Connect SDK é independente de IDE, o que significa que você pode optar por usar qualquer IDE ou nenhuma. O nRF Connect SDK está disponível por meio da linha de comando https://www.nordicsemi.com/Products/Development-tools/nRF-Util (nrfutil). A interface de linha de comando (CLI) do nrfutil baixará e instalará o nRF Connect. No entanto, recomendamos fortemente usar nossa extensão nRF Connect for VS Code com o VS Code, pois ela integra não apenas uma interface gráfica de usuário (GUI) conveniente e uma interface de linha de comando (CLI) eficiente, mas também inclui vários recursos que simplificarão bastante o desenvolvimento de firmware. Configurar outras IDEs para trabalhar com o nRF Connect SDK exige etapas manuais adicionais que estão fora do escopo deste curso.
:::

#### Criação de programas do usuário

Neste exercício, escreveremos uma aplicação simples baseada no exemplo blinky para controlar LEDs piscantes em uma placa de desenvolvimento. O mesmo se aplica a todas as placas de desenvolvimento compatíveis da Nordic Semiconductor (séries nRF54, nRF53, nRF52, nRF70 ou nRF91). O objetivo é garantir que todas as ferramentas necessárias para compilar e gravar o exemplo estejam configuradas corretamente. O foco é aprender a criar uma aplicação, compilá-la e gravá-la em uma placa de desenvolvimento com chip Nordic usando o modelo “Copy Example”!

- No VS Code, clique no ícone da extensão nRF Connect. Na visualização Welcome, clique em Create New Application.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project1.png" style={{width:800, height:'auto'}}/></div>

- Digite blinky na barra de pesquisa e selecione o segundo exemplo Blinky (caminho zephyr/samples/basic/blinky), conforme mostrado abaixo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project2.png" style={{width:800, height:'auto'}}/></div>

O exemplo Blinky fará o LED1 da placa de desenvolvimento piscar continuamente.
Nossa primeira aplicação será baseada no exemplo Blinky. O exemplo Blinky é derivado do bloco de modelo Zephyr no nRF Connect SDK, por isso você verá o nome zephyr no caminho do exemplo: zephyr\samples\basic\blinky.

#### Adicionar a placa XIAO nRF54L15

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/zephyr/nrf" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Baixar as bibliotecas</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

Para começar, **clone o repositório pelo link do GitHub** `git clone https://github.com/Seeed-Studio/platform-seeedboards.git` na pasta local de sua preferência. Após a clonagem, acesse o diretório `platform-seeedboards/zephyr/`. **Guarde o caminho desta pasta `zephyr`**;

Para configurar sua placa para o nRF Connect no VS Code, siga estas etapas:

- Abra o VS Code e acesse Settings.

- Digite nRF Connect na caixa de pesquisa.

- Encontre o item de configuração Board Roots e clique em Edit in settings.json.

- Adicione o caminho `zephyr` do arquivo baixado da placa XIAO nRF54L15 ao array boardRoots.

<!-- <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/config1.jpg" style={{width:600, height:'auto'}}/></div> -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board1.png" style={{width:800, height:'auto'}}/></div>

- Na visualização do aplicativo, clique em Add Build Configuration abaixo do nome do aplicativo.

- Selecione o modelo da XIAO nRF54L15 em Board target e o arquivo prj.config padrão em Base configuration files. Por fim, clique em `Generate and Build` para compilar o arquivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board2.png" style={{width:800, height:'auto'}}/></div>

#### Baixar o plug-in de gravação

<Tabs>
<TabItem  value="window" label="Windows" default>

**Plug-ins adicionais:**

No Windows, usaremos o gerenciador de pacotes Chocolatey para instalar o OpenOCD.

**1.Abra o PowerShell (execute como administrador):**

- Na barra de pesquisa do Windows, digite "PowerShell".
- Clique com o botão direito em "Windows PowerShell" e selecione "Run as administrator".

**2.Verifique a política de execução do PowerShell:**

- Digite `Get-ExecutionPolicy` e pressione Enter.
- Digite `Get-ExecutionPolicy -List` e pressione Enter.

**3.Instale o Chocolatey:**

- Cole e execute o seguinte comando:

```cpp
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

Este comando ignora a política de execução da sessão atual do PowerShell e instala o Chocolatey. Após a instalação, feche e reabra a janela do PowerShell (ainda como administrador).

**4.Instale o OpenOCD:**

- Na nova janela do PowerShell (como administrador), digite:

```cpp
choco install openocd
```

**5.Verifique a instalação do OpenOCD:**

- Digite `Get-Command openocd` e pressione Enter.

- Se a instalação for bem-sucedida, este comando exibirá o caminho para openocd.exe.

</TabItem>

<TabItem value="mac" label="Mac OS" default>

**Plug-ins adicionais:**

No macOS, usaremos o gerenciador de pacotes Homebrew para instalar as ferramentas necessárias.

**1.Instale o Homebrew (caso ainda não esteja instalado):**

- Abra o Terminal.app.

- Execute o seguinte comando:

```cpp
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

- Siga as instruções na tela; talvez seja necessário inserir a senha de usuário do macOS. Após a instalação, execute os comandos indicados pelo terminal para adicionar o Homebrew à variável de ambiente PATH `(e.g., eval "$(/opt/homebrew/bin/brew shellenv)")`. Em seguida, feche e reabra o terminal.

**2.Instale o Ccache:**

No terminal, digite:

```cpp
brew install ccache
```

**3.Instale o OpenOCD:**

No terminal, digite:

```cpp
brew install openocd
```

**4.Verifique a instalação do OpenOCD::**

- Digite `which openocd` e pressione Enter.

- Se a instalação for bem-sucedida, este comando exibirá o caminho para o executável `openocd`.

</TabItem>

</Tabs>

#### Gravação do programa com West Flash

- Abra o terminal nRF

- Basta inserir o comando `west flash` para gravar o dispositivo. O caminho destacado em vermelho indica a localização do arquivo .elf compilado. Você pode usar esse mesmo caminho para encontrar o arquivo .hex correspondente, adequado para programação com um depurador J-Link.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/west_flash_1.png" style={{width:800, height:'auto'}}/></div>

:::tip
Se ocorrer um erro no west flash, isso significa que há um conflito com o plug-in CMake no VS Code e você precisa removê-lo.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/error.jpg" style={{width:800, height:'auto'}}/></div>
:::

Quando o programa é gravado com sucesso na Seeed Studio XIAO nRF54L15 Sense, o indicador de usuário da placa pisca continuamente em verde. Se a sua placa apresentar o mesmo comportamento, a gravação foi bem-sucedida!🎊

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/light3.gif" style={{width:400, height:'auto'}}/></div>

#### Explicação do programa Blinky

```cpp
/*
 * Copyright (c) 2016 Intel Corporation
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <stdio.h>
#include <zephyr/kernel.h>
#include <zephyr/drivers/gpio.h>

/* 1000 msec = 1 sec */
#define SLEEP_TIME_MS   1000

/* The devicetree node identifier for the "led0" alias. */
#define LED0_NODE DT_ALIAS(led0)

/*
 * A build error on this line means your board is unsupported.
 * See the sample documentation for information on how to fix this.
 */
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

int main(void)
{
int ret;
bool led_state = true;

if (!gpio_is_ready_dt(&led)) {
  return 0;
}

ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
if (ret < 0) {
  return 0;
}

while (1) {
  ret = gpio_pin_toggle_dt(&led);
  if (ret < 0) {
    return 0;
  }

  led_state = !led_state;
  printf("LED state: %s\n", led_state ? "ON" : "OFF");
  k_msleep(SLEEP_TIME_MS);
}
return 0;
}
```

**Definição do dispositivo LED**:

- `#define LED0_NODE DT_ALIAS(led0)`: Obtém o identificador do nó da árvore de dispositivos para o alias "led0", permitindo referenciar o LED independentemente do hardware.
- `static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios)`: Cria uma estrutura de especificação GPIO (`led`) usando o nó da árvore de dispositivos, contendo detalhes de hardware (pino, porta) do LED. Um erro de compilação aqui indica hardware não compatível.

**Inicialização da função main()**：

- **Configuração de variáveis**:
  - `int ret`: Armazena os valores de retorno das funções para verificar o sucesso das operações.
  - `bool led_state = true`: Acompanha o estado do LED (inicializado como "LIGADO").

- **Verificação de prontidão do GPIO**:
  - `if (!gpio_is_ready_dt(&led)) { return 0; }`: Verifica se o hardware GPIO do LED está pronto (por exemplo, se o driver foi carregado). Encerra se não estiver pronto.

- **Configuração do GPIO**:
  - `ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE)`: Configura o pino GPIO do LED como uma saída ativa em nível alto.
  - Encerra em caso de falha (`ret < 0`) para evitar operações inválidas.

**Laço principal**:
Executa um laço infinito `while (1)` para alternar o LED periodicamente:

- **Alternar o estado do LED**:
  - `ret = gpio_pin_toggle_dt(&led)`: Inverte a saída GPIO do LED (LIGADO ↔ DESLIGADO). Encerra em caso de falha.

- **Atualizar o acompanhamento do estado**:
  - `led_state = !led_state`: Sincroniza o indicador de estado do software com o estado do hardware.

- **Registro e espera**:
  - `printf("LED state: %s\n", led_state ? "ON" : "OFF")`: Exibe o estado atual do LED pela saída serial.
  - `k_msleep(SLEEP_TIME_MS)`: Faz uma pausa de 1000 ms (1 segundo) usando a função de espera do RTOS do Zephyr, controlando a frequência de piscagem.

#### Aprofundamento no funcionamento interno do nRF Connect SDK

Se quiser entender melhor os princípios internos do nRF Connect SDK, consulte os seguintes cursos:

- [**Fundamentos do nRF Connect SDK**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-fundamentals/)

- [**nRF Connect SDK intermediário**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-intermediate/)

- [**nRF Connect para VS Code**](https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html)

</Steppers>

## Restaurar as configurações de fábrica

Para as placas XIAO nRF54L15, é fornecido um script de restauração de fábrica para recuperar a placa de um estado problemático (por exemplo, quando não é possível fazer o upload devido à proteção contra gravação da NVM interna). Esse script apagará toda a memória flash e gravará um firmware de fábrica.
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/scripts/factory_reset" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Restauração de fábrica</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

**Localização**
Os scripts estão localizados no diretório scripts/factory_reset/.
**Uso**
O script criará e gerenciará automaticamente um ambiente virtual Python local para instalar as ferramentas necessárias, permitindo sua execução imediata.

### Windows

- Para Windows: acesse o diretório scripts/factory_reset e execute:

```cpp
.\factory_reset.bat
```

### Linux-macOS
- Para Linux e macOS: acesse o diretório scripts/factory_reset e execute:

```cpp
bash factory_reset.sh
```

## Modo de comutação sem fio

Este exemplo demonstra como controlar o comutador de RF no Seeed Studio XIAO nRF54L15 para alternar entre a antena integrada 

:::
O exemplo a seguir funciona tanto no PlatformIO quanto no nRF Connect SDK. Ele pode ser usado diretamente no PlatformIO, enquanto o SDK exige a adição manual de arquivos. Consulte este [link](https://wiki.seeedstudio.com/pt-br/xiao_nrf54l15_sense_getting_started/#placa-alimentada-por-bateria)
:::

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/IN_antenna.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:400, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Antena externa</em></p>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-rfsw" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Baixe as bibliotecas</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

- Antena de cerâmica e uma antena externa.

- Pressione o botão do usuário (SW0) para alternar entre as antenas de cerâmica e externa.

- O LED do usuário indica a antena selecionada no momento (LED aceso para a externa, LED apagado para a de cerâmica).

- A antena padrão na inicialização pode ser configurada em prj.conf.

```cpp
/*
 * Copyright (c) 2024 Seeed Technology Co.,Ltd
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <zephyr/kernel.h>
#include <zephyr/device.h>
#include <zephyr/drivers/gpio.h>
#include <zephyr/logging/log.h>
#include <zephyr/devicetree.h>

LOG_MODULE_REGISTER(app, CONFIG_LOG_DEFAULT_LEVEL);

/* Devicetree node identifiers */
#define RFSW_REGULATOR_NODE DT_NODELABEL(rfsw_ctl)
#define SW0_NODE            DT_ALIAS(sw0)
#define LED0_NODE           DT_ALIAS(led0)

/* State variables */
static uint8_t onoff_flag = 0;
#ifdef CONFIG_DEFAULT_ANTENNA_EXTERNAL
static bool is_external_antenna = true;
#else
static bool is_external_antenna = false;
#endif

/* GPIO device specs */
/* Manually build gpio_dt_spec for rfsw_ctl */
static const struct gpio_dt_spec rfsw_gpio = {
	.port = DEVICE_DT_GET(DT_GPIO_CTLR(RFSW_REGULATOR_NODE, enable_gpios)),
	.pin = DT_GPIO_PIN(RFSW_REGULATOR_NODE, enable_gpios),
	.dt_flags = DT_GPIO_FLAGS(RFSW_REGULATOR_NODE, enable_gpios),
};
static const struct gpio_dt_spec button = GPIO_DT_SPEC_GET(SW0_NODE, gpios);
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

/* Button callback data */
static struct gpio_callback button_cb_data;

/* Forward declarations */
void button_pressed(const struct device *dev, struct gpio_callback *cb, uint32_t pins);
void update_antenna_switch(void);

/* Function to update antenna switch and LED */
void update_antenna_switch(void)
{
    int ret;
    is_external_antenna = !is_external_antenna;

    if (is_external_antenna) {
        /* Switch to external antenna */
        LOG_INF("Switching to External Antenna");

        // To get a physical high level (Inactive state), we need to set the logic to '0'
        ret = gpio_pin_set_dt(&rfsw_gpio, 0); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }

        // Turn on the LED (set 0 for on)
        ret = gpio_pin_set_dt(&led, 0); 
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }

    } else {
        /* Switch back to ceramic antenna */
        LOG_INF("Switching to Ceramic Antenna");

        // To get a physical low level (Active state), we need to set the logic to '1'
        ret = gpio_pin_set_dt(&rfsw_gpio, 1); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }

        // Turn off the LED (set 1 for off)
        ret = gpio_pin_set_dt(&led, 1);
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }
}

/* Button pressed callback function */
void button_pressed(const struct device *dev, struct gpio_callback *cb,
                    uint32_t pins)
{
    update_antenna_switch();
}

int main(void)
{
    int ret;

    /* Check if GPIO devices are ready */
    if (!gpio_is_ready_dt(&rfsw_gpio)) {
        LOG_ERR("RF switch control GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&button)) {
        LOG_ERR("Button GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&led)) {
        LOG_ERR("LED GPIO not ready\n");
        return -1;
    }

    /* Configure GPIO pins */
    ret = gpio_pin_configure_dt(&rfsw_gpio, GPIO_OUTPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring rfsw-ctl: %d\n", ret);
        return ret;
    }

    /* Configure LED as output, default off */
    ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring LED: %d\n", ret);
        return ret;
    }

    /* Set initial LED state based on antenna selection */
    if (is_external_antenna) {
        // External antenna
        LOG_INF("Initial state: External Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 0);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 0);  // Turn on LED
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }
    } else {
        // Ceramic antenna
        LOG_INF("Initial state: Ceramic Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 1);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 1);  // Turn off LED
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }

    /* Configure button as input */
    ret = gpio_pin_configure_dt(&button, GPIO_INPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring button: %d\n", ret);
        return ret;
    }

    /* Configure button interrupt */
    ret = gpio_pin_interrupt_configure_dt(&button, GPIO_INT_EDGE_TO_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring button interrupt: %d\n", ret);
        return ret;
    }

    /* Initialize button callback */
    gpio_init_callback(&button_cb_data, button_pressed, BIT(button.pin));
    gpio_add_callback(button.port, &button_cb_data);

    LOG_INF("Antenna switch example started. Press SW0 to switch.\n");
    return 0;
}
```

:::tip
Se desejar alternar entre a antena externa e a interna, você precisará modificar o arquivo zephyr/prj.conf.,
Descomente # CONFIG_DEFAULT_ANTENNA_EXTERNAL=y para ativar a antena externa. Se estiver usando a antena interna, comente a linha.
:::

```cpp
CONFIG_GPIO=y
CONFIG_SERIAL=y
CONFIG_LOG=y
CONFIG_CONSOLE=y
CONFIG_UART_CONSOLE=y
CONFIG_SHELL_BACKEND_SERIAL=y
CONFIG_SHELL_BACKEND_DUMMY=n
CONFIG_PM_DEVICE=y
CONFIG_NRFX_POWER=y
CONFIG_POWEROFF=y

CONFIG_BT=y
CONFIG_BT_PERIPHERAL=y
CONFIG_BT_DEVICE_NAME="zephyr-ble"

# Enable this option to default to external antenna
# CONFIG_DEFAULT_ANTENNA_EXTERNAL=y
```



## Acesse os pinos J-Link para gravar um programa

Se quiser usar o JLink para programação, siga as etapas abaixo. No entanto, sugerimos que você use a porta serial integrada à placa Seeed Stduio XIAO nRF54L15 para programar, pois será muito mais conveniente.

**Hardware necessário**

- [Seeed Studio XIAO nRF54L15](https://www.seeedstudio.com/Seeed-XIAO-BLE-Sense-nRF52840-p-5253.html)
- [Jlink](https://www.segger.com/downloads/jlink/)

:::tip
Você precisa baixar a versão mais recente do J-Link para ter suporte à placa do modelo nRF54L15.
:::

**Software necessário**

É necessário baixar o software [Segger](https://www.segger.com/downloads/jlink/) no site.

- **Etapa 1.** Use o Jlink para conectar os pinos abaixo:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link.png" alt="pir" width={250} height="auto" /></p>

- **Etapa 2.** Inicie o J-Flash e procure por nRF54L15_M33, criando um novo projeto:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link4.jpg" alt="pir" width={700} height="auto" /></p>

- **Etapa 3.** Clique em "Target" e selecione "Connect".

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link3.jpg" alt="pir" width={700} height="auto" /></p>

- **Etapa 4.** Arraste o arquivo bin ou [hex](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/zephyr.hex) para o software. Em seguida, pressione F4 e F5 nessa ordem. A regravação está concluída.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link2.jpg" alt="pir" width={700} height="auto" /></p>

## Placa alimentada por bateria

O XIAO nRF54L15 possui um chip de gerenciamento de energia integrado que permite alimentá-lo de forma independente usando uma bateria ou carregar a bateria pela porta USB do XIAO nRF54L15.

Se quiser conectar uma bateria ao XIAO, recomendamos adquirir uma bateria de lítio recarregável de 3,7 V de qualidade. Ao soldar a bateria, tenha cuidado para distinguir os terminais positivo e negativo.

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_connect.jpg" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:500, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Esquema de conexão da bateria</em></p>
</div>

**Instruções para o uso de baterias:**

1. Use baterias qualificadas que atendam às especificações.
2. O XIAO pode ser conectado ao computador por um cabo de dados enquanto usa a bateria. O XIAO possui um chip de proteção de circuito integrado, garantindo a segurança.
3. O XIAO nRF54L15 não terá nenhum LED aceso quando estiver alimentado por bateria (a menos que você tenha escrito um programa específico). Não avalie se o XIAO nRF54L15 está funcionando pelo estado do LED; verifique seu funcionamento de acordo com o programa.

Também projetamos uma luz indicadora vermelha para informar ao usuário o estado atual do carregamento da bateria.

<!-- 1. Quando o XIAO nRF54L15 não está conectado à bateria, a luz vermelha acende quando o cabo Type-C é conectado e apaga após 30 segundos.
2. A luz vermelha pisca quando a bateria e o cabo Type-C estão conectados para carregamento.
3. Quando a bateria é totalmente carregada pela conexão Type-C, a luz vermelha apaga. -->

:::caution
Ao soldar, tome cuidado para não causar curto-circuito entre os terminais positivo e negativo e danificar a bateria e o equipamento.
:::

### Guia de alimentação

A tabela abaixo resume quais entradas de alimentação mantêm ativo o coprocessador SAMD11 integrado de depuração/UART na revisão anterior do hardware e na V1.2.

| Fonte de alimentação | SAMD11 da revisão anterior | SAMD11 da V1.2 | Orientações |
| --- | --- | --- | --- |
| USB-C 5 V | Alimentado | Alimentado | Use para programação, comunicação serial USB e carregamento de uma bateria conectada. |
| Pino lateral <code>5V</code> / <code>VBUS</code> | Não alimentado ativamente | Alimentado | Aceita uma entrada regulada de 5 V. Na V1.2, esse caminho também alimenta o carregador, permitindo carregar uma bateria conectada. |
| Contatos traseiros <code>BAT</code> | Não alimentado ativamente | Não alimentado ativamente | Conecte uma bateria recarregável de íons de lítio/LiPo de célula única de 3,7 V, com a polaridade correta. Use esta entrada para operação autônoma por bateria e medição de baixo consumo. |

- Na V1.2, quando a placa é alimentada apenas pelos contatos BAT, o pino lateral <code>5V</code> / <code>VBUS</code> não fornece uma saída utilizável de 5 V.
- Na revisão anterior do hardware, quando a placa é alimentada apenas por bateria, o pino lateral de 5 V pode apresentar uma leitura próxima à tensão da bateria, mas não é uma saída estável de 5 V.
- Para medições de baixo consumo na V1.2, alimente a placa pelos contatos traseiros BAT com uma fonte nominal de 3,7 V e desconecte o USB-C, o pino lateral 5V/VBUS e quaisquer outras conexões externas no caminho de carregamento da bateria.

A corrente de carga definida no esquema da V1.2 é de 200 mA; a corrente de carga real depende do estado de carregamento.

### Detecção da tensão da bateria
:::tip

Na V1.2, o UM3204H integrado isola os sinais entre o nRF54L15 e o SAMD11, eliminando o caminho de alimentação reversa pela UART tratado pela solução alternativa abaixo. O firmware da V1.2 usado com bateria não precisa desativar a UART apenas por causa desse problema histórico de inicialização a frio. Quando a placa é alimentada apenas por BAT, o SAMD11 integrado não é alimentado ativamente; use um depurador SWD externo com suporte a RTT se precisar de registros.

:::

<strong>Revisão anterior do hardware — solução alternativa histórica para UART</strong>

Se uma placa da revisão anterior inicializar pelo USB-C, mas não inicializar após a remoção completa da alimentação quando apenas a bateria for reconectada, verifique se o firmware habilita a UART integrada de conversão USB para serial. No hardware anterior, os sinais UART do nRF54L15 e do SAMD11 são conectados diretamente. Com alimentação apenas por BAT, o SAMD11 não alimentado pode receber alimentação reversa por esses sinais e interferir na inicialização a frio. Isso afeta apenas a UART integrada de conversão USB para serial/depuração, não os pinos laterais <code>D6/TX</code> e <code>D7/RX</code> da UART do usuário.

Para manter os registros durante a depuração em bancada via USB e ainda gerar uma compilação para uso com bateria no hardware anterior, gerencie duas configurações de compilação:

<strong>Cenário A: depuração em bancada via USB (revisão anterior do hardware)</strong>

Crie um arquivo chamado <code>prj_uart.conf</code> no diretório do projeto para habilitar temporariamente a UART para depuração.

```ini
# Enable UART for USB debugging (earlier hardware revision)
CONFIG_SERIAL=y
CONFIG_UART_CONSOLE=y
```

Compile com a sobreposição:

```bash
west build -p always -d build_uart -b xiao_nrf54l15/nrf54l15/cpuapp . -DOVERLAY_CONFIG="prj_uart.conf"
```

<strong>Cenário B: uso com bateria (revisão anterior do hardware)</strong>

Modifique o arquivo principal <code>prj.conf</code> para desativar a UART na compilação para uso com bateria.

```ini
CONFIG_SERIAL=n
CONFIG_UART_CONSOLE=n

# Optional: view logs through an SWD debugger with RTT support
CONFIG_USE_SEGGER_RTT=y
CONFIG_RTT_CONSOLE=y
CONFIG_LOG=y
CONFIG_LOG_BACKEND_RTT=y
```

Compile normalmente sem a sobreposição:

```bash
west build -p always -d build_batt -b xiao_nrf54l15/nrf54l15/cpuapp .
```

:::caution
<code>CONFIG_SERIAL=n</code> também desativa outros periféricos UART usados pela aplicação. Aplique essa configuração apenas à compilação para uso com bateria na revisão anterior do hardware. Ela não é necessária na V1.2 apenas para resolver o problema histórico de alimentação reversa do SAMD11.
:::

O XIAO nRF54L15 integra um recurso de detecção da tensão da bateria que gerencia eficientemente as medições de energia da bateria usando a chave de carga TPS22916CYFPR. Este guia se concentrará na análise da implementação em software da detecção da bateria **(especialmente o código main.c)** e mostrará como implantar e usar facilmente esse recurso em um ambiente PlatformIO, evitando a complexidade do Zephyr NCS SDK.

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_A.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:600, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Esquema de detecção da bateria</em></p>
</div>

O que o chip TPS22916CYFPR faz:

- É uma chave de alimentação inteligente que controla a conexão e a desconexão da tensão da bateria conforme a necessidade. Quando é necessário medir a tensão da bateria, ela é ativada, conectando a bateria ao circuito divisor de tensão; quando a medição não é necessária, ela é desativada, interrompendo a conexão.

- Para que serve esse recurso?
Por meio desse mecanismo de comutação sob demanda, o chip reduz significativamente o consumo desnecessário de corrente e prolonga efetivamente a vida útil da bateria. Em conjunto com o circuito divisor de tensão subsequente e o ADC (conversor analógico-digital) do nRF54L15, o XIAO nRF54L15 consegue monitorar com precisão a carga restante da bateria, contribuindo para otimizar a autonomia de aplicações de baixo consumo alimentadas por bateria, como dispositivos IoT.

:::note
O código de exemplo a seguir foi desenvolvido para o PlatformIO, mas também é compatível com o nRF Connect SDK.

Usando o XIAO nRF54L15 no PlatformIO
Se quiser usar o XIAO nRF54L15 no PlatformIO, consulte este tutorial para configurá-lo: [Configuração do XIAO nRF54L15 no PlatformIO](https://wiki.seeedstudio.com/pt-br/xiao_nrf54l15_with_platform_io/).

:::
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-battery" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Baixar a biblioteca</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-0.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

### Adicionar a sobreposição e modificar o arquivo conf

Se quiser usar esta rotina de bateria no nRF Connect SDK, você precisará adicionar app.overlay e modificar o arquivo prj.conf.

- Crie um novo arquivo chamado `app.overlay` no diretório do projeto. Em seguida, cole o código abaixo nele e, por fim, pressione Ctrl + S para salvar.

  - O arquivo de sobreposição estende a camada de descrição do hardware e personaliza as conexões físicas do hardware por meio da árvore de dispositivos. Ele não modifica a lógica do código, mas declara os detalhes reais do hardware para garantir que o driver possa inicializar corretamente o dispositivo físico.
<br />
  <details>

  <summary>Código de app.overlay</summary>

  ```cpp
  / {
  /*
    * @brief Device Tree Overlay for XIAO nRF54L15
    *
    * This file customizes the base board device tree to configure
    * peripherals for a specific application, including:
    * - User-defined ADC channels
    * - PWM-controlled LED
    * - Buttons and a relay
    * - E-paper display (UC8179) via SPI
    * - OLED display (SSD1306) via I2C
    *
    * To switch between the two displays, simply uncomment one and comment
    * out the other in the "chosen" node below.
    */

  /************************************************************
    * Aliases for easy access to devices in application code
    ************************************************************/
  aliases {
    pwm-led = &pwm0_led0;
    sw1 = &xiao_button0;
    relay0 = &xiao_relay0;
  };

  /************************************************************
    * Display selection (choose one if multiple)
    ************************************************************/
  chosen {
    zephyr,display = &uc8179_7inch5_epaper_gdew075t7;
    zephyr,display = &ssd1306_128x64;
  };

  /************************************************************
    * PWM LED, Button, and Relay configuration
    ************************************************************/
  pwm_leds {
    compatible = "pwm-leds";
    pwm0_led0: my_pwm_led {
      // PWM channel 0 on PWM instance 20
      // PWM_MSEC(20) sets a period of 20ms
      pwms = <&pwm20 0 PWM_MSEC(20) PWM_POLARITY_NORMAL>;
      status = "okay";
    };
  };

  buttons {
    compatible = "gpio-keys";
    xiao_button0: button_0 {
      // Connect to the XIAO nRF54L15 pin D1
      // GPIO_PULL_UP ensures the pin is high when the button is not pressed
      // GPIO_ACTIVE_LOW means the button press drives the pin low
      gpios = <&xiao_d 1 (GPIO_PULL_UP | GPIO_ACTIVE_LOW)>;
      zephyr,code = <INPUT_KEY_0>;
    };
  };

  relay {
    compatible = "gpio-leds";
    xiao_relay0: relay_0 {
      // Connect to the XIAO nRF54L15 pin D0
      gpios = <&xiao_d 0 GPIO_ACTIVE_HIGH>;
    };
  };

  /************************************************************
    * Local nodes that don't modify existing ones
    ************************************************************/
  zephyr,user {
    io-channels = <&adc 0>, <&adc 1>, <&adc 2>, <&adc 3>,
            <&adc 4>, <&adc 5>, <&adc 6>, <&adc 7>;
  };

  // MIPI-DBI SPI interface for the E-paper display
  mipi_dbi_xiao_epaper {
    compatible = "zephyr,mipi-dbi-spi";
    spi-dev = <&xiao_spi>;
    // D3 pin for Data/Command control
    dc-gpios = <&xiao_d 3 GPIO_ACTIVE_HIGH>;
    // D0 pin for Reset
    reset-gpios = <&xiao_d 0 GPIO_ACTIVE_LOW>;
    write-only;
    #address-cells = <1>;
    #size-cells = <0>;

    uc8179_7inch5_epaper_gdew075t7: uc8179@0 {
      compatible = "gooddisplay,gdew075t7", "ultrachip,uc8179";
      // Max SPI frequency for the display
      mipi-max-frequency = <4000000>;
      reg = <0>;
      width = <800>;
      height = <480>;
      // D2 pin for Busy signal from the display
      busy-gpios = <&xiao_d 2 GPIO_ACTIVE_LOW>;
      softstart = [17 17 17 17];
      full {
        pwr = [07 07 3f 3f];
        cdi = <07>;
        tcon = <0x22>;
      };
    };
  };
  };

  /************************************************************
  * Device fragments (modifying nodes from the base board DTS)
  ************************************************************/
  // PWM instance 20
  &pwm20 {
  status = "okay";
  pinctrl-0 = <&pwm20_default>;
  pinctrl-1 = <&pwm20_sleep>;
  pinctrl-names = "default", "sleep";
  };

  // GPIO pin control
  &pinctrl {
  pwm20_default: pwm20_default {
    group1 {
      // Configure PWM channel 0 on P1.04 pin (Pin D0)
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
    };
  };

  pwm20_sleep: pwm20_sleep {
    group1 {
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
      low-power-enable;
    };
  };
  };

  // PDM instance 20 for DMIC
  dmic_dev: &pdm20 {
  status = "okay";
  };

  // Power configuration
  &pdm_imu_pwr {
  /delete-property/ regulator-boot-on;
  };

  // UART instance 20
  &uart20 {
  current-speed = <921600>;
  };

  // SPI peripheral
  &xiao_spi {
  status = "okay";
  // D1 pin for Chip Select
  cs-gpios = <&xiao_d 1 GPIO_ACTIVE_LOW>;
  };

  // I2C peripheral
  &xiao_i2c {
  status = "okay";
  zephyr,concat-buf-size = <2048>;

  ssd1306_128x64: ssd1306@3c {
    compatible = "solomon,ssd1306fb";
    reg = <0x3c>;
    width = <128>;
    height = <64>;
    segment-offset = <0>;
    page-offset = <0>;
    display-offset = <0>;
    multiplex-ratio = <63>;
    segment-remap;
    com-invdir;
    prechargep = <0x22>;
  };
  };
  ```

  </details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_overlay1.png" style={{width:800, height:'auto'}}/></div>

- Adicione o conteúdo a seguir ao arquivo prj.conf

  - O prj.conf é o arquivo de configuração principal do projeto Zephyr. Ele é gerenciado pelo sistema Kconfig para selecionar as funções de software durante a compilação. Ele determina quais drivers (como ADC, display e Bluetooth), middleware (como LVGL) e serviços do sistema (como registro de logs e gerenciamento de memória) são incluídos no firmware e define seus parâmetros de comportamento (como nível de log e tamanho do heap). Por fim, pressione Ctrl + S para salvar.
<br />
  <details>

  <summary>Código do prj.conf</summary>

    ```python
    # =========================================================
    # Basic system configuration
    # =========================================================
    CONFIG_GPIO=y
    CONFIG_I2C=y
    CONFIG_ADC=y
    CONFIG_ADC_ASYNC=y
    CONFIG_PWM=y
    CONFIG_SENSOR=y
    CONFIG_INPUT=y

    # =========================================================
    # Power management
    # =========================================================
    CONFIG_PM_DEVICE=y
    CONFIG_NRFX_POWER=y
    CONFIG_POWEROFF=y
    CONFIG_HWINFO=y
    CONFIG_CRC=y

    # =========================================================
    # Serial port and console configuration
    # =========================================================
    CONFIG_SERIAL=y
    CONFIG_CONSOLE=y
    CONFIG_STDOUT_CONSOLE=y
    CONFIG_UART_CONSOLE=y
    CONFIG_UART_ASYNC_API=y
    CONFIG_UART_INTERRUPT_DRIVEN=y
    CONFIG_UART_NRFX_UARTE_ENHANCED_RX=y
    CONFIG_CBPRINTF_FP_SUPPORT=y

    # =========================================================
    # Log and Debugging
    # =========================================================
    CONFIG_LOG=y
    CONFIG_LOG_PRINTK=y
    CONFIG_LOG_MODE_IMMEDIATE=y
    CONFIG_LOG_DEFAULT_LEVEL=3
    CONFIG_PWM_LOG_LEVEL_DBG=y
    CONFIG_PRINTK=y

    # =========================================================
    #  Memory and Stack
    # =========================================================
    CONFIG_MAIN_STACK_SIZE=4096
    CONFIG_HEAP_MEM_POOL_SIZE=16384
    CONFIG_NEWLIB_LIBC=y
    CONFIG_NEWLIB_LIBC_FLOAT_PRINTF=y

    # =========================================================
    # Bluetooth configuration
    # =========================================================
    CONFIG_BT=y
    CONFIG_BT_PERIPHERAL=y
    CONFIG_BT_DEVICE_NAME="zephyr-ble"

    # =========================================================
    # Audio configuration
    # =========================================================
    CONFIG_AUDIO=y
    CONFIG_AUDIO_DMIC=y

    # =========================================================
    # Display and Graphics
    # =========================================================
    CONFIG_DISPLAY=y
    CONFIG_MIPI_DBI_SPI=y
    CONFIG_SSD1306=y
    CONFIG_CHARACTER_FRAMEBUFFER=y

    # LVGL Graphics Library
    CONFIG_LVGL=y
    CONFIG_LV_Z_MEM_POOL_SIZE=49152
    CONFIG_LV_Z_SHELL=y
    CONFIG_LV_USE_MONKEY=y
    CONFIG_LV_USE_LABEL=y
    CONFIG_LV_COLOR_DEPTH_1=y
    CONFIG_LV_FONT_MONTSERRAT_12=y
    CONFIG_LV_FONT_MONTSERRAT_14=y
    CONFIG_LV_FONT_MONTSERRAT_16=y
    CONFIG_LV_FONT_MONTSERRAT_18=y
    CONFIG_LV_FONT_MONTSERRAT_24=y
    CONFIG_LV_USE_FONT_COMPRESSED=y

    # =========================================================
    # Shell configuration
    # =========================================================
    CONFIG_SHELL=y
    CONFIG_SHELL_BACKEND_DUMMY=y
    ```

  </details>

  <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_prj1.png" style={{width:800, height:'auto'}}/></div>

### Código principal

```cpp
#include <inttypes.h>
#include <stddef.h>
#include <stdint.h>
#include <zephyr/device.h>
#include <zephyr/devicetree.h>
#include <zephyr/drivers/regulator.h>
#include <zephyr/drivers/adc.h>
#include <zephyr/kernel.h>


#if !DT_NODE_EXISTS(DT_PATH(zephyr_user)) || \
 !DT_NODE_HAS_PROP(DT_PATH(zephyr_user), io_channels)
#error "No suitable devicetree overlay specified"
#endif

#define DT_SPEC_AND_COMMA(node_id, prop, idx) \
 ADC_DT_SPEC_GET_BY_IDX(node_id, idx),

/* Data of ADC io-channels specified in devicetree. */
static const struct adc_dt_spec adc_channels[] = {
 DT_FOREACH_PROP_ELEM(DT_PATH(zephyr_user), io_channels,
       DT_SPEC_AND_COMMA)};

static const struct device *const vbat_reg = DEVICE_DT_GET(DT_NODELABEL(vbat_pwr));

int main(void)
{
 int err;
 uint16_t buf;
 int32_t val_mv;
 struct adc_sequence sequence = {
  .buffer = &buf,
  /* buffer size in bytes, not number of samples */
  .buffer_size = sizeof(buf),
 };

 regulator_enable(vbat_reg);
 k_sleep(K_MSEC(100));

 /* Configure channels individually prior to sampling. */
 if (!adc_is_ready_dt(&adc_channels[7]))
 {
  printf("ADC controller device %s not ready\n", adc_channels[7].dev->name);
  return 0;
 }

 err = adc_channel_setup_dt(&adc_channels[7]);
 if (err < 0)
 {
  printf("Could not setup channel #7 (%d)\n", err);
  return 0;
 }

 (void)adc_sequence_init_dt(&adc_channels[7], &sequence);

 err = adc_read_dt(&adc_channels[7], &sequence);
 if (err < 0)
 {
  printf("Could not read (%d)\n", err);
  return 0;
 }

 /*
  * If using differential mode, the 16 bit value
  * in the ADC sample buffer should be a signed 2's
  * complement value.
  */
 if (adc_channels[7].channel_cfg.differential)
 {
  val_mv = (int32_t)((int16_t)buf);
 }
 else
 {
  val_mv = (int32_t)buf;
 }
 err = adc_raw_to_millivolts_dt(&adc_channels[7],
           &val_mv);
 /* conversion to mV may not be supported, skip if not */
 if (err < 0)
 {
  printf(" value in mV not available\n");
 }
 else
 {
  printf("bat vol = %" PRId32 " mV\n", val_mv * 2);
 }

 regulator_disable(vbat_reg);
 return 0;
}
```

## Perguntas frequentes sobre revisões de hardware

<p><strong>P1: Como identifico a V1.2?</strong></p>
<p>Procure a inscrição <code>v1.2</code> impressa na parte traseira da PCB. Não determine a versão pela data de compra.</p>



<p><strong>P2: O que mudou na V1.2?</strong></p>
<p>A V1.2 adiciona isolamento aos sinais UART entre o nRF54L15 e o SAMD11, reformula a comutação de alimentação USB/VBUS/BAT, adiciona os capacitores de casamento NFC C21/C26, ajusta os circuitos de indicação de carga e amostragem da bateria e reposiciona os contatos traseiros <code>3V3</code>, <code>RST2</code>, <code>SWCLK2</code> e <code>SWDIO2</code>.</p>



<p><strong>P3: Por que uma placa anterior pode falhar na inicialização a frio pela bateria quando a UART está habilitada?</strong></p>
<p>No hardware anterior, os sinais UART do conversor USB-serial integrado são conectados diretamente, e um SAMD11 sem alimentação pode receber corrente por esses sinais durante a inicialização a frio usando apenas BAT. Consulte a solução alternativa para a revisão anterior do hardware acima. Isso afeta apenas a UART integrada de conversão USB-serial/depuração, não os pinos UART de usuário laterais <code>D6/TX</code> e <code>D7/RX</code>.</p>



<p><strong>P4: Como devo alimentar a V1.2 para medições de baixo consumo?</strong></p>
<p>Alimente a placa pelos contatos BAT traseiros com uma fonte nominal de 3,7 V e desconecte o USB-C e o pino lateral 5V/VBUS. Na variante Sense, registre se a IMU e o microfone estão habilitados.</p>



<p><strong>P5: Posso reutilizar uma pinagem ou aplicação anterior?</strong></p>
<p>As definições dos sinais dos conectores laterais não foram alteradas, portanto, aplicações anteriores que usam esses conectores geralmente continuam funcionando. Sondas traseiras, dispositivos de fixação, contatos de depuração e o caminho de alimentação devem ser verificados conforme o diagrama da revisão correspondente.</p>



<p><strong>P6: O pino lateral 5V/VBUS pode alimentar uma placa V1.2 e carregar sua bateria?</strong></p>
<p>Sim, o pino aceita uma entrada regulada de 5 V. Na V1.2, o carregador também é alimentado pelo VBUS, portanto, uma bateria conectada pode ser carregada. Ele não é uma saída de 5 V no modo de alimentação apenas por bateria.</p>

## Recursos

### Seeed Studio XIAO nRF54L15

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Nordic nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[Esquemático]** [Esquemático do XIAO nRF54L15 (V1.2)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_260605.pdf.pdf )
- 📄 [Esquemático] [Esquemático do XIAO nRF54L15 (V0.9, versão anterior)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Schematic.pdf)
- **🗃️[Arquivos de projeto da PCB]** [Projeto KiCad do XIAO nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_&PCB_260605.zip )
- **🗃️[Bibliotecas de projeto da PCB]** 
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos esquemáticos KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pinagem]** [Tabela de pinagem do XIAO nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**Mecânica**
- **🗃️[Dimensões 2D]** [Dimensões do XIAO nRF54L15 em DXF](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )

### Seeed Studio XIAO nRF54L15 Sense

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Nordic nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[Esquemático]** [Esquemático do XIAO nRF54L15 Sense (V1.2)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO_nRF54L15_Sense_V1.2_SCH_260605.pdf.pdf )
- 📄 [Esquemático] [Esquemático do XIAO nRF54L15 Sense (V0.9, versão anterior)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Sense_Schematic.pdf)
- **🗃️[Arquivos de projeto da PCB]** 
  - [Projeto KiCad do XIAO nRF54L15 Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO%20nRF54L15_Sense_V1.2_SCH_&_PCB_260605.zip )
  - [Projeto Flux.ai do XIAO nRF54L15 Sense](https://www.flux.ai/seeedstudio/seeed-studio-xiao-nrf54l15-sense )
- **🗃️[Bibliotecas de projeto da PCB]** 
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH do KiCad para a série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **🗃️[Diagrama de pinagem]** [Folha de pinagem do XIAO nRF54L15 Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**Mecânica**
- **📄[Dimensões 2D]** [Dimensões do XIAO nRF54L15 Sense em DXF](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )
- **🗃️[Dimensões 3D]** [Dimensões 3D do XIAO nRF54L15 Sense](https://grabcad.com/library/seeed-studio-xiao-nrf54l15-sense-1 )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
