---
description: Introdução ao SenseCAP MeshTracker X1 para Meshtastic. Esta wiki apresenta os recursos, as especificações, a visão geral do hardware, o botão, o LED e a lista de pinos.
title: Introdução ao SenseCAP MeshTracker X1
keywords:
  - Rastreador
  - Meshtastic
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
sku: 100087698
slug: /meshtracker_x1_intro
sidebar_position: 0
last_update:
  date: 8/20/2026
  author: Advent Jiang
url: https://wiki.seeedstudio.com/pt-br/meshtracker_x1_intro/
createdAt: '2026-07-13'
updatedAt: '2026-09-18'
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora </font></span></strong>
    </a>
</div>

O primeiro dispositivo Meshtastic do mundo do tamanho de um cartão com GPS de banda dupla. Desenvolvido para comunicação confiável fora da rede celular, o MeshTracker X1 é um rastreador GPS [Meshtastic®](https://meshtastic.org/) com classificação IP66 e suporte a frequências de 863–928 MHz. Equipado com o mais recente chip LoRa Semtech LR2021, ele oferece conectividade USB-C, até 5 dias de autonomia e um design compacto preparado para ambientes externos.

### Recursos
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/LoRaWio/20260723-194348.jpg" alt="pir" width={900} height="auto" /></p>


- **Um dispositivo Meshtastic que você realmente levará consigo** 

O SenseCAP MeshTracker X1 foi projetado para pessoas que precisam de comunicação e compartilhamento de localização confiáveis fora das redes celulares, seja ao ar livre, em grandes eventos ou em situações de emergência. Com um formato realmente portátil e proteção robusta IP66, ele leva a conectividade Meshtastic ao dia a dia e ao uso em campo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/CompactTracker.jpg" alt="pir" width={900} height="auto" /></p>

- **Rastreamento GPS de banda dupla ultrapreciso** 

Equipado com GNSS L1+L5 de banda dupla e um barômetro integrado, o MeshTracker X1 oferece posicionamento e informações de altitude mais confiáveis do que o GPS de banda única. Ele também é o primeiro dispositivo Meshtastic do mundo do tamanho de um cartão com GPS de banda dupla.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/GNSSBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Conectividade LoRa de nova geração (LR2021)** 

Equipado com o Semtech LR2021, o MeshTracker X1 oferece melhor desempenho de RF, com sensibilidade de até -141 dBm e taxas de dados FLRC de 2,6 Mbps para uma comunicação em malha mais rápida e confiável, criando uma base para recursos futuros, como transmissão de voz e imagem.

- **Comunicação confiável de longo alcance** 

Testado em 915 MHz, o MeshTracker X1 permite comunicação confiável a distâncias de até 8 km em condições de linha de visada desobstruída, mantendo equipes conectadas durante aventuras ao ar livre, eventos e situações de emergência.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Dazzaristance.jpg" alt="pir" width={900} height="auto" /></p>

- **Design do tamanho de um cartão, fácil de transportar** 

Fino e leve, o MeshTracker X1 foi projetado para ser levado no dia a dia e em aventuras ao ar livre. Use-o em um cordão, prenda-o a uma mochila ou a uma bolsa de bicicleta, ou simplesmente coloque-o no bolso para ter conectividade fora da rede celular sem complicações.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EasyTakingBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Alertas flexíveis por vibração e som** 

O MeshTracker X1 oferece opções flexíveis de notificação com vibração e sinal sonoro integrados. Fique atento às mensagens recebidas em eventos barulhentos, ao pedalar ao ar livre ou ao explorar trilhas tranquilas onde você prefere o mínimo de distrações.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/VibraBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Proteção robusta IP66 para ambientes externos** 

Construído com proteção IP66 contra poeira e água, garantindo desempenho confiável em condições externas adversas, como chuva, lama e trilhas empoeiradas.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IP66Bazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Conectividade USB-C** 
Interface USB-C padrão para carregamento, atualizações de firmware e depuração, projetada para uso robusto ao ar livre e praticidade no dia a dia.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Type-CBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Maior autonomia da bateria** 

Um formato altamente integrado, do tamanho de um cartão, otimizado em torno de uma bateria de alta capacidade de 1100 mAh, oferecendo até 5 dias de autonomia e mantendo-se compacto e portátil para uso ao ar livre e comunicação fora da rede celular.


### Especificações

**Geral**

|Item|Parâmetro|
| :- | :- |
|**Controlador principal**|Nordic nRF52840|
|**Conexão sem fio**|Bluetooth (v5.0)|
|**LoRa**|Semtech LR2021<br/>863–928 MHz<br/>Potência máxima de transmissão: 22 dBm|
|**LED**|1\* RGB|
|**Sinalizador sonoro**|1\* sinalizador sonoro para indicar o status|
|**Botão**|1\* botão para operação|
|**Motor**|1\* DRV2605L|
| **Pressão atmosférica**|Faixa: 300–1100 hPa|
| **Temperatura**<br/>(A temperatura é lida pelo barômetro)| Faixa: -40 a 85°C|
|**Antena**|Interna (GNSS/LoRa/Bluetooth)|
|**Distância de comunicação**|até 8 km|
|**Grau de proteção IP**|IP66|
|**Dimensões**|90\*57\*8 mm|
|**Peso do dispositivo**|45 g|
|**Temperatura de operação**|-20 a 60℃|
|**Certificação**|CE/FCC/RoHS/TELEC|

**Bateria**

|Item|Parâmetro|
| :- | :- |
|**Capacidade da bateria**|Bateria recarregável de alta tensão, 1100 mAh|
|**Monitoramento da bateria**|Envio periódico do nível da bateria|
|**Protocolo de carregamento**|USB Type-C|
|**Entrada de alimentação do dispositivo**|5 V, 0,55 A|
|**Entrada de alimentação da bateria**|4,4 V, 0,22 A|
|**Tensão de corte com carga completa**|4,37 V|
|**Limite de temperatura de carregamento**|5 a +45℃|

O X1 poderá dar origem a uma série de produtos, na qual novos modelos lançados futuramente serão equipados com sensores adicionais (IMU etc.).

### Lista de pinos

<table>
  <tr>
    <th>Componente</th>
    <th>Pino</th>
    <th>Nº do pino</th>
    <th>Protocolo</th>
  </tr>
  <tr>
    <td rowspan="3">LED</td>
    <td>R</td>
    <td>P0.03</td>
    <td rowspan="3">GPIO</td>
  </tr>
  <tr>
    <td>G</td>
    <td>P0.24</td>
  </tr>
  <tr>
    <td>B</td>
    <td>P0.28</td>
  </tr>
  <tr>
    <td>Habilitação da alimentação do sensor</td>
    <td>-</td>
    <td>P1.07</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td>Sinalizador sonoro</td>
    <td>-</td>
    <td>P0.25</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td rowspan="3">Controlador do motor</td>
    <td>EN</td>
    <td>P1.05</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td rowspan="2">Sensor de pressão atmosférica</td>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td rowspan="3">Sensor de 6 eixos (versão futura)</td>
    <td>INT</td>
    <td>P1.02</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td rowspan="3">Sensor de 3 eixos (versão futura)</td>
    <td>INT</td>
    <td>P1.12</td>
    <td>GPIO</td>
  </tr>
    <tr>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td>Botão</td>
    <td>-</td>
    <td>P0.06</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td rowspan="7">LR2021</td>
    <td>SPIMISO</td>
    <td>P1.08</td>
    <td rowspan="4">SPI</td>
  </tr>
  <tr>
    <td>SPIMOSI</td>
    <td>P1.09</td>
  </tr>
  <tr>
    <td>SPISCK</td>
    <td>P0.11</td>
  </tr>
  <tr>
    <td>SPInCS</td>
    <td>P0.12</td>
  </tr>
  <tr>
    <td>LR_RST</td>
    <td>P1.10</td>
    <td rowspan="3">GPIO</td>
  </tr>
  <tr>
    <td>LR_BUSY</td>
    <td>P0.07</td>
  </tr>
  <tr>
    <td>LR_DIO8</td>
    <td>P1.01</td>
  </tr>
  <tr>
    <td rowspan="7">GNSS</td>
    <td>TX</td>
    <td>P0.13</td>
    <td rowspan="2">UART</td>
  </tr>
  <tr>
    <td>RX</td>
    <td>P0.14</td>
  </tr>
  <tr>
    <td>Sleep_INT</td>
    <td>P0.30</td>
    <td rowspan="5">GPIO</td>
  </tr>
  <tr>
    <td>PPS0</td>
    <td>P0.04</td>
  </tr>
  <tr>
    <td>RTC_INT</td>
    <td>P0.29</td>
  </tr>
  <tr>
    <td>PWR_EN</td>
    <td>P1.11</td>
  </tr>
  <tr>
    <td>RTC_PWR_EN</td>
    <td>P1.13</td>
  </tr>
   <tr>
    <td rowspan="6">Memória flash de 8 MB</td>
    <td>SPISCK</td>
    <td>P0.19</td>
    <td rowspan="6">SPI</td>
  </tr>
  <tr>
    <td>SPInCS</td>
    <td>P0.20</td>
  </tr>
  <tr>
    <td>SPIO0</td>
    <td>P0.21</td>
  </tr>
  <tr>
    <td>SPIO1</td>
    <td>P0.22</td>
  </tr>
  <tr>
    <td>SPIO2</td>
    <td>P0.23</td>
  </tr>
  <tr>
    <td>SPIO3</td>
    <td>P1.00</td>
  </tr>
</table>

### Botão

|Ação do botão|Descrição|Sinalizador sonoro|
|- |- |- |
|Pressionar uma vez|Ligar|Melodia ascendente|
|Pressionar duas vezes|Atualizar informações do nó/localização|-|
|Pressionar três vezes|Ligar/desligar o GPS|-|
|Pressionar quatro vezes|Silenciar/reativar o som temporariamente|-|
|Manter pressionado por 5 s|Desligar|Melodia descendente|

### LED

<table>
  <tr>
    <th colspan="2">Estado da luz</th>
    <th colspan="1">Estado do dispositivo</th>
  </tr>
  <tr>
    <td rowspan="4">🟢verde</td>
    <td>Constante</td>
    <td>Dispositivo ligando</td>
  </tr>
  <tr>
    <td>Piscando rapidamente </td>
    <td>Funcionamento normal</td>
  </tr>
  <tr>
    <td>Piscando lentamente </td>
    <td>Carregando</td>
  </tr>
 <tr>
    <td>Constante</td>
    <td>Totalmente carregado</td>
  </tr>
  <tr>
    <td>🔴Vermelho</td>
    <td>Piscando</td>
    <td>Bateria fraca</td>
  </tr>
    <tr>
    <td>⚪️branco</td>
    <td>Constante</td>
    <td>Modo DFU/modo de bootloader</td>
  </tr>
</table>

### Diagrama de hardware

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/HardwareDiagramBu.png" alt="pir" width={900} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/HardwareDiagram729.png" alt="pir" width={900} height="auto" /></p>

### Recursos

[Relatório de teste da bateria](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Battry_Certification.zip)

[Cálculo da duração da bateria.xlsx](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx)

## Suporte técnico e discussão sobre o produto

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