---
description: O reComputer R1100 é um gateway e controlador IoT com recursos de IA, equipado com Raspberry Pi CM4. Com 2 GB de RAM, 8 GB de eMMC, duas portas Ethernet, USB, RS485, RS232, DI/DO e conectividade sem fio (4G, LoRa®, Wi-Fi/BLE), é ideal para automação industrial e computação de borda.
title: Primeiros passos com o reComputer R1100
keywords:
  - Raspberry pi
  - Controlador de borda
  - reComputer R1100
image: https://files.seeedstudio.com/wiki/R1100/recomputer2.jpg
slug: /recomputer_r1100_intro
sku: 113991334,113991374,113991375
last_update:
  date: 2/25/2024
  author: Kasun Thushara
createdAt: '2025-02-27'
updatedAt: '2026-05-21'
url: https://wiki.seeedstudio.com/pt-br/recomputer_r1100_intro/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

## Visão geral

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reComputer-R1125-1.jpg" style={{width:800, height:'auto'}}/></div>

O reComputer R1100, equipado com Raspberry Pi CM4, é um gateway IoT de borda versátil com recursos de IA. Ele oferece uma ampla variedade de interfaces industriais, incluindo **2x Ethernet, 2x USB, 2x RS485, 2x RS232, 2x DI e 2x DO**, além de opções flexíveis de conectividade sem fio, como **4G, LoRa® e Wi-Fi/BLE**. Esses recursos fazem dele uma escolha ideal para diversas aplicações industriais.
A série reComputer R1100 é amplamente utilizada em aplicações IoT, incluindo **aquisição de dados e monitoramento de processos, controle de automação e robótica, manufatura inteligente e comunicação e redes industriais**. Seu tamanho compacto, flexibilidade, baixo custo e capacidade de programação oferecem suporte robusto para **automação, sistemas IoT e muito mais**.

:::note
Opções de personalização disponíveis: identidade visual com logotipo, embalagem e gravação de firmware.
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-R1124-10-p-6257.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>Personalize agora ➜</font></span></strong></a>
</div>

## Recursos

**Projetado para automação e sistemas IoT**  

- Suporta os protocolos **BACnet, Modbus RTU, Modbus TCP/IP e KNX**  
- Compatível com **Node-RED, CODESYS, Balena e outros**  
- **Indicadores LED em ambos os lados** para verificação rápida do status  
- **Gabinete metálico resistente**, compatível com **montagem em trilho DIN e na parede**  
- Suporta **Yocto e Buildroot** para um sistema operacional personalizado  

**Alto desempenho**  

- Equipado com **Raspberry Pi CM4**  
- **SoC Broadcom BCM2711 Cortex-A72 (ARM v8) de 64 bits, quatro núcleos e 1,5 GHz**  
- Até **8 GB de RAM** e **32 GB de armazenamento eMMC**  

**Ampla conectividade sem fio**  

- **Wi-Fi e BLE integrados ao chip**  
- **Mini-PCIe 1**: Suporta **LTE, USB LoRa® 
- **Mini-PCIe 2**: Suporta **SPI LoRa®, USB LoRa®

**Interfaces abrangentes**  

- **2x RS485 isoladas, 2x RS232 isoladas, 2x portas DI isoladas, 2x portas DO isoladas**  
- **1x Ethernet 10M/100M/1000M** (suporta **PoE**)  
- **1x Ethernet 10M/100M**  
- **1x HDMI 2.0**  
- **2x USB 2.0 tipo A**  
- **1x USB 2.0 tipo C** (console USB para atualizações do sistema operacional)  
- **1x slot para cartão MicroSD**  
- **1x slot para cartão Nano SIM (interno)**  

**Segurança e confiabilidade**  

- **Watchdog de hardware**  
- **Supercapacitor para UPS opcional**  
- **Gabinete metálico com painéis laterais de PC**  
- **Normas de compatibilidade eletromagnética (EMC)**:  
  - **ESD**: EN61000-4-2, nível 3  
  - **EFT**: EN61000-4-4, nível 2  
  - **Proteção contra surtos**: EN61000-4-5, nível 2  
- **Vida útil de produção**: O **reComputer R1100** permanecerá em produção **até pelo menos dezembro de 2030**  

## Especificações

| **Parâmetro**          | **Descrição** |
|------------------------|----------------|
| **Especificações de hardware** | |
| **Série do produto** | R11xx-10, R11xx-00 |
| **CPU** | Raspberry Pi CM4, Cortex-A72 de quatro núcleos a 1,5 GHz |
| **Sistema operacional** | Raspbian, Debian, Yocto, Buildroot |
| **RAM** | 1GB / 2GB / 4GB / 8GB |
| **Armazenamento eMMC** | 8GB / 16GB / 32GB |
| **Especificações do sistema** | |
| **Entrada de alimentação** | 9V~36V CC, bloco de terminais de 2 pinos |
| **PoE (como dispositivo alimentado)** | PoE* de 12,95W conforme a norma IEEE 802.3af |
| **Proteção contra sobretensão** | 40V |
| **Consumo de energia** | Em repouso: 2,88W; carga máxima: 5,52W |
| **Interruptor de alimentação** | Não |
| **Interruptor de reinicialização** | Sim |
| **Interface** | |
| **Ethernet** | 1x 10/100/1000Mbps (suporta PoE*), 1x 10/100Mbps IEEE 802.3/802.3u |
| **USB** | 2x USB-A 2.0 para host, 1x USB-C 2.0 (para gravação do sistema operacional) |
| **RS485** | 2x RS485 (isoladas) |
| **RS232** | 2x RS232 (isoladas) |
| **DI (entrada digital)** | 2x portas DI isoladas, tensão de entrada: 5~24V CC |
| **DO (saída digital)** | 2x portas DO isoladas, tensão de saída: &lt;60V CC |
| **Cartão SIM** | 1x slot para cartão Nano SIM (interno) |
| **Cartão SD** | 1x slot para cartão MicroSD |
| **SSD** | 1x slot para SSD M.2 NVMe (2280-M Key) |
| **Indicadores LED** | 12x indicadores LED |
| **Sinalizador sonoro** | 1 |
| **Botão de redefinição** | 1 |
| **HDMI** | 1x HDMI 2.0 |
| **Comunicação sem fio** | |
| **Wi-Fi 2.4/5.0GHz** | Wi-Fi integrado ao chip* |
| **BLE 5.0** | BLE integrado ao chip* |
| **LoRa®** | USB LoRa®*/ SPI LoRa®* |
| **Rede celular 4G** | 4G LTE* |
| **Normas** | |
| **Conformidade EMC** | ESD: EN61000-4-2, nível 3; EFT: EN61000-4-4, nível 2; surtos: EN61000-4-5, nível 2 |
| **Certificação** | CE, FCC, TELEC, RoHS, REACH |
| **Condições ambientais** | |
| **Grau de proteção** | IP40 |
| **Temperatura de operação** | -30 ~ 70°C |
| **Umidade de operação** | 10 ~ 95% UR |
| **Temperatura de armazenamento** | -40 ~ 80°C |
| **Outros recursos** | |
| **UPS com supercapacitor** | Módulo SuperCAP UPS LTC3350* |
| **Watchdog de hardware** | 1 ~ 255s |
| **RTC** | RTC de alta precisão |
| **Segurança** | |
| **Chip de criptografia** | TPM 2.0*, ATECC608A |
| **Sistema de resfriamento** | Sem ventoinha |
| **Garantia** | 2 anos |
| **Vida útil de produção** | Até dezembro de 2030 |
| **Observação** | As opções marcadas com * exigem compra adicional conforme a lista de acessórios. |
| **Status dos componentes e interfaces** | |
| **Reservado** | Destinado a uso ou expansão futura. |
| **Opcional** | Componentes não essenciais; os usuários podem optar por incluí-los ou não. |
| **Ocupado** | Atualmente em uso e essencial para o funcionamento do produto. |
| **Incluído** | Componentes essenciais fornecidos na embalagem padrão. |

**Observação**: As opções marcadas com `*` exigem compra adicional conforme a lista de acessórios.

## Dimensões mecânicas  

| **Parâmetro** | **Descrição** |
|--------------|----------------|
| **Dimensões (L x A x P)** | 130 mm x 93 mm x 49.6 mm |
| **Gabinete** | Gabinete de liga de alumínio 6061 com painéis laterais transparentes de PC |
| **Montagem** | Trilho DIN / parede |
| **Peso (líquido)** | 560g |

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/dimensions.PNG" style={{width:800, height:'auto'}}/></div>

## Visão geral do hardware

### Visão geral do sistema

#### Visão geral das interfaces

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/interface.PNG" style={{width:800, height:'auto'}}/></div>

#### Visão geral da placa principal

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/mainboard.PNG" style={{width:800, height:'auto'}}/></div>

#### Diagrama de alimentação

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power.PNG" style={{width:800, height:'auto'}}/></div>

O reComputer R1100 oferece duas opções de alimentação: um terminal CC e uma porta PoE. Por padrão, ele é alimentado pelo terminal CC usando o adaptador de alimentação oficial para a região (SKU: 110061505/110061506). Como alternativa, está disponível uma fonte de alimentação PoE opcional (módulo PoE, SKU: 110991925). Essa flexibilidade permite a integração com diferentes fontes de energia, atendendo às necessidades de diversas aplicações.

**Terminal de alimentação de 2 pinos**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

O reComputer R1100 opera com uma tensão de alimentação CC de 9 a 36V, conectada por meio de um bloco de terminais de alimentação de 2 pinos. Para o aterramento, o fio terra pode ser fixado com segurança ao parafuso localizado no canto superior esquerdo do terminal de alimentação.

**PoE**

Com o módulo PoE instalado, a porta ETH0 do reComputer R1100 suporta alimentação PoE, oferecendo uma maneira prática e eficiente de alimentar o dispositivo via Ethernet. Essa opção simplifica a instalação e reduz o cabeamento, sendo ideal para aplicações com fontes de energia limitadas ou locais sem tomadas prontamente disponíveis.

- **Entrada PoE**: 44~57V (típica: 48V)
- **Saída PoE**: 12V, 1,1A no máximo

:::note
O módulo PoE incluído está em conformidade com a norma IEEE 802.3af e fornece uma potência máxima de saída de 12,95W. No entanto, para periféricos de alto consumo, como SSDs ou módulos 4G, a alimentação PoE pode não ser suficiente. Nesses casos, recomenda-se usar o terminal CC para garantir uma operação estável e confiável do dispositivo.
:::

**Consumo de energia**

A tabela abaixo apresenta os valores de consumo de energia testados para o reComputer R1100, com base em medições realizadas no laboratório da Seeed Studio. Observe que esses valores são apenas para referência, pois variações nos métodos de teste e nas condições ambientais podem afetar os resultados.  

| **Status**   | **Tensão** | **Corrente** | **Consumo de energia** | **Descrição** |
|-------------|------------|------------|----------------------|----------------|
| **Desligado** | 24V | 51mA | 1.224W | Teste de consumo estático de energia no estado de desligamento e sem alimentação. |
| **Em repouso** | 24V | 120mA | 2.88W | Mede a corrente de entrada ao fornecer alimentação de 24V sem executar programas de teste. |
| **Carga máxima** | 24V | 230mA | 5.52W | A CPU opera em carga máxima usando o comando `"stress -c 4"`, sem dispositivos externos conectados. |

 **Ligar e desligar**  
O reComputer R1100 não inclui um botão de alimentação por padrão. O sistema liga automaticamente quando conectado a uma fonte de energia.  

- Para desligar, use a opção de desligamento do sistema operacional e aguarde a conclusão do processo antes de desconectar a alimentação.  
- Para reiniciar o sistema, basta reconectar a fonte de alimentação.  

Isso garante uma operação segura e evita possíveis perdas de dados ou problemas no sistema.

#### Diagrama de blocos

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

#### Diagrama IIC

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/IIC.PNG" style={{width:600, height:'auto'}}/></div>

## Descrição das interfaces

| **Interface** | **Descrição** |
|--------------|----------------|
| **Ethernet** | 1 × 10/100/1000 Mbps (compatível com PoE*) , 1 × 10/100 Mbps (IEEE 802.3/802.3u) |
| **USB** | 2 × USB-A 2.0 (host) , 1 × USB-C 2.0 (para gravação do sistema operacional) |
| **RS485** | 2 × RS485 (isoladas) |
| **RS232** | 2 × RS232 (isoladas) |
| **DI (Entrada digital)** | 2 × portas DI isoladas , Tensão de entrada: 5~24V CC |
| **DO (Saída digital)** | 2 × portas DO isoladas ,  Tensão de saída: < 60V CC |
| **HDMI** | 1 × HDMI 2.0 |
| **Slot para cartão SD** | Compatível com cartão MicroSD |
| **Slot para cartão SIM** | Compatível com cartão Nano SIM |
| **Slot M.2** | Compatível com SSD M.2 NVMe |
| **Indicadores LED** | 12 × indicadores LED |
| **Buzzer** | 1 |
| **Botão de reinicialização** | 1 |  

### Status dos indicadores LED

O computador R1100 possui 12 LEDs para indicar o status do sistema. Suas funções específicas estão descritas na tabela abaixo.

Veja a tabela de **status dos indicadores LED** em formato estruturado:  

| **Indicador LED** | **Cor** | **Status** | **Descrição** |
|------------------|---------|-----------|----------------|
| **PWR** | Verde | Aceso | O dispositivo está conectado à alimentação. |
| | | Apagado | O dispositivo não está conectado à alimentação. |
| **ACT** | Verde | Piscando | Indica acesso à eMMC no Linux. Se ocorrer um erro durante a inicialização, pisca em um padrão de erro (consulte a documentação do Raspberry Pi). |
| **USER** | Verde/Vermelho/Azul | Definido pelo usuário | Pode ser programado pelo usuário. |
| **4G** | Verde | Aceso | A discagem foi bem-sucedida e a conexão está normal. |
| | | Apagado | O sinal 4G não está conectado ou o dispositivo não está ligado. |
| **DI1** | Verde | Aceso/Piscando | Sinal de entrada detectado. |
| | | Apagado | Sem alimentação ou sem transmissão de dados. |
| **DI2** | Verde | Aceso/Piscando | Sinal de entrada detectado. |
| | | Apagado | Sem alimentação ou sem transmissão de dados. |
| **DO1** | Verde | Aceso/Piscando | Sinal de saída detectado. |
| | | Apagado | Sem alimentação ou sem transmissão de dados. |
| **DO2** | Verde | Aceso/Piscando | Sinal de saída detectado. |
| | | Apagado | Sem alimentação ou sem transmissão de dados. |
| **COM1 (Canal RS485 1)** | Verde | Aceso/Piscando | Recebendo ou enviando dados. |
| | | Apagado | Sem transferência de dados no canal RS485 1. |
| **COM2 (Canal RS485 2)** | Verde | Aceso/Piscando | Recebendo ou enviando dados. |
| | | Apagado | Sem transferência de dados no canal RS485 2. |
| **COM3 (Canal RS232 1)** | Verde | Aceso/Piscando | Recebendo ou enviando dados. |
| | | Apagado | Sem transferência de dados no canal RS232 1. |
| **COM4 (Canal RS232 2)** | Verde | Aceso/Piscando | Recebendo ou enviando dados. |
| | | Apagado | Sem transferência de dados no canal RS232 2. |

### Códigos de status do ACT

Veja uma tabela estruturada dos **códigos de status do ACT**:  

| Piscadas longas | Piscadas curtas | Descrição do status |
|-------------|--------------|--------------------|
| 0 | 3 | Falha genérica na inicialização |
| 0 | 4 | `start*.elf` não encontrado |
| 0 | 7 | Imagem do kernel não encontrada |
| 0 | 8 | Falha na SDRAM |
| 0 | 9 | SDRAM insuficiente |
| 0 | 10 | Em estado de parada |
| 2 | 1 | Partição não é FAT |
| 2 | 2 | Falha ao ler a partição |
| 2 | 3 | Partição estendida não é FAT |
| 2 | 4 | Incompatibilidade de assinatura/hash do arquivo (Pi 4) |
| 4 | 4 | Tipo de placa não compatível |
| 4 | 5 | Erro fatal de firmware |
| 4 | 6 | Falha de alimentação tipo A |
| 4 | 7 | Falha de alimentação tipo B |

**Observações adicionais:**  

- Se o **LED ACT piscar em um padrão regular de quatro piscadas**, isso indica que o código de inicialização (`start.elf`) está ausente.  
- Se o **LED ACT piscar em um padrão irregular**, o processo de inicialização foi iniciado.  
- Se o **LED ACT não piscar**, o código da EEPROM pode estar corrompido. Tente inicializar sem nenhum periférico conectado.  
- Para mais detalhes, consulte o **Fórum Raspberry Pi**: [Seu Pi não está inicializando? (Tópico fixo sobre problemas de inicialização)](https://forums.raspberrypi.com//viewtopic.php?f=28&t=58151).

**Indicador USER**

O reComputer R1100 inclui um indicador **USER**, que pode ser personalizado de acordo com as necessidades do usuário.  

**Observação:**  
Para detalhes sobre o **teste do LED USER**, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_configure_system/#controlar-indicadores-led).

### Buzzer

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/buzzer.PNG" style={{width:600, height:'auto'}}/></div>

O reComputer R1100 é equipado com um buzzer ativo, que pode ser usado para alarmes e notificações de eventos.  

Para verificar o GPIO correspondente a **Buzzer_EN**, digite o seguinte comando no terminal:  

```
cat /sys/kernel/debug/gpio
```

Isso exibirá **gpio587** como o GPIO atribuído ao buzzer.  

**Observação:**  
Para detalhes sobre o **teste do buzzer**, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_configure_system/#controlando-o-buzzer-via-gpio).

### RS485

A série reComputer R1100 possui **duas portas RS485** com **terminais Phoenix de 6 pinos e espaçamento de 3,5 mm**. Cada porta RS485 é identificada pela inscrição serigrafada **"A/B/GND"** para facilitar a identificação.  

**Definições dos pinos**  
As atribuições dos pinos do terminal são as seguintes:  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485.PNG" style={{width:600, height:'auto'}}/></div>

| **ID do pino** | **Nome do pino**  |  
|-----------|-------------|  
| 1         | RS485-1_A   |  
| 2         | RS485-2_A   |  
| 3         | RS485-1_B   |  
| 4         | RS485-2_B   |  
| 5         | GND         |  
| 6         | GND         |  

Conexão dos cabos
O diagrama esquemático da fiação RS485 é o seguinte:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
A embalagem do produto inclui resistores de terminação de 120 ohms, que podem ser usados conforme necessário para a comunicação RS485.
:::

Para detalhes sobre o teste de RS485, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_configure_system/#teste-de-rs485).

### RS232

A série reComputer R1100 possui 2 portas RS232 com terminais Phoenix de 6 pinos e espaçamento de 3,5 mm.
A identificação serigrafada de uma porta RS232 é **TX/RX/GND**.

**Definição dos pinos**

Os pinos do terminal são definidos da seguinte forma:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285.PNG" style={{width:600, height:'auto'}}/></div>

Veja a tabela de definições dos pinos RS232:

| **ID do pino** | **Nome do pino**  |
|-----------|--------------|
| 13        | R232-3_RX    |
| 14        | R232-4_RX    |
| 15        | R232-3_TX    |
| 16        | R232-4_TX    |
| 17        | GND          |
| 18        | GND          |

**Conexão dos cabos**

O diagrama esquemático da fiação RS232 é mostrado abaixo:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
Para instruções detalhadas sobre o teste de RS232, consulte Para detalhes sobre o teste de RS485, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_configure_system/#teste-de-rs232).

:::

### DI (Entrada digital)

A série reComputer R1100 inclui 2 portas DI com terminais Phoenix de 3 pinos e espaçamento de 3,5 mm.  
A identificação serigrafada de uma porta DI é **"DI/G_DI"**.  

**Definição dos pinos**

Os pinos do terminal são definidos da seguinte forma:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI.PNG" style={{width:600, height:'auto'}}/></div>

Veja a tabela de **definição dos pinos DI (entrada digital)**:  

| **ID do pino** | **Nome do pino** |
|-----------|------------|
| 7         | DI1        |
| 9         | DI2        |
| 11        | G_DI       |

**Conexão dos cabos**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI_connect.PNG" style={{width:600, height:'auto'}}/></div>

Veja a tabela de **parâmetros DI (entrada digital)**:  

| **Parâmetro**           | **Descrição**    |
|------------------------|-------------------|
| Tipo de entrada            | PNP               |
| Proteção por isolamento  | 5 kV              |
| DI para G_DI (estado ligado) | 5~30 VCC          |

:::note
Para detalhes sobre o teste de DI, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_configure_system/#teste-de-di-entrada-digital).
:::

### DO (Saída digital)

Os equipamentos da série reComputer R1100 incluem 2 portas DO com terminais Phoenix de 3 pinos e espaçamento de 3,5 mm.  A identificação serigrafada de uma porta DO é **"DO/G_DO".**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO.PNG" style={{width:600, height:'auto'}}/></div>

**Tabela de definição dos pinos**

| ID do pino | Nome do pino |  
|--------|------------|  
| 8      | DO1       |  
| 10     | DO2       |  
| 12     | G_DO      |

 **Conexão dos cabos**

 O diagrama esquemático da fiação de uma porta DO é o seguinte:

 <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO_connect.PNG" style={{width:600, height:'auto'}}/></div>

**Parâmetros da porta DO**

| Parâmetro            | Descrição     |  
|----------------------|----------------|  
| Tipo de saída         | Transistor      |  
| Proteção por isolamento | 5 kV           |  
| Observação sobre a saída        | &lt; 60VCC         |

:::note
Para detalhes sobre o teste de DO, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_configure_system/#do-saída-digital).
:::

### Chave de inicialização

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/Boot.PNG" style={{width:200, height:'auto'}}/></div>

A chave de inicialização do reComputer R1100 está conectada ao pino nRPI_BOOT do módulo CM4. Essa chave permite selecionar a fonte de inicialização entre eMMC e USB.  

- **Modo normal:** Posicione a chave **afastada** da inscrição "BOOT" para inicializar pela eMMC.  
- **Modo de gravação:** Posicione a chave **em direção** à inscrição "BOOT" para inicializar pela interface USB tipo C e gravar a imagem do sistema.

Veja a tabela de posições da chave de inicialização e seus respectivos modos:  

| **Posição da chave** | **Modo**       | **Descrição**      | **nRPI-BOOT** |
|---------------------|---------------|----------------------|---------------|
| Afastada de "BOOT"   | Modo normal    | Inicialização pela eMMC       | Baixo           |
| Em direção a "BOOT"     | Modo de gravação     | Inicialização por USB        | Alto          |

### USB

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/usb.PNG" style={{width:200, height:'auto'}}/></div>

O reComputer R1100 possui uma porta USB Tipo C e duas portas USB Tipo A. A tabela abaixo apresenta suas funções e descrições.

Veja a tabela das portas USB e suas funções:  

| **Tipo**   | **Quantidade** | **Protocolo** | **Função**   | **Descrição** |
|-----------|------------|------------|--------------|---------------|
| Tipo C   | 1          | USB 2.0    | Dispositivo USB   | Usada para depuração pela porta serial, gravação de imagens etc. |
| Tipo A   | 2          | USB 2.0    | Host USB     | Conecta diferentes dispositivos USB, como pen drives, teclados ou mouses USB. |

### Slot para cartão SD

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SD.PNG" style={{width:200, height:'auto'}}/></div>

Os equipamentos da série reComputer R1100 incluem um slot para cartão microSD, usado para instalar um cartão microSD para armazenar dados do usuário.

### Slot para cartão SIM (interno)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/simslot.PNG" style={{width:600, height:'auto'}}/></div>

A série reComputer R1100 inclui um slot interno para cartão Nano SIM, projetado para instalar um cartão Nano SIM e habilitar a conectividade 4G. A tabela abaixo ilustra as diferenças de tamanho entre os cartões SIM padrão, Micro SIM e Nano SIM.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SIMsizes.PNG" style={{width:400, height:'auto'}}/></div>

:::note
A versão padrão do reComputer R1100 não inclui um módulo 4G integrado. Se a funcionalidade 4G for necessária, um módulo 4G adicional deverá ser adquirido separadamente. Para mais detalhes, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_intro/#interfaces-e-módulos-opcionais).
:::

### Slot para SSD

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SSD.PNG" style={{width:600, height:'auto'}}/></div>

O reComputer R1100 é equipado com um **slot para SSD NVMe M.2 2280**, compatível com capacidades de armazenamento de **128 GB, 256 GB, 512 GB e 1 TB**. Esse slot permite a expansão do armazenamento em alta velocidade, permitindo que os usuários melhorem tanto o **desempenho** quanto a **capacidade** do sistema.  

**Observação:**  
Há dois usos principais para SSDs:  

1. **Armazenamento de alta capacidade** – SSDs podem ser usados para necessidades de armazenamento de grande volume.  
2. **Unidade de inicialização com imagem do sistema** – Alguns SSDs podem ser usados tanto para armazenamento de alta capacidade quanto como unidade de inicialização do sistema.  

No entanto, nem todos os SSDs oferecem suporte à inicialização. Se você pretende usar um SSD como unidade de inicialização e não sabe qual modelo comprar, recomendamos o **SSD de 1 TB (SKU112990267)**, pois ele foi testado e verificado para essa função. Isso reduz problemas de compatibilidade e minimiza os custos de tentativa e erro.

### Slots Mini-PCIe no reComputer R1100

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/pci.PNG" style={{width:600, height:'auto'}}/></div>

O reComputer R1100 é equipado com **dois slots Mini-PCIe**, compatíveis com vários protocolos de comunicação. A tabela abaixo apresenta os protocolos compatíveis com cada slot:  

| **Slot**       | **Protocolos compatíveis**   |  
|---------------|--------------------------|  
| **Mini-PCIe 1** | 4G LTE, USB LoRa® |  
| **Mini-PCIe 2** | SPI LoRa®, USB LoRa® |  

Esses slots permitem que os usuários ampliem as opções de conectividade, possibilitando a integração com **módulos 4G LTE e LoRa® conforme necessário.

Este dispositivo inclui duas **interfaces Mini-PCIe**: **Slot 1** e **Slot 2**.  

- O **slot Mini-PCIe 1** está conectado ao **slot para cartão SIM** e é compatível com **protocolos USB**, sendo adequado para conectar **módulos 4G LTE e USB LoRa®.  
- O **slot Mini-PCIe 2** é compatível com **os protocolos USB e SPI**, mas **não está conectado** ao slot para cartão SIM. Ele pode acomodar **dispositivos SPI LoRa® e USB LoRa®.  

Esses slots oferecem opções flexíveis de expansão para vários módulos de comunicação sem fio.

### Orifício de reinicialização  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reset.PNG" style={{width:200, height:'auto'}}/></div>

O reComputer R1100 possui um **minibotão de pressão** localizado dentro do orifício de reinicialização. Ao pressionar esse botão com um objeto fino, os usuários podem **reinicializar o CM4**.  

- Quando esse pino está em **nível alto**, isso indica que o **CM4 foi iniciado**.  
- Quando esse pino é **colocado em nível baixo**, ele **reinicializa o módulo**.

### Ethernet RJ45  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/eth.PNG" style={{width:200, height:'auto'}}/></div>

O **reComputer R1100** é equipado com duas portas Ethernet:  

| Nome  | Tipo                         | Velocidades              | Suporte a PoE                |
|-------|------------------------------|---------------------|----------------------------|
| ETH0  | Gigabit Ethernet nativa do CM4  | 10/100/1000 Mbit/s  | Compatível (com módulo adicional) |
| ETH1  | Convertida de USB           | 10/100 Mbit/s       | Não compatível             |

O **reComputer R1100** é equipado com duas portas Ethernet RJ45:  

- **ETH0**: Uma interface **Gigabit Ethernet nativa do CM4** compatível com velocidades de **10/100/1000 Mbit/s**. Ela pode receber um **módulo PoE** adicional para habilitar a **alimentação pela Ethernet (PoE)** e alimentar o dispositivo.  
- **ETH1**: Uma interface **Ethernet convertida de USB** compatível com velocidades de **10/100 Mbit/s**, mas **não oferece suporte a PoE**.

**Observação**  
Para mais detalhes sobre PoE, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_intro/#poe-alimentação-pela-ethernet).

### HDMI

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/display.PNG" style={{width:200, height:'auto'}}/></div>

O reComputer R1100 possui uma interface HDMI nativa do CM4, com suporte a saída de vídeo de até **4K@60fps**. Ela é ideal para aplicações que exigem várias telas, permitindo que os usuários exibam conteúdo em telas externas grandes.

### RTC  

O reComputer R1100 inclui um **circuito RTC (relógio de tempo real)** com uma **bateria CR2032** pré-instalada, garantindo a precisão do relógio mesmo durante uma queda de energia.  

:::note
Para detalhes sobre o teste do RTC, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_intro/#teste-do-rtc-relógio-de-tempo-real).
:::  

### Watchdog  

O reComputer R1100 possui um **circuito watchdog de hardware independente** que reinicia automaticamente o sistema em caso de travamento. Esse watchdog é implementado por meio do **RTC** e permite **intervalos flexíveis de alimentação de 1 a 255 segundos**.  

:::note
Para detalhes sobre o teste do watchdog, consulte [esta seção](https://wiki.seeedstudio.com/pt-br/recomputer_r/#watchdog).
:::

## Interfaces e módulos opcionais  

O reComputer R1100 é compatível com uma **ampla variedade de módulos de expansão e acessórios**, tornando-o adaptável a diversos casos de uso. Se você tiver interesse em personalizar o reComputer R1100, entre em contato pelo endereço **odm@seeed.cc** para obter mais informações.  

#### Lista de acessórios e módulos opcionais

Veja a tabela formatada para facilitar a leitura:  

| **Observação**                                     | **Item**               | **Nome do produto**                                      | **SKU**         |
|------------------------------------------------|------------------------|------------------------------------------------------|----------------|
| **Devem ser usados juntos para a função LoRa® WAN** | Módulo LoRa®           | Módulo de gateway LoRaWAN (SPI) com região opcional - US915 | 114992969      |
|                                                |                        | Módulo de gateway LoRaWAN (SPI) com região opcional - EU868 | 114993268      |
|                                                |                        | Módulo de gateway LoRaWAN (USB) com região opcional - US915 | 114992991      |
|                                                |                        | Módulo de gateway LoRaWAN (USB) com região opcional - EU868 | 114992628      |
| **Antena LoRa®**                              | Antena LoRa®          | Kit de antena LoRa - 868-915 MHz                        | 110061501      |
| **Este acessório é necessário para a função Wi-Fi** | Antena Wi-Fi/BLE     | Kit de antena Raspberry Pi Compute Module 4           | 114992364      |
| **Antena 4G com módulo 4G para a função 4G, antena GPS com módulo 4G para a função GPS** | Módulo 4G | Módulo Mini-PCIe LTE Cat 4 EC25-AFXGA - América do Norte | 113991134      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-EUXGR - EMEA e Tailândia  | 113991135      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-AUXGR - Austrália    | 113991174      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-EFA - Tailândia       | 113991214      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-EMGA - Malásia      | 113991234      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-JFA - Japão          | 113991296      |
| **Antena 4G**                                 | Antena 4G            | Kit de antena 4G para módulo 4G                        | 110061502      |
| **Antena GPS**                                | Antena GPS           | Kit de antena GPS para módulo 4G EC25                  | 110061521      |
| **Chip de criptografia**                            | TPM 2.0               | Módulo TPM 2.0 com Infineon SLB9670                | 114993114      |
| **Armazenamento SSD**                                | Cartão SSD              | SSD NVMe M.2 2280 de 1 TB                               | 112990267      |
|                                                |                        | SSD interno NVMe M.2 PCIe Gen3x4 2280 de 512 GB        | 112990247      |
|                                                |                        | SSD interno NVMe M.2 PCIe Gen3x4 2280 de 256 GB        | 112990246      |
|                                                |                        | SSD interno NVMe M.2 PCIe Gen3x4 2280 de 128 GB        | 112990226      |
| **Este módulo precisa ser soldado à placa de suporte do reComputer R1100** | PoE | Kit de módulo PoE MQ7813T120 para reTerminal DM | 110991925 |
| **UPS**                                        | UPS                   | Módulo UPS SuperCAP LTC3350                         | 110992004      |

A placa principal do **reComputer R1100** possui **dois slots Mini-PCIe** com a seguinte compatibilidade:  

- O **slot Mini-PCIe 1** é compatível com:  
  - **Módulo 4G** (protocolo USB)  
  - **Módulo LoRa®** (protocolo USB)  

- O **slot Mini-PCIe 2** é compatível com:  
  - **Módulo LoRa®** (protocolos USB e SPI)  

:::note

**Ambos os slots Mini-PCIe são compatíveis com módulos LoRa® que usam o protocolo USB. Além disso, o slot Mini-PCIe 2 é compatível com módulos LoRa® que usam o protocolo SPI. O módulo WM1302 da Seeed Studio foi amplamente testado e é totalmente compatível com o reComputer R1000. No entanto, a versão USB requer o uso do slot Mini PCIe destinado ao módulo 4G. Portanto, se você quiser usar um módulo 4G e um módulo LoraWAN® ao mesmo tempo, escolha a versão SPI do módulo LoraWAN® WM1302.**

:::

### Wi-Fi/BLE  

O **reComputer R1100-10** é equipado com o **CM4** na **versão com Wi-Fi/BLE integrado**, oferecendo os mesmos parâmetros de Wi-Fi/BLE do CM4. Para especificações detalhadas, consulte o **site oficial da Raspberry Pi**.  

### Módulo 4G

A placa principal do **reComputer R1100** possui **dois slots Mini-PCIe**, sendo que o **slot Mini-PCIe 1** é compatível com um **módulo 4G por meio do protocolo USB**. O **módulo 4G Quectel EC25** foi totalmente testado quanto à compatibilidade com o reComputer R1100.  

:::note
Se você precisar da **funcionalidade 4G**, deverá **adquirir o módulo 4G correspondente e uma antena externa** e seguir as instruções em [Montagem do 4G/LoRa® e da antena](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_assembly_guide/).
:::

### Módulo LoRa®  

Ambos os **slots Mini-PCIe** são compatíveis com **módulos LoRa® por meio do protocolo USB**. Além disso, o **slot Mini-PCIe 2** é compatível com um **módulo LoRa® que usa o protocolo SPI**. O **módulo WM1302 da Seeed Studio** foi totalmente testado quanto à compatibilidade com o reComputer R1100.

:::note
Se você precisar da **funcionalidade LoRa®**, deverá **adquirir o módulo LoRa® correspondente e uma antena externa** e seguir as instruções em [Montagem do 4G/LoRa® e da antena](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_assembly_guide/).
:::

### PoE (alimentação por Ethernet)

O **reComputer R1100 é compatível com o padrão IEEE 802.3af PD (dispositivos alimentados)** mediante a adição de um **módulo de alimentação PoE**. O **conector PoE é pré-soldado na placa**, mas os usuários precisam **desmontar o dispositivo para instalar o módulo PoE** e habilitar a alimentação por Ethernet.  

Para orientações sobre a desmontagem, consulte o [Guia de desmontagem](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#montagem-do-módulo-UPS-e-PoE)  

:::note  

- O **reComputer R1100 é compatível com alimentação PoE, mas o produto padrão não inclui um módulo PoE.**  
- **A Seeed oferece serviços de soldagem e montagem de PoE para pedidos de personalização em lote.**  
- Para testes de amostras, os clientes devem **soldar e montar o módulo PoE por conta própria**. As instruções estão disponíveis em **"Montagem do módulo PoE"**.  

:::

### SSD (expansão de armazenamento)

O **reComputer R1100 é compatível com SSDs NVMe 2280** por meio de um **slot PCIe (J62) localizado abaixo dos dois slots Mini-PCIe na placa**.  

:::note

- A **interface PCIe do CM4 é Gen 2.0**, com **velocidade máxima teórica de 5 Gbps**.  
- Se você usar um **SSD Gen 3.0 ou superior**, ele poderá não atingir sua velocidade máxima.  
- **Os resultados dos testes com o reTerminal DM mostram:**  
  - **Velocidade máxima de gravação:** 230 MB/s  
  - **Velocidade máxima de leitura:** 370 MB/s  
- A compatibilidade dos SSDs pode variar, portanto, é **recomendável adquirir SSDs da lista de acessórios aprovados**.  

:::

**Cenários de uso de SSD:**  

- **Armazenamento de alta capacidade** – SSDs podem ser usados para expandir o espaço de armazenamento.  
- **Unidade de inicialização com imagem do sistema** – Alguns SSDs podem armazenar imagens do sistema e **inicializar diretamente pelo SSD**.  

:::note
**Nem todos os SSDs são compatíveis com a funcionalidade de inicialização!**  
Se você precisar de um SSD para inicialização e não souber qual comprar, a Seeed **recomenda o SSD de 1 TB (SKU: 112990267)**, que foi **testado e verificado quanto à funcionalidade de inicialização**, minimizando riscos de compatibilidade e custos de solução de problemas.  
:::

### Chip de criptografia - TPM 2.0  

O reComputer R1100 é compatível com o **OPTIGA™ TPM SLB9670 da Infineon**, que atende à especificação **TPM 2.0 do Trusted Computing Group (TCG)**.  

**Principais recursos:**  

- **Chip de criptografia para segurança**  
- **Interface SPI** (conectada à **porta J13** na placa)  
- **Fornece uma raiz de confiança** para:
  - **Integridade da plataforma**
  - **Atestação remota**
  - **Serviços criptográficos**  

:::note  
Para instruções de instalação, consulte [Montagem do módulo TPM 2.0](https://wiki.seeedstudio.com/pt-br/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#montagem-do-módulo-TPM-20)  

:::

### Módulo UPS (fonte de alimentação ininterrupta)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/UPS.PNG" style={{width:600, height:'auto'}}/></div>

O **módulo UPS** do reComputer R1100 é um sistema de alimentação de reserva **baseado em supercapacitor de 7 F** que opera **em série**.  

**Como funciona:**  

1. Posicionado entre a **fonte de alimentação CC de 5 V** e o **CM4**.  
2. Usa um **sinal GPIO** para notificar a **CPU** quando a **alimentação de 5 V falha**.  
3. A CPU executa um **script de emergência** antes que a energia se esgote.  
4. O script executa um comando **"$ shutdown"** para desligar o sistema com segurança.  

**Duração da alimentação de reserva:**  
O **tempo de funcionamento do UPS** depende da **carga do sistema**. Abaixo estão os resultados dos testes com:  

- **CM4 (4 GB de RAM, 32 GB de eMMC, módulo Wi-Fi).**  

## Recursos adicionais

- [Arquivo 3D do reComputer R1100](https://files.seeedstudio.com/R11/reComputer%20R1100_3D.stp)
- [Projeto esquemático e projeto da PCB do reComputer R1100](https://files.seeedstudio.com/R11/reComputer%20R1100_schematic_design_files.zip)
- [Folheto do reComputer R1100](https://files.seeedstudio.com/wiki/reComputer-R1000/reComputer-R1100/reComputer-R1100-flyer.pdf)
- [Manual do usuário](https://files.seeedstudio.com/R11/reComputer%20R1100%20User%20Manual-V1.0.pdf)



## Recursos

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
