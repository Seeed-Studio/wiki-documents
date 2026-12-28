---
description: "Descripción completa del ecosistema modular Grove de 4 pines de Seeed Studio, que abarca los estándares de distribución de pines I2C, UART, digital y analógico, la compatibilidad con 3,3 V/5 V, las placas base y más de 400 módulos."
title: Introducción al ecosistema Grove
keywords:
  - Grove
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Grove_System
last_update:
  date: 04/02/2026
  author: Matthew
createdAt: '2023-03-13'
updatedAt: '2026-04-02'
url: https://wiki.seeedstudio.com/es/Grove_System/
---
<!-- ![](https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg) -->

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg" style={{width:1000, height:'auto'}}/></div>

## Tabla de contenidos

- [**¿Qué es el Ecosistema Grove?**](#jump1)
- [**¿Qué hay en el Ecosistema Grove?**](#jump2)
  - [**Sensores Grove**](#jump3)
  - [**Módulos de red Grove**](#jump4)
  - [**Accesorios Grove**](#jump5)
  - [**Placas compatibles con la interfaz Grove**](#jump6)
  - [**Kits con módulos Grove y cursos**](#jump7)
  - [**Programa de co‑creación - Módulos Grove**](#jump8)
  - [**Cables Grove**](#jump9)
- [**Proyectos Grove**](#jump10)
- [**Más conocimientos sobre el Ecosistema Grove**](#jump11)
- [**Recursos para Grove**](#jump12)
- [**Soporte técnico y debate sobre productos**](#jump13)

## <span id="jump1"> ¿Qué es el Ecosistema Grove? </span>

Grove es un sistema de creación de prototipos modular con conectores estandarizados. En comparación con los sistemas que usan jumpers o soldadura, el enfoque de bloques de construcción modulares de Grove hace que ensamblar electrónica real sea fácil. El sistema Grove consta de una unidad base y varios módulos con conectores estandarizados. Estos se llamaban originalmente "stems" y "twigs", pero esos nombres se han dejado de usar.

La unidad Base, generalmente un microprocesador, permite conectar fácilmente cualquier entrada o salida de los módulos Grove. Cada módulo Grove normalmente se centra en una sola función, como un botón sencillo o un sensor de frecuencia cardiaca más complejo. No necesitas una unidad Base para conectarte a otros módulos Grove. Puedes utilizar un cable (convertidor Grove a cabecera de pines) para ir desde los pines de la Raspberry Pi o Arduino hasta los conectores Grove.

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Grow Your Idea</font></span></strong>
    </a>
</div> -->

## <span id="jump2"> ¿Qué hay en el Ecosistema Grove? </span>

El ecosistema Grove proporciona un enfoque práctico y fácil de usar para crear prototipos y construir sistemas electrónicos. Su naturaleza modular, los conectores estandarizados y la amplia gama de módulos hacen que tanto principiantes como creadores experimentados puedan ensamblar y experimentar rápidamente con electrónica real.

### <span id="jump3"> Sensores Grove </span>

El ecosistema Grove ofrece una amplia gama de sensores que pueden integrarse fácilmente en tus proyectos de electrónica. Estos sensores están diseñados para abordar funciones específicas y pueden proporcionar diversos tipos de datos de entrada.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/grove_cover.png" style={{width:1000, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/es/Grove_Sensor_Intro/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Plataforma Wiki</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Comprar</font></span></strong></a>
</div>

### <span id="jump4"> Módulos de red Grove</span>

El sistema Grove también incluye módulos de red que permiten la comunicación y la conectividad en tus proyectos. Estos módulos te permiten conectar tu electrónica a diferentes redes, como Wi‑Fi, Bluetooth, LoRa, NFC u otros protocolos estándar.

Con los módulos de red Grove, puedes añadir fácilmente capacidades inalámbricas a tus proyectos, habilitando transmisión de datos, control remoto o interacción con otros dispositivos e internet.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/es/Grove_network_module_intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Plataforma Wiki</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B0%5D=Wi-Fi&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B1%5D=Bluetooth&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B2%5D=LoRa%2FLoRaWan&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B3%5D=Ethernet&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Comprar</font></span></strong></a>
</div>

### <span id="jump5"> Accesorios Grove </span>

Además de sensores y módulos de red, el ecosistema Grove ofrece una variedad de accesorios que complementan y mejoran tus proyectos electrónicos. Estos accesorios incluyen componentes como pantallas LCD, matrices de LED, controladores de motor, módulos de relé y más.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/es/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Plataforma Wiki</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Accessories&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Comprar</font></span></strong></a>
</div>

<!-- - [Grove Sensor](/es/Grove_Sensor_Intro)
- [Grove Network Module](/es/Grove_network_module_intro)
- [Grove Accessories](/es/Grove_Accessories_Intro) -->

<!-- ## Grove Selection Guides

- [Seeed Accelerometer Selection Guide](https://wiki.seeedstudio.com/es/Sensor_accelerometer/)
- [Seeed Barometer Selection Guide](https://wiki.seeedstudio.com/es/Barometer-Selection-Guide/)
- [Seeed Biomedicine Selection Guide](https://wiki.seeedstudio.com/es/Sensor_biomedicine/)
- [Seeed Distance Selection Guide](https://wiki.seeedstudio.com/es/Sensor_distance/)
- [Seeed Gas Sensor Selection Guide](https://wiki.seeedstudio.com/es/Seeed_Gas_Sensor_Selection_Guide/)
- [Seeed Light Sensor Selection Guide](https://wiki.seeedstudio.com/es/Sensor_light/)
- [Seeed Relay Selection Guide](https://wiki.seeedstudio.com/es/Seeed_Relay_Page/)
- [Seeed Sound Selection Guide](https://wiki.seeedstudio.com/es/Sensor_sound/)
 -->

### <span id="jump6"> Placas compatibles con la interfaz Grove </span>

La interfaz Grove está diseñada para ser compatible con una amplia gama de placas de desarrollo y microcontroladores.

#### Publicado por Seeed Studio

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Placa de expansión Seeed Studio XIAO</th>
      <th class="table-trnobg">Grove Base Shield para Arduino</th>
      <th class="table-trnobg">Expansión BitMaker para Micro:bit</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/z/h/zheng1.jpg" style={{width:300, height:'auto'}}/></div></td>
      <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/h/t/httpsstatics3.seeedstudio.comseeedimg2016-09ojyc6a5jtrgslqwc5j7gw9ti.jpg" style={{width:300, height:'auto'}}/></div></td>
      <td class="table-trnobg"><div sawakentyle={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/1/1/114992653_front-05.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Base-Shield-V2.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/CH-BitMaker-V2-p-5330.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para más placas reconocidas que admiten interfaces Grove, como Raspberry Pi, Pi Zero u otras placas lanzadas por Seeed Studio, puedes consultar [aquí (extensiones y kits)](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Extension%2Fhats%2Fexpansion&q=Grove).
:::

#### Publicado por Arduino

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Arduino MKR Connector Carrier</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://store.arduino.cc/cdn/shop/products/ASX00007_03.front_3c2038d5-8a94-4e18-bd9f-37dfe223be5f_643x483.jpg?v=1649769023" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://store.arduino.cc/products/arduino-mkr-connector-carrier-grove-compatible?queryID=undefined" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### Publicado por Adafruit

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Shield FeatherWing para Particle Mesh y todas las Feathers</th>
      <th class="table-trnobg">Cable Grove a STEMMA QT / Qwiic / JST SH</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://cdn-shop.adafruit.com/970x728/4309-00.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://cdn-shop.adafruit.com/970x728/4528-07.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4309" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4528" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### Publicado por DIGI

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Placa de desarrollo con conector Grove - XBee, zócalos de orificio pasante</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://www.digi.com/products/models/76000956/product-images/xbee-th-grove-connector-dev-board" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.digi.com/products/models/76000956" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/es/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki Platform</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Purchase</font></span></strong>
    </a>
</div> -->

### <span id="jump7"> Los kits vienen con los módulos Grove y cursos </span>

#### Basado en placa Arduino

Grove Beginner Kit for Arduino es uno de los mejores kits de iniciación de Arduino para principiantes. Incluye una placa compatible con Arduino con 10 sensores adicionales de Arduino y un diseño de PCB todo en uno. Todos los módulos se han conectado al Seeeduino a través de los orificios estampados de la PCB, por lo que no se necesitan cables Grove para la conexión. Sin embargo, también puedes sacar los módulos y usar cables Grove para conectarlos. ¡Puedes construir cualquier proyecto de Arduino que quieras con este Grove Beginner Kit For Arduino!

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Beginner Kit For Arduino</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Beginner-Kit-For-Arduino/img/Parts.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/es/Grove-Beginner-Kit-For-Arduino" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para más kits sobre Arduino, haz clic [aquí](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Arduino&q=Arduino%20kits).
:::

#### Basado en placa Raspberry Pi

En Seeed, diseñamos 8 tutoriales para que empieces a experimentar con algunos módulos Grove básicos y la placa Raspberry Pi 4. Esta sección proporciona guías sobre cómo se pueden combinar los módulos y aplicarlos en aplicaciones de la vida real.

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Base Kit for Raspberry Pi</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove_Beginner_Kit_for_RaspberryPi/img/groveSystem.png" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/es/Grove_Base_Kit_for_Raspberry_Pi" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para más kits sobre Raspberry Pi, consulta [aquí](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Raspberry%20Pi&q=Raspberry%20Pi%20kits).
:::

#### Basado en placa SeeedStudio XIAO

El público principal de “XIAO: Big Power, Small Board” abarca aficionados, estudiantes, educadores y profesionales de la electrónica y el aprendizaje automático que desean explorar y maximizar el potencial de las plataformas de hardware compactas. Normalmente, estos lectores pueden desempeñar funciones como entusiastas de la electrónica, creadores de proyectos DIY, educadores de electrónica o incluso desarrolladores junior de sistemas embebidos. A medida que avanzan en sus carreras, podrían estar preparándose para roles como ingenieros de diseño electrónico, desarrolladores de IoT o integradores de hardware de aprendizaje automático.

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">XIAO: Big Power, Small Board</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/es/XIAO-Kit-Courses" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para más kits sobre la Serie Seeed Studio XIAO, consulta [aquí](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=XIAO&q=XIAO%20kits).
:::

#### Basado en placa Wio Terminal

Este kit viene con Wio Terminal y un curso en la caja. Este libro está diseñado específicamente para que los educadores puedan adoptar Wio Terminal en el aula o en talleres para mostrar a los estudiantes el poder de TinyML. Proporciona las bases que se tendrían que cubrir para enseñar lo más básico de ML manteniendo los conceptos anclados en ejercicios prácticos.

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Applications Kit ML101 with Prof. Vijay Course</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/HarvardKit/hardvarddetection2.png" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/es/Wio-Terminal-TinyML-Kit-Course" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Más información</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para más kits sobre Wio Terminal, consulta [aquí](https://www.seeedstudio.com/catalogsearch/result/?q=Wio+Terminal+kits).
:::

### <span id="jump8"> Programa de Co-Creación - Módulos Grove  </span>

Seeed Studio Fusion ha lanzado una campaña de co-marca de sensores Grove para ayudar a los ingenieros a convertir sus diseños Grove en productos reales. Los participantes pueden hacer que sus diseños se fabriquen y se vendan en Seeed Studio Bazaar (página de compra del producto).

<div style={{textAlign:'center'}}><img src="https://www.seeedstudio.com/blog/wp-content/uploads/2023/03/project_2.png" style={{width:500, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://docs.google.com/forms/d/e/1FAIpQLSe3A7_rIbn2OLO4JyJd_poGZodItCaRy6M6-3FtdqL3xG1Usg/viewform" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Solicita ahora</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/co-create.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 Más información</font></span></strong></a>
</div>

### <span id="jump9"> Cables Grove </span>

<!-- ![fusion activity](https://www.seeedstudio.com/blog/wp-content/uploads/2022/07/Grove%E6%B4%BB%E5%8A%A81200x.png) -->

#### Cable Grove normal

Hay 5 tipos de cables Grove disponibles para tus proyectos y las longitudes son 5 cm, 20 cm, 30 cm, 40 cm y 50 cm, como se muestra a continuación.

| 5cm | 20 cm | 30 cm | 40 cm | 50 cm |
|-----|-------|-------|-------|-------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_20.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_30.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_40.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_50.jpg)|
|[Consigue uno ahora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-5cm-Cable-5-PCs-Pack.html)|[Consigue uno ahora](https://www.seeedstudio.com/Grove-Universal-4-Pin-20cm-Unbuckled-Cable-5-PCs-Pack-p-749.html)|[Consigue uno ahora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-30cm-Cable-5-PCs-Pack.html)|[Consigue uno ahora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-40cm-Cable-5-PCs-Pack.html)|[Consigue uno ahora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-50cm-Cable-5-PCs-Pack.html)|

#### Grove - Cable de rama

Utiliza este cable para conectar dos módulos Grove I2C a un conector I2C Stem. Este cable es compatible con todos los módulos Grove I2C. Será muy útil cuando necesites conectar más de un dispositivo I2C a tu sistema Grove.

<!-- [![// image](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg)](https://www.seeedstudio.com/depot/grove-branch-cable-5pcs-pack-p-847.html?cPath=98_106_57) -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Puedes verlo en la [página de compra Bazaar](https://www.seeedstudio.com/Grove-Branch-Cable-5PCs-pack.html). Hemos lanzado [Grove - I2C Hub (6 Port)](https://www.seeedstudio.com/Grove-I2C-Hub-6-Port-p-4349.html) para esta función.
:::

<!-- 
Sample applications include:

* Connecting or daisy chaining two or more I2C devices. Multiple branch cables can be used to extend I2C busses.
* Connecting two devices that need to work at the same time. For example, a LED and a Relay could be connected to a Grove Shield using a single Grove Branch Cable. It would then be possible to turn both the LED and the Relay off or on simultaneously since the two devices would be controlled by a single digital pin. -->

#### Grove - Cable de rama para Servo

El Grove Branch Cable para servos se utiliza para conectar uno o dos servos a un proyecto, con la alimentación y la toma de tierra compartidas entre los conectores y señales PWM individuales para cada servo conectadas a los pines con capacidad PWM del Arduino. El conector ranurado de cuatro pines del cable suele conectarse a un zócalo digital del Grove Shield, y el color del cable (amarillo o blanco) indica el pin digital correspondiente para la entrada del servo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_servo.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Puedes verlo en la [página de compra Bazaar](https://www.seeedstudio.com/Grove-Branch-Cable-for-Servo-5PCs-pack.html).
:::

#### Interfaz Grove y Qwiic/STEMMA QT a cables jumper macho/hembra

Este cable te ayuda a conectar múltiples módulos Grove, Qwiic y STEMMA QT a tus placas de desarrollo utilizando un solo cable.

Puedes conectar un módulo Grove y un módulo Qwiic o un módulo STEMMA QT a [Seeeduino Lotus](https://www.seeedstudio.com/Seeeduino-V4-2-p-2517.html) o [Arduino UNO](https://www.seeedstudio.com/Arduino-Uno-Rev3-p-2995.html).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/qwiic.png" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/stemma.png" style={{width:300, height:'auto'}}/></div>

:::tip
Puedes verlo en la [página de compra Bazaar](https://www.seeedstudio.com/Grove-Qwiic-STEMMA-QT-Interface-to-Male-Female-Jumper-Cables-p-4467.html).
:::

#### Grove - Cable de conversión de jumper hembra de 4 pines a Grove de 4 pines (5 PCs por pack)

El cable de conversión de jumper hembra de 4 pines a Grove de 4 pines se ha puesto a disposición en base a las solicitudes de los clientes para usar los módulos Grove directamente con Arduino. El jumper hembra de este cable es compatible con cabeceras de pines de paso 2,54. Con este cable, puedes conectar fácilmente todos los módulos Grove de Seeed a cualquier conector de paso 2,54 mm.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductgrove4p254.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Puedes verlo en la [página de compra Bazaar](https://www.seeedstudio.com/Grove-4-pin-Female-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-PAck.html).
:::

#### Grove - Cable de conversión de jumper macho de 4 pines a Grove de 4 pines (5 PCs por pack)

Grove es un sistema práctico de enchufar y usar con una interfaz especializada, pero eso no significa que no pueda utilizarse en un ecosistema abierto como una placa de pruebas. El jumper macho de este cable es compatible con cabeceras de pines de paso 2,54. Con este cable, puedes conectar fácilmente todos los módulos Grove de Seeed a cualquier conector de paso 2,54 mm.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductmalejumper.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Puedes verlo en la [página de compra Bazaar](https://www.seeedstudio.com/Grove-4-pin-Male-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-Pack.html).
:::

#### Conector hembra Grove - DIP-4P-2.0mm-90 grados

Este es un pack de conectores hembra Grove de 4 pines, paso 2,0 mm, versión de 90 grados, DIP, con 10 unidades, adecuado para realizar transferencias de cables y conectar tu placa a componentes.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4901s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Puedes verlo en la [página de compra Bazaar](https://www.seeedstudio.com/Grove-Universal-4-pin-connector-90-10-PCs.html).
:::

#### Conector hembra Grove - DIP-4P-2.0mm-10 pcs

Este es un pack de conectores hembra Grove de 4 pines, paso 2,0 mm, DIP, con 10 unidades, adecuado para realizar transferencias de cables y conectar tu placa a componentes.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Puedes verlo en la [página de compra Bazaar](https://www.seeedstudio.com/Grove-Universal-4-pin-connector.html).
:::

## ✨ Proyecto de colaboradores

- Esta página es actualizada por el [Proyecto de Colaboradores de Seeed Studio](https://github.com/orgs/Seeed-Studio/projects/6).
- Muchas gracias a [los esfuerzos de Elizabeth](https://github.com/orgs/Seeed-Studio/projects/6?pane=issue&itemId=33931997) por tu contribución, ¡y tu trabajo será exhibido como muestra de nuestro agradecimiento!

## <span id="jump10"> Proyectos Grove </span>

Aquí hay algunos proyectos hechos con Grove para tu referencia. Para más proyectos, por favor consulta [Recipe](https://community.seeedstudio.com/discover.html?t=Grove) o [Instructables](https://www.instructables.com/howto/Grove/).

|Riego automatizado|Notificador IoT en tarro|Espejo mágico|
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/planting.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/notifier.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Magic_mirror.png)|
|[¡HAZLO AHORA!](https://www.instructables.com/id/Automated-Watering-of-Potted-Plants-with-Intel-Edi/)|[¡HAZLO AHORA!](https://www.instructables.com/id/IoT-Jar-Chandelier-Physical-Gmail-Twitter-Facebook/)|[¡HAZLO AHORA!](https://www.instructables.com/id/Magic-Mirror-Mini-Android-Powered/)|

| Oruga loca|Controlador remoto IR por voz| Dispositivo de riego de plantas |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Crazy_Caterpiller.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Learnable_IR_Remote.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/6.jpg)|
|[¡HAZLO AHORA!](https://www.instructables.com/id/Crazy-Caterpillar-an-Arduino-Robot/)|[¡HAZLO AHORA!](https://www.instructables.com/id/Make-a-Voice-Control-IR-Remote-Controller-by-Ardui/)|[¡HAZLO AHORA!](https://www.instructables.com/id/DIY-an-Automatic-Plant-Watering-Device/)|

| Altavoz Wi-Fi | Haz un coche de juguete |Ventilador USB controlado por temperatura|
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Temperature_controlled_fan.png)|
|[¡HAZLO AHORA!](https://www.instructables.com/id/DIY-a-Wi-Fi-Speaker/)|[¡HAZLO AHORA!](https://www.instructables.com/id/Make-a-mini-toy-car-with-Arduino/)|[¡HAZLO AHORA!](https://www.instructables.com/id/Temperature-controlled-USB-fan-MilCandy/)|

| INSIGNIA DE SEGURIDAD de Pokemon Go |Adorno de arcilla con LED| Medidor de calidad de vida |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/10.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/LED_Clay_Ornament.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/12.jpg)|
|[¡HAZLO AHORA!](https://www.instructables.com/id/5-Minutes-to-DIY-Your-Own-Pokemon-Go-SAFETY-BADGE/)|[¡HAZLO AHORA!](https://www.instructables.com/id/LED-Clay-Ornament/)|[¡HAZLO AHORA!](https://www.instructables.com/id/Quality-of-Life-Meter-Mk2-Smarter-and-Connected/)|

|Termómetro mínimo Grove|Sensor de humedad más humano| Caja de juegos PI |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Grove_Minimal_Thermometer.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/More_Humane_Moisture_Sensor.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/15.jpg)|
|[¡HAZLO AHORA!](https://www.instructables.com/id/Grove-Minimal-Thermometer/)|[¡HAZLO AHORA!](https://www.instructables.com/id/More-Humane-Moisture-sensor/)|[¡HAZLO AHORA!](https://www.instructables.com/id/DIY-a-Raspberry-Game-2048/)|

## <span id="jump11"> Más conocimientos sobre el ecosistema Grove </span>

La siguiente información es presentada por Seeed Studio y puede estar desactualizada. ¡Damos la bienvenida a las actualizaciones de la comunidad para renovar el contenido aquí si es necesario!

Para obtener más información sobre cómo contribuir, haz clic <strong><a href="/es/Contributor"><span><font color={'8DC215'} size={"4"}>aquí!</font></span></a></strong>

### Interfaz de los módulos Grove

Puede que notes que los cables Grove vienen en 4 colores diferentes.

- **Pin 1** - Amarillo (por ejemplo, SCL en conectores Grove I2C)
- **Pin 2** - Blanco (por ejemplo, SDA en conectores Grove I2C)
- **Pin 3** - Rojo - VCC en todos los conectores Grove
- **Pin 4** - Negro - GND en todos los conectores Grove

Principalmente hay 4 tipos de interfaz de módulos Grove.

#### Grove Digital

Un conector Grove Digital consta de las cuatro líneas estándar que llegan al conector Grove. Las dos líneas de señal se llaman genéricamente D0 y D1. La mayoría de los módulos solo usan D0, pero algunos (como la pantalla Grove de barra de LED) usan ambas. A menudo, las unidades base tendrán el primer conector llamado D0 y el segundo llamado D1 y estarán cableados como D0/D1 y luego D1/D2, etc.

Ejemplos de módulos Grove Digital son: **módulos de interruptor (Switch Modules)**, el **módulo de ventilador (Fan Module)** y el **módulo LED (LED Module)**. En la Figura 8 puedes ver cómo se ve el conector Grove en el esquema del módulo Grove LED. Pueden ir de muy simples a muy complejos.

|pin|Función  | Nota   |
|--------|------|-----|
|pin1 | Dn   | Entrada/Salida Digital primaria |
|pin2   | Dn+1 | Entrada/Salida Digital secundaria|
|pin3   | VCC  | Alimentación para el módulo Grove, 5V/3.3V|
|pin4 | GND  | Tierra |

#### Grove Analógico

Un conector Grove Analógico consta de las cuatro líneas estándar que llegan al conector Grove. Las dos líneas de señal se llaman genéricamente A0 y A1. La mayoría de los módulos solo usan A0. A menudo, las unidades base tendrán el primer conector llamado A0 y el segundo llamado A1 y estarán cableados como A0/A1 y luego A1/A2, etc.

|pin|Función  | Nota   |
|--------|------|-----|
|pin1 | An | Entrada analógica primaria |
|pin2   | An+1| Entrada analógica secundaria|
|pin3   | VCC  | Alimentación para el módulo Grove, 5V/3.3V|
|pin4 | GND  | Tierra |

#### Grove UART

El módulo Grove UART es una versión especializada de un módulo Grove Digital. Usa tanto el Pin 1 como el Pin 2 para la entrada y transmisión serie. El conector Grove UART está etiquetado desde el punto de vista de la unidad base. En otras palabras, el Pin 1 es la línea RX (que la unidad base usa para recibir datos, por lo que es una entrada), mientras que el Pin 2 es la línea TX (que la unidad base usa para transmitir datos al módulo Grove).

|pin|Función  | Nota   |
|--------|------|-----|
|pin1 | RX | Recepción serie |
|pin2   | TX| Transmisión serie|
|pin3   | VCC  | Alimentación para el módulo Grove, 5V/3.3V|
|pin4 | GND  | Tierra |

#### Grove I2C

Los lectores de larga data de este blog saben que nuestros dispositivos favoritos son los sensores I2C. Hay muchos tipos de sensores Grove I2C disponibles. La mayoría son dispositivos de 5V/3.3V, pero hay unos pocos que son solo de 3.3V o 5.0V. Necesitas comprobar las especificaciones.

El conector Grove I2C tiene el diseño estándar. El Pin 1 es la señal SCL y el Pin 2 es la señal SDA. La alimentación y la tierra son iguales que en los otros conectores. Esta es otra versión especial del conector Grove Digital. De hecho, a menudo el bus I2C en un controlador (como el ESP8266, Raspberry Pi y el Arduino) simplemente usa pines de E/S digitales para implementar el bus I2C. Los pines en la Raspberry Pi y el Arduino son especiales, con soporte de hardware para el bus I2C.

|pin|Función  | Nota   |
|--------|------|-----|
|pin1 | SCL | Reloj I2C |
|pin2   | SDA| Datos I2C|
|pin3   | VCC  | Alimentación para el módulo Grove, 5V/3.3V|
|pin4 | GND  | Tierra |

### Tamaño de Grove

Hay 5 tamaños de placas Grove disponibles.

| 1X1 | 1X2 | 1X3 | 2X2 | 2X3 |
|---|-----|------|-----|----|
|20x20mm|20x40mm|20x60mm|40x40mm|40x60mm|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x1.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x3.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x3.jpg)|

Aquí están las dimensiones.

- Grove 20X20 DIP:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20dip.png)

- Grove 20X20 SMD Horizontal:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20smd_horizontal.png)

- Grove 20X20 SMD Vertical:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20smd_vertical.png)

- Grove 20X40 DIP:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40dip.png)

- Grove 20X40 SMD Horizontal:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40smd_horizontal.png)

- Grove 20X40 SMD Vertical:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40smd_vertical.png)

Para el dibujo mecánico detallado, consulta [Grove Mechnical Drawing](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip).

<!-- 
## Choose your Grove

Want some Grove modules for your project? Here are some recommendations, more products please refer to [Bazaar](https://www.seeedstudio.com/) or [Bazaar-Grove](https://www.seeedstudio.com/catalogsearch/result/?q=Grove).

### Grove Basic Input and Output

| Grove - LED| Grove - Rotary Angle Sensor |Grove - Button(P)|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Red_LED/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/101020017.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Button/image/Button_p_s.png)|
| [More Details](https://www.seeedstudio.com/Grove-Red-LED.html) | [More Details](https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html) | [More Details](https://www.seeedstudio.com/Grove-Button-P.html) |

| Grove - Micro Switch| Grove - Encoder | Grove - I2C Touch Sensor |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Switch-P/img/small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/basic_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-I2C_Touch_Sensor/img/45d_small.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-Micro-Switch.html) | [More Details](https://www.seeedstudio.com/Grove-Encoder-p-1352.html) | [More Details](https://www.seeedstudio.com/Grove-I2C-Touch-Sensor-p-840.html) |

### Grove for Display

| OLED Display 0.96" (SSD1315) | OLED Display 1.12" V2 | Triple Color E-Ink Display 2.13" |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-OLED-Display-0.96-SSD1315-/img/Grove-OLED-Displey-0.96-SSD1315-thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_OLED_1.12/images/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_2.13/img/thumbnail.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-OLED-Display-0-96-SSD1315-p-4294.html) | [More Details](https://www.seeedstudio.com/Grove-OLED-Display-1-12-V2.html) | [More Details](https://www.seeedstudio.com/Grove-Triple-Color-E-Ink-Display-2-13-p-2889.html) |

|Tripple Color E-Ink Diaplay 1.54"|0.54 Red Dual Alphanumeric Display|4 Digit Display|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_1.54/img/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-0.54-Red-Dual-Alphanumeric-Display/img/front-s.png)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-4-Digit_Display/img/Thumbnail.png)|
| [More Details](https://www.seeedstudio.com/Grove-LCD-RGB-Backlight-p-1643.html) | [More Details](https://www.seeedstudio.com/Grove-4-Digit-Display-p-1198.html) | [More Details](https://www.seeedstudio.com/Grove-LED-Bar-v2.0-p-2474.html) |

### Grove for Motion Detect

|Single Axis Analog Accelerometer| Digital Accelerometer(±400g) | 3-Axis Digital Gyro |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001/img/Grove---Single-Axis-Analog-Accelerometer-100g-ADXL1001-thumbnail.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_3.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001-p-4035.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer%28%C2%B1400g%29-p-1897.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Gyro-p-750.html)|

| 3-Axis Digital Compass | 3-Axis Digital Compass V2 | 3-Axis Analog Accelerometer |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_4.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-3-Axis_Digitial_Compass_v2.0/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_6.JPG)|
|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-p-759.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-V2.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Analog-Accelerometer-p-1086.html)|

| Acelerómetro digital de 3 ejes (±16g) | Acelerómetro y brújula de 6 ejes v2.0 | Acelerómetro y giroscopio de 6 ejes |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_9.jpg)|
|[Más detalles](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer(%C2%B116g)-p-1156.html)|[Más detalles](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Compass-v2.0-p-2476.html)|[Más detalles](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Gyroscope-p-2606.html)|

### Grove para comunicación

| Uart Wifi V2 | Kit de enlace RF simple de 433MHz | Lector RFID de 125KHz |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Uart_Wifi/img/V2/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_5.jpg)|
|[Más detalles](https://www.seeedstudio.com/Grove-UART-WiFi-V2-ESP8285.html)|[Más detalles](https://www.seeedstudio.com/Grove-433MHz-Simple-RF-link-kit-p-1062.html)|[Más detalles](https://www.seeedstudio.com/Grove-125KHz-RFID-Reader-p-1008.html)|

|BLE|BLE (modo dual) |BLE Shield|
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_6.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Seeed_BLE_Shield/img/small.png)|
|[Más detalles](https://www.seeedstudio.com/Grove-BLE-p-1929.html)|[Más detalles](https://www.seeedstudio.com/Grove-BLE-(dual-model)-p-2407.html)|[Más detalles](https://www.seeedstudio.com/Seeed-Blueseeed-Shield-HM11.html)|

|Antena NFC| Grove - NFC | Grove - Etiqueta NFC |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_9.jpg)|
|[Más detalles](https://www.seeedstudio.com/NFC-Antenna-p-1805.html)|[Más detalles](https://www.seeedstudio.com/Grove-NFC-p-1804.html)|[Más detalles](https://www.seeedstudio.com/Grove-NFC-Tag-p-1866.html)|

### Grove para entorno

|Sensor de CO2, temperatura y humedad|Sensor de gas multicanal v2|Sensor de temperatura, humedad y barómetro|
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-CO2-Temperature-Humidity-Sensor-SCD30/img/thumbnial.png)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Multichannel_Gas_Sensor/img/Grove-Multichannel_Gas_Sensor_V2_101020820/IMG/V2.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_3.jpg)|
|[Más detalles](https://www.seeedstudio.com/Grove-CO2-Temperature-Humidity-Sensor-SCD30-p-2911.html)|[Más detalles](https://www.seeedstudio.com/Grove-Multichannel-Gas-Sensor-v2-p-4569.html)|[Más detalles](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)|

|Sensor de fuerza redondo|Sensor de calidad del aire v1.3| Sensor de gas (O2) |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Round_Force_Sensor_FSR402/img/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Air_Quality_Sensor_v1.3/img/Grove_Air_Quality_Sensor_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_6.jpg)|
|[Más detalles](https://www.seeedstudio.com/Grove-Round-Force-Sensor-FSR402.html)|[Más detalles](https://www.seeedstudio.com/Grove-Air-Quality-Sensor-v1-3-Arduino-Compatible.html)|[Más detalles](https://www.seeedstudio.com/Grove-Gas-Sensor(O2)-p-1541.html)|

| Sensor de polvo | Sensor de humedad |Kit de sensor de presión integrado|
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP/img/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-thumbnail.jpg)|
|[Más detalles](https://www.seeedstudio.com/Grove-Dust-Sensor-p-1050.html)|[Más detalles](https://www.seeedstudio.com/Grove-Moisture-Sensor-p-955.html)|[Más detalles](https://www.seeedstudio.com/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-p-4295.html)|

### Grove para robot

| Controlador de motor mini I2C | Controlador de motor I2C | Grove - Servo |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_1.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_3.jpg)|
|[Más detalles](https://www.seeedstudio.com/Grove%C2%A0-%C2%A0I2C%C2%A0Mini%C2%A0Motor%C2%A0Driver-p-2508.html)|[Más detalles](https://www.seeedstudio.com/Grove-I2C-Motor-Driver-p-907.html)|[Más detalles](https://www.seeedstudio.com/Grove-Servo-p-1241.html)|

|Buscador de línea v1.1| Sensor ultrasónico | Sensor de proximidad infrarrojo de 80cm |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Line_Finder/img/line_finder_s.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_6.jpg)|
|[Más detalles](https://www.seeedstudio.com/Grove-Line-Finder-v1-1.html)|[Más detalles](https://www.seeedstudio.com/Grove-Ultrasonic-Ranger-p-960.html)|[Más detalles](https://www.seeedstudio.com/Grove-80cm-Infrared-Proximity-Sensor-p-788.html)| -->

## <span id="jump12"> Recursos para Grove </span>

【**ZIP**】[Dibujo mecánico de Grove](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip)

【**ZIP**】[Dimensiones de Grove 20X20 DIP](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-Plug-vertical.zip)

【**ZIP**】[Dimensiones de Grove 20X40 DIP](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-Plug-vertical.zip)

【**ZIP**】[Dimensiones de Grove 20X20 SMD vertical](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-SMD-vertical.zip)

【**ZIP**】[Dimensiones de Grove 20X40 SMD vertical](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-vertical.zip)

【**ZIP**】[Dimensiones de Grove 20X20 SMD horizontal](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove20x20-SMD-horizontal.zip)

【**ZIP**】[Dimensiones de Grove 20X40 SMD horizontal](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-horizontal.zip)

## <span id="jump13"> Soporte técnico y debate sobre el producto </span>

Gracias por elegir nuestros productos. Estamos aquí para ofrecerte distintos tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
