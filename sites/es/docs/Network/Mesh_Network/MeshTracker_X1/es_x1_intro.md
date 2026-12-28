---
description: Introducción a SenseCAP MeshTracker X1 para Meshtastic. Esta wiki presenta las características, especificaciones, descripción general del hardware, botón, LED y lista de pines.
title: Introducción a SenseCAP MeshTracker X1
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
url: https://wiki.seeedstudio.com/es/meshtracker_x1_intro/
createdAt: '2026-07-13'
updatedAt: '2026-09-18'
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora </font></span></strong>
    </a>
</div>

El primer dispositivo Meshtastic del mundo del tamaño de una tarjeta con GPS de doble banda. Diseñado para ofrecer comunicaciones fiables sin cobertura celular, MeshTracker X1 es un rastreador GPS [Meshtastic®](https://meshtastic.org/) con clasificación IP66 compatible con frecuencias de 863–928 MHz. Equipado con el chip LoRa Semtech LR2021 de última generación, cuenta con conectividad USB-C, hasta 5 días de autonomía y un diseño compacto preparado para exteriores.

### Características
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/LoRaWio/20260723-194348.jpg" alt="pir" width={900} height="auto" /></p>


- **Un dispositivo Meshtastic que realmente llevarás contigo** 

SenseCAP MeshTracker X1 está diseñado para quienes necesitan comunicarse y compartir su ubicación de forma fiable fuera de las redes celulares, ya sea al aire libre, en grandes eventos o durante situaciones de emergencia. Gracias a su formato realmente portátil y su resistente protección IP66, lleva la conectividad Meshtastic al uso cotidiano y al trabajo de campo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/CompactTracker.jpg" alt="pir" width={900} height="auto" /></p>

- **Seguimiento GPS de doble banda ultrapreciso** 

Gracias al GNSS de doble banda L1+L5 y a un barómetro integrado, MeshTracker X1 ofrece un posicionamiento y una medición de altitud más fiables que el GPS de banda única. También es el primer dispositivo Meshtastic del mundo del tamaño de una tarjeta con GPS de doble banda.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/GNSSBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Conectividad LoRa de nueva generación (LR2021)** 

Equipado con Semtech LR2021, MeshTracker X1 ofrece un mayor rendimiento de RF, con una sensibilidad de hasta -141 dBm y velocidades de datos FLRC de 2.6 Mbps para una comunicación en malla más rápida y fiable, sentando las bases para futuras funciones como la transmisión de voz e imágenes.

- **Comunicación fiable de largo alcance** 

Probado a 915 MHz, MeshTracker X1 permite una comunicación fiable a distancias de hasta 8 km con línea de visión despejada, manteniendo a los equipos conectados durante aventuras al aire libre, eventos y situaciones de emergencia.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Dazzaristance.jpg" alt="pir" width={900} height="auto" /></p>

- **Diseño del tamaño de una tarjeta, fácil de transportar** 

Delgado y ligero, MeshTracker X1 está diseñado para llevarlo a diario durante aventuras al aire libre. Llévalo con un cordón, sujétalo a una mochila o a una bolsa de bicicleta, o simplemente guárdalo en el bolsillo para disfrutar de conectividad sin cobertura celular.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EasyTakingBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Alertas flexibles por vibración y sonido** 

MeshTracker X1 ofrece opciones de notificación flexibles mediante vibración y un zumbador integrados. Mantente al tanto de los mensajes entrantes tanto en un evento ruidoso como al desplazarte al aire libre o explorar senderos tranquilos donde prefieras minimizar las distracciones.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/VibraBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Resistente protección IP66 para exteriores** 

Fabricado con protección IP66 contra el polvo y el agua, garantiza un funcionamiento fiable en condiciones exteriores adversas, como lluvia, barro y senderos polvorientos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IP66Bazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Conectividad USB-C** 
Interfaz USB-C estándar para carga, actualizaciones de firmware y depuración, diseñada para un uso resistente en exteriores y la comodidad diaria.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Type-CBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **Mayor autonomía de la batería** 

Un formato del tamaño de una tarjeta con un alto nivel de integración, optimizado en torno a una batería de alta capacidad de 1100mAh, que ofrece hasta 5 días de autonomía y mantiene un diseño compacto y portátil para llevarlo al aire libre y comunicarse sin cobertura celular.


### Especificaciones

**General**

|Elemento|Parámetro|
| :- | :- |
|**Controlador principal**|Nordic nRF52840|
|**Conexión inalámbrica**|Bluetooth (v5.0)|
|**LoRa**|Semtech LR2021<br/>863–928 MHz<br/>Potencia máxima de transmisión: 22dBm|
|**LED**|1\* RGB|
|**Zumbador**|1\* zumbador para indicar el estado|
|**Botón**|1\* botón de control|
|**Motor**|1\* DRV2605L|
| **Presión atmosférica**|Rango: 300–1100 hPa|
| **Temperatura**<br/>(La temperatura se lee del barómetro)| Rango:-40-85°C|
|**Antena**|Interna (GNSS/LoRa/Bluetooth)|
|**Distancia de comunicación**|hasta 8 km|
|**Clasificación IP**|IP66|
|**Dimensiones**|90\*57\*8 mm|
|**Peso del dispositivo**|45g|
|**Temperatura de funcionamiento**|-20 a 60℃|
|**Certificación**|CE/FCC/RoHS/TELEC|

**Batería**

|Elemento|Parámetro|
| :- | :- |
|**Capacidad de la batería**|Batería recargable de alto voltaje, 1100mAh|
|**Supervisión de la batería**|Envío periódico del nivel de batería|
|**Protocolo de carga**|USB Type-C|
|**Entrada de alimentación del dispositivo**|5V, 0.55A|
|**Entrada de alimentación de la batería**|4.4V, 0.22A|
|**Voltaje de corte con carga completa**|4.37V|
|**Límite de temperatura de carga**|5 a +45℃|

X1 podría convertirse en una serie de productos, cuyos nuevos modelos futuros estarán equipados con sensores adicionales (IMU, etc.).

### Lista de pines

<table>
  <tr>
    <th>Componente</th>
    <th>Pin</th>
    <th>N.º de pin</th>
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
    <td>Habilitación de alimentación del sensor</td>
    <td>-</td>
    <td>P1.07</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td>Zumbador</td>
    <td>-</td>
    <td>P0.25</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td rowspan="3">Controlador del motor</td>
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
    <td rowspan="2">Sensor de presión atmosférica</td>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td rowspan="3">Sensor de 6 ejes (versión futura)</td>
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
    <td rowspan="3">Sensor de 3 ejes (versión futura)</td>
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
    <td>Botón</td>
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
    <td rowspan="6">Memoria flash de 8MB</td>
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

### Botón

|Acción del botón|Descripción|Zumbador|
|- |- |- |
|Pulsar una vez|Encender|Melodía ascendente|
|Pulsar dos veces|Actualizar información del nodo o la ubicación|-|
|Pulsar tres veces|Activar o desactivar el GPS|-|
|Pulsar cuatro veces|Silenciar o reactivar el sonido temporalmente|-|
|Mantener pulsado durante 5 s|Apagar|Melodía descendente|

### LED

<table>
  <tr>
    <th colspan="2">Estado de la luz</th>
    <th colspan="1">Estado del dispositivo</th>
  </tr>
  <tr>
    <td rowspan="4">🟢verde</td>
    <td>Fija</td>
    <td>Dispositivo encendiéndose</td>
  </tr>
  <tr>
    <td>Parpadeo rápido </td>
    <td>Funcionamiento normal</td>
  </tr>
  <tr>
    <td>Parpadeo lento </td>
    <td>Cargando</td>
  </tr>
 <tr>
    <td>Fija</td>
    <td>Carga completa</td>
  </tr>
  <tr>
    <td>🔴Rojo</td>
    <td>Parpadeo</td>
    <td>Batería baja</td>
  </tr>
    <tr>
    <td>⚪️blanco</td>
    <td>Fija</td>
    <td>Modo DFU/Modo de cargador de arranque</td>
  </tr>
</table>

### Diagrama de hardware

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/HardwareDiagramBu.png" alt="pir" width={900} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/HardwareDiagram729.png" alt="pir" width={900} height="auto" /></p>

### Recursos

[Informe de pruebas de la batería](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Battry_Certification.zip)

[Cálculo de la duración de la batería.xlsx](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx)

## Soporte técnico y debate sobre productos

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