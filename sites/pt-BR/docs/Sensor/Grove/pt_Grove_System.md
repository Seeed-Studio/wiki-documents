---
description: "Visão geral completa do ecossistema modular de 4 pinos Grove da Seeed Studio, abrangendo os padrões de pinagem I2C, UART, digital e analógico, compatibilidade com 3,3 V/5 V, shields de base e mais de 400 módulos."
title: Introdução ao ecossistema Grove
keywords:
  - Grove
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Grove_System
last_update:
  date: 04/02/2026
  author: Matthew
createdAt: '2023-03-13'
updatedAt: '2026-04-02'
url: https://wiki.seeedstudio.com/pt-br/Grove_System/
---
<!-- ![](https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg) -->

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg" style={{width:1000, height:'auto'}}/></div>

## Índice

- [**O que é o Ecossistema Grove?**](#jump1)
- [**O que há no Ecossistema Grove?**](#jump2)
  - [**Sensores Grove**](#jump3)
  - [**Módulos de Rede Grove**](#jump4)
  - [**Acessórios Grove**](#jump5)
  - [**Placas compatíveis com a interface Grove**](#jump6)
  - [**Kits com Módulos Grove e Cursos**](#jump7)
  - [**Programa de Co-criação - Módulos Grove**](#jump8)
  - [**Cabos Grove**](#jump9)
- [**Projetos Grove**](#jump10)
- [**Mais conhecimento sobre o Ecossistema Grove**](#jump11)
- [**Recursos para Grove**](#jump12)
- [**Suporte Técnico e Discussão de Produtos**](#jump13)

## <span id="jump1"> O que é o Ecossistema Grove? </span>

Grove é um sistema de prototipagem modular com conectores padronizados. Em comparação com sistemas que usam jumpers ou solda, a abordagem modular de blocos de montagem do Grove torna fácil montar eletrônicos reais. O sistema Grove consiste em uma unidade base e vários módulos com conectores padronizados. Eles eram originalmente chamados de "stems" e "twigs", mas esses nomes foram descontinuados.

A unidade Base, geralmente um microprocessador, permite a conexão fácil de qualquer entrada ou saída a partir dos módulos Grove. Cada módulo Grove normalmente atende a uma única função, como um botão simples ou um sensor de frequência cardíaca mais complexo. Você não precisa de uma unidade Base para se conectar a outros módulos Grove. Você pode usar um cabo (Conversor Grove para Pin Header) para ir dos pinos no Raspberry Pi ou Arduino até os conectores Grove.

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Grow Your Idea</font></span></strong>
    </a>
</div> -->

## <span id="jump2"> O que há no Ecossistema Grove? </span>

O ecossistema Grove oferece uma abordagem conveniente e fácil de usar para prototipar e construir sistemas eletrônicos. Sua natureza modular, conectores padronizados e ampla variedade de módulos tornam fácil para iniciantes e makers experientes montar e experimentar com eletrônicos reais rapidamente.

### <span id="jump3"> Sensores Grove </span>

O ecossistema Grove oferece uma ampla variedade de sensores que podem ser facilmente integrados aos seus projetos de eletrônica. Esses sensores são projetados para atender a funções específicas e podem fornecer vários tipos de dados de entrada.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/grove_cover.png" style={{width:1000, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/pt-br/Grove_Sensor_Intro/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Plataforma Wiki</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Comprar</font></span></strong></a>
</div>

### <span id="jump4"> Módulos de Rede Grove</span>

O sistema Grove também inclui módulos de rede que permitem comunicação e conectividade em seus projetos. Esses módulos permitem conectar sua eletrônica a diferentes redes, como Wi-Fi, Bluetooth, LoRa, NFC ou outros protocolos padrão.

Com os módulos de rede Grove, você pode adicionar facilmente recursos sem fio aos seus projetos, permitindo transmissão de dados, controle remoto ou interação com outros dispositivos e com a internet.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/pt-br/Grove_network_module_intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Plataforma Wiki</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B0%5D=Wi-Fi&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B1%5D=Bluetooth&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B2%5D=LoRa%2FLoRaWan&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B3%5D=Ethernet&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Comprar</font></span></strong></a>
</div>

### <span id="jump5"> Acessórios Grove </span>

Além de sensores e módulos de rede, o ecossistema Grove oferece uma variedade de acessórios que complementam e aprimoram seus projetos de eletrônica. Esses acessórios incluem componentes como displays LCD, matrizes de LED, drivers de motor, módulos de relé e muito mais.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/pt-br/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Plataforma Wiki</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Accessories&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Comprar</font></span></strong></a>
</div>

<!-- - [Grove Sensor](/pt-br/Grove_Sensor_Intro)
- [Grove Network Module](/pt-br/Grove_network_module_intro)
- [Grove Accessories](/pt-br/Grove_Accessories_Intro) -->

<!-- ## Grove Selection Guides

- [Seeed Accelerometer Selection Guide](https://wiki.seeedstudio.com/pt-br/Sensor_accelerometer/)
- [Seeed Barometer Selection Guide](https://wiki.seeedstudio.com/pt-br/Barometer-Selection-Guide/)
- [Seeed Biomedicine Selection Guide](https://wiki.seeedstudio.com/pt-br/Sensor_biomedicine/)
- [Seeed Distance Selection Guide](https://wiki.seeedstudio.com/pt-br/Sensor_distance/)
- [Seeed Gas Sensor Selection Guide](https://wiki.seeedstudio.com/pt-br/Seeed_Gas_Sensor_Selection_Guide/)
- [Seeed Light Sensor Selection Guide](https://wiki.seeedstudio.com/pt-br/Sensor_light/)
- [Seeed Relay Selection Guide](https://wiki.seeedstudio.com/pt-br/Seeed_Relay_Page/)
- [Seeed Sound Selection Guide](https://wiki.seeedstudio.com/pt-br/Sensor_sound/)
 -->

### <span id="jump6"> As Placas compatíveis com a interface Grove </span>

A interface Grove foi projetada para ser compatível com uma ampla variedade de placas de desenvolvimento e microcontroladores.

#### Publicado pela Seeed Studio

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Placa de expansão Seeed Studio XIAO</th>
      <th class="table-trnobg">Grove Base Shield para Arduino</th>
      <th class="table-trnobg">Expansão BitMaker para Micro:bit</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/z/h/zheng1.jpg" style={{width:300, height:'auto'}}/></div></td>
      <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/h/t/httpsstatics3.seeedstudio.comseeedimg2016-09ojyc6a5jtrgslqwc5j7gw9ti.jpg" style={{width:300, height:'auto'}}/></div></td>
      <td class="table-trnobg"><div sawakentyle={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/1/1/114992653_front-05.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Base-Shield-V2.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/CH-BitMaker-V2-p-5330.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para mais placas reconhecidas que suportam interfaces Grove, como Raspberry Pi, Pi Zero ou outras placas lançadas pela Seeed Studio, você pode conferir [aqui (extensões e kits)](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Extension%2Fhats%2Fexpansion&q=Grove).
:::

#### Publicado pela Arduino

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://store.arduino.cc/products/arduino-mkr-connector-carrier-grove-compatible?queryID=undefined" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### Publicado pela Adafruit

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Shield FeatherWing para Particle Mesh e todas as Feathers</th>
      <th class="table-trnobg">Cabo Grove para STEMMA QT / Qwiic / JST SH</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://cdn-shop.adafruit.com/970x728/4309-00.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://cdn-shop.adafruit.com/970x728/4528-07.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4309" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4528" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### Publicado por DIGI

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Placa de desenvolvimento com conector Grove - XBee, soquetes de furação</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://www.digi.com/products/models/76000956/product-images/xbee-th-grove-connector-dev-board" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.digi.com/products/models/76000956" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/pt-br/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki Platform</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Purchase</font></span></strong>
    </a>
</div> -->

### <span id="jump7"> Os kits vêm com os módulos Grove e cursos </span>

#### Baseado em placa Arduino

O Grove Beginner Kit for Arduino é um dos melhores kits Grove Beginner Kit for Arduino para iniciantes. Ele inclui uma placa compatível com Arduino com 10 sensores adicionais para Arduino e um design de PCB tudo-em-um. Todos os módulos foram conectados ao Seeeduino através dos furos estampados na PCB, portanto, cabos Grove não são necessários para a conexão. No entanto, você também pode retirar os módulos e usar cabos Grove para conectá-los. Você pode criar qualquer projeto Arduino que quiser com este Grove Beginner Kit For Arduino!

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/pt-br/Grove-Beginner-Kit-For-Arduino" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para mais kits sobre Arduino, clique [aqui](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Arduino&q=Arduino%20kits).
:::

#### Baseado em placa Raspberry Pi

Na Seeed, projetamos 8 tutoriais para você começar a experimentar alguns módulos Grove básicos e a placa Raspberry Pi 4. Esta seção fornece guias sobre como os módulos podem ser combinados e aplicados em aplicações do mundo real.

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/pt-br/Grove_Base_Kit_for_Raspberry_Pi" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para mais kits sobre Raspberry Pi, consulte [aqui](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Raspberry%20Pi&q=Raspberry%20Pi%20kits).
:::

#### Baseado em placa SeeedStudio XIAO

O público-alvo principal de “XIAO: Big Power, Small Board” engloba hobbistas, estudantes, educadores e profissionais em eletrônica e aprendizado de máquina que desejam explorar e maximizar o potencial de plataformas de hardware compactas. Normalmente, esses leitores podem ocupar posições como entusiastas de eletrônica, criadores de projetos DIY, educadores de eletrônica ou até desenvolvedores juniores de sistemas embarcados. À medida que avançam em suas carreiras, podem estar se preparando para cargos como engenheiros de projeto eletrônico, desenvolvedores de IoT ou integradores de hardware de aprendizado de máquina.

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/pt-br/XIAO-Kit-Courses" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para mais kits sobre a linha Seeed Studio XIAO, consulte [aqui](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=XIAO&q=XIAO%20kits).
:::

#### Baseado em placa Wio Terminal

Este kit vem com o Wio Terminal e um curso na caixa. Este livro é projetado especificamente para que educadores possam adotar o Wio Terminal em sala de aula ou em workshops para mostrar aos alunos o poder do TinyML. Ele fornece as bases que alguém teria de abordar para ensinar o básico de ML, mantendo os conceitos ancorados em exercícios práticos.

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Kit de Aplicações ML101 com curso do Prof. Vijay</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/HarvardKit/hardvarddetection2.png" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/pt-br/Wio-Terminal-TinyML-Kit-Course" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
Para mais kits sobre Wio Terminal, consulte [aqui](https://www.seeedstudio.com/catalogsearch/result/?q=Wio+Terminal+kits).
:::

### <span id="jump8"> Programa de cocriação - módulos Grove  </span>

A Seeed Studio Fusion lançou uma campanha de co-marca de sensores Grove para ajudar engenheiros a transformar seus projetos Grove em produtos reais. Os participantes podem ter seus projetos fabricados e vendidos no Seeed Studio Bazaar (página de compra do produto).

<div style={{textAlign:'center'}}><img src="https://www.seeedstudio.com/blog/wp-content/uploads/2023/03/project_2.png" style={{width:500, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://docs.google.com/forms/d/e/1FAIpQLSe3A7_rIbn2OLO4JyJd_poGZodItCaRy6M6-3FtdqL3xG1Usg/viewform" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Inscreva-se agora</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/co-create.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 Mais informações</font></span></strong></a>
</div>

### <span id="jump9"> Cabos Grove </span>

<!-- ![fusion activity](https://www.seeedstudio.com/blog/wp-content/uploads/2022/07/Grove%E6%B4%BB%E5%8A%A81200x.png) -->

#### Cabo Grove normal

Há 5 tipos de cabos Grove disponíveis para seus projetos e os comprimentos são 5cm, 20cm, 30cm, 40cm e 50 cm, mostrados abaixo.

| 5cm | 20 cm | 30 cm | 40 cm | 50 cm |
|-----|-------|-------|-------|-------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_20.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_30.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_40.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_50.jpg)|
|[Adquira agora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-5cm-Cable-5-PCs-Pack.html)|[Adquira agora](https://www.seeedstudio.com/Grove-Universal-4-Pin-20cm-Unbuckled-Cable-5-PCs-Pack-p-749.html)|[Adquira agora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-30cm-Cable-5-PCs-Pack.html)|[Adquira agora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-40cm-Cable-5-PCs-Pack.html)|[Adquira agora](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-50cm-Cable-5-PCs-Pack.html)|

#### Grove - Cabo Ramificado

Use este cabo para conectar dois módulos Grove I2C a um conector Stem I2C. Este cabo é compatível com todos os módulos Grove I2C. Ele será muito útil quando você precisar conectar mais de um dispositivo I2C ao seu sistema Grove.

<!-- [![// image](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg)](https://www.seeedstudio.com/depot/grove-branch-cable-5pcs-pack-p-847.html?cPath=98_106_57) -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Você pode conferir na [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Branch-Cable-5PCs-pack.html). Lançamos o [Grove - I2C Hub (6 Port)](https://www.seeedstudio.com/Grove-I2C-Hub-6-Port-p-4349.html) para essa função.
:::

<!-- 
Sample applications include:

* Connecting or daisy chaining two or more I2C devices. Multiple branch cables can be used to extend I2C busses.
* Connecting two devices that need to work at the same time. For example, a LED and a Relay could be connected to a Grove Shield using a single Grove Branch Cable. It would then be possible to turn both the LED and the Relay off or on simultaneously since the two devices would be controlled by a single digital pin. -->

#### Grove - Cabo Ramificado para Servo

O Grove Branch Cable para Servos é usado para conectar um ou dois servos a um projeto, com alimentação e terra compartilhados entre os conectores e sinais PWM individuais para cada servo conectado aos pinos com capacidade PWM do Arduino. O conector com chave de quatro pinos do cabo é normalmente conectado a um soquete digital do Grove Shield, e a cor do fio (amarelo ou branco) indica o pino digital correspondente para a entrada do servo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_servo.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Você pode conferir na [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Branch-Cable-for-Servo-5PCs-pack.html).
:::

#### Interface Grove & Qwiic/STEMMA QT para Cabos Jumper Macho/Fêmea

Este cabo ajuda você a conectar múltiplos módulos Grove, Qwiic e STEMMA QT às suas placas de desenvolvimento usando um único cabo.

Você pode conectar um módulo Grove e um módulo Qwiic ou módulo STEMMA QT ao [Seeeduino Lotus](https://www.seeedstudio.com/Seeeduino-V4-2-p-2517.html) ou ao [Arduino UNO](https://www.seeedstudio.com/Arduino-Uno-Rev3-p-2995.html).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/qwiic.png" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/stemma.png" style={{width:300, height:'auto'}}/></div>

:::tip
Você pode conferir na [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Qwiic-STEMMA-QT-Interface-to-Male-Female-Jumper-Cables-p-4467.html).
:::

#### Grove - Cabo de Conversão Jumper Fêmea de 4 pinos para Grove de 4 pinos (5 PCs por Pacote)

O cabo de conversão Jumper Fêmea de 4 pinos para Grove de 4 pinos está sendo disponibilizado com base em pedidos de clientes para usar módulos Grove diretamente com Arduino. O jumper fêmea deste cabo é compatível com cabeçalhos de pinos de passo 2,54. Com este cabo, você pode conectar facilmente todos os módulos Grove da Seeed a qualquer conector de passo 2,54 mm.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductgrove4p254.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Você pode conferir na [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-4-pin-Female-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-PAck.html).
:::

#### Grove - Cabo de Conversão Jumper Macho de 4 pinos para Grove de 4 pinos (5 PCs por Pacote)

Grove é um sistema conveniente de plug-and-play com interface especializada, mas isso não significa que ele não possa ser usado em um ecossistema aberto como a protoboard. O jumper macho deste cabo é compatível com cabeçalhos de pinos de passo 2,54. Com este cabo, você pode conectar facilmente todos os módulos Grove da Seeed a qualquer conector de passo 2,54 mm.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductmalejumper.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Você pode conferir na [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-4-pin-Male-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-Pack.html).
:::

#### Conector Fêmea Grove - DIP-4P-2.0mm-90-Graus

Este é um pack de conectores fêmea Grove DIP de 4 pinos, passo 2,0 mm, versão de 90 graus, com 10 peças, que é adequado para realizar transferências de fios e conectar sua placa a componentes.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4901s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Você pode conferir na [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Universal-4-pin-connector-90-10-PCs.html).
:::

#### Conector Fêmea Grove - DIP-4P-2.0mm-10 Peças

Este é um pack de conectores fêmea Grove DIP de 4 pinos, passo 2,0 mm, com 10 peças, que é adequado para realizar transferências de fios e conectar sua placa a componentes.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
Você pode conferir na [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Universal-4-pin-connector.html).
:::

## ✨ Projeto de Contribuidores

- Esta página é atualizada pelo [Seeed Studio Contributor Project](https://github.com/orgs/Seeed-Studio/projects/6).
- Muito obrigado aos [esforços da Elizabeth](https://github.com/orgs/Seeed-Studio/projects/6?pane=issue&itemId=33931997) pela sua contribuição; seu trabalho será exibido como um símbolo de nossa apreciação!

## <span id="jump10"> Projetos Grove </span>

Aqui estão alguns projetos feitos com Grove para sua referência. Para mais projetos, consulte o [Recipe](https://community.seeedstudio.com/discover.html?t=Grove) ou o [Instructables](https://www.instructables.com/howto/Grove/).

|Irrigação Automatizada|Notificador IoT em Pote|Espelho Mágico|
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/planting.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/notifier.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Magic_mirror.png)|
|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Automated-Watering-of-Potted-Plants-with-Intel-Edi/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/IoT-Jar-Chandelier-Physical-Gmail-Twitter-Facebook/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Magic-Mirror-Mini-Android-Powered/)|

| Lagarta Maluca|Controle Remoto IR por Voz| Dispositivo de Irrigação de Plantas |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Crazy_Caterpiller.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Learnable_IR_Remote.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/6.jpg)|
|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Crazy-Caterpillar-an-Arduino-Robot/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Make-a-Voice-Control-IR-Remote-Controller-by-Ardui/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/DIY-an-Automatic-Plant-Watering-Device/)|

| Alto-falante Wi-Fi | Faça você mesmo um carrinho de brinquedo |Ventilador USB controlado por temperatura|
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Temperature_controlled_fan.png)|
|[FAÇA AGORA MESMO!](https://www.instructables.com/id/DIY-a-Wi-Fi-Speaker/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Make-a-mini-toy-car-with-Arduino/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Temperature-controlled-USB-fan-MilCandy/)|

| DISTINTIVO DE SEGURANÇA do Pokemon Go |Enfeite de Argila com LED| Medidor de Qualidade de Vida |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/10.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/LED_Clay_Ornament.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/12.jpg)|
|[FAÇA AGORA MESMO!](https://www.instructables.com/id/5-Minutes-to-DIY-Your-Own-Pokemon-Go-SAFETY-BADGE/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/LED-Clay-Ornament/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Quality-of-Life-Meter-Mk2-Smarter-and-Connected/)|

| Termômetro Mínimo Grove|Sensor de Umidade Mais Humano| Caixa de Jogos de PI |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Grove_Minimal_Thermometer.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/More_Humane_Moisture_Sensor.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/15.jpg)|
|[FAÇA AGORA MESMO!](https://www.instructables.com/id/Grove-Minimal-Thermometer/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/More-Humane-Moisture-sensor/)|[FAÇA AGORA MESMO!](https://www.instructables.com/id/DIY-a-Raspberry-Game-2048/)|

## <span id="jump11"> Mais conhecimentos sobre o ecossistema Grove </span>

As informações a seguir são apresentadas pela Seeed Studio e podem estar desatualizadas. Agradecemos atualizações da comunidade para renovar o conteúdo aqui, se necessário!

Para mais informações sobre como contribuir, clique <strong><a href="/pt-br/Contributor"><span><font color={'8DC215'} size={"4"}>aqui!</font></span></a></strong>

### Interface dos módulos Grove

Você pode notar que os cabos Grove vêm em 4 cores diferentes.

- **Pino 1** - Amarelo (por exemplo, SCL nos conectores Grove I2C)
- **Pino 2** - Branco (por exemplo, SDA nos conectores Grove I2C)
- **Pino 3** - Vermelho - VCC em todos os conectores Grove
- **Pino 4** - Preto - GND em todos os conectores Grove

Existem principalmente 4 tipos de interface de módulos Grove.

#### Grove Digital

Um conector Grove Digital consiste nas quatro linhas padrão que entram no conector Grove. As duas linhas de sinal são genericamente chamadas de D0 e D1. A maioria dos módulos usa apenas D0, mas alguns (como o display Grove LED Bar) usam ambas. Frequentemente as unidades base terão o primeiro conector chamado D0 e o segundo chamado D1, e eles serão ligados como D0/D1 e depois D1/D2, etc.

Exemplos de módulos Grove Digitais são: **módulos de chave**, o **módulo de ventilador** e o **módulo de LED**. Na Figura 8, você pode ver como o conector Grove aparece no esquema para o módulo Grove LED. Eles podem variar de simples a muito complexos.

|pino|Função  | Observação   |
|--------|------|-----|
|pino1 | Dn   | Entrada/saída digital primária |
|pino2   | Dn+1 | Entrada/saída digital secundária|
|pino3   | VCC  | Alimentação para módulo Grove, 5V/3,3V|
|pino4 | GND  | Terra |

#### Grove Analógico

Um conector Grove Analógico consiste nas quatro linhas padrão que entram no conector Grove. As duas linhas de sinal são genericamente chamadas de A0 e A1. A maioria dos módulos usa apenas A0. Frequentemente as unidades base terão o primeiro conector chamado A0 e o segundo chamado A1, e eles serão ligados como A0/A1 e depois A1/A2, etc.

|pino|Função  | Observação   |
|--------|------|-----|
|pino1 | An | Entrada analógica primária |
|pino2   | An+1| Entrada analógica secundária|
|pino3   | VCC  | Alimentação para módulo Grove, 5V/3,3V|
|pino4 | GND  | Terra |

#### Grove UART

O módulo Grove UART é uma versão especializada de um módulo Grove Digital. Ele usa tanto o pino 1 quanto o pino 2 para entrada e transmissão serial. O conector Grove UART é rotulado do ponto de vista da unidade base. Em outras palavras, o pino 1 é a linha RX (que a unidade base usa para receber dados, então é uma entrada), enquanto o pino 2 é a linha TX (que a unidade base usa para transmitir dados para o módulo Grove).

|pino|Função  | Observação   |
|--------|------|-----|
|pino1 | RX | Recepção serial |
|pino2   | TX| Transmissão serial|
|pino3   | VCC  | Alimentação para módulo Grove, 5V/3,3V|
|pino4 | GND  | Terra |

#### Grove I2C

Leitores antigos deste blog sabem que nossos dispositivos favoritos são sensores I2C. Existem muitos tipos de sensores Grove I2C disponíveis. A maioria são dispositivos de 5V/3,3V, mas há alguns que são apenas 3,3V ou 5,0V. Você precisa verificar as especificações.

O conector Grove I2C tem o layout padrão. O pino 1 é o sinal SCL e o pino 2 é o sinal SDA. A alimentação e o terra são os mesmos que nos outros conectores. Esta é outra versão especial do conector digital Grove. Na verdade, frequentemente o barramento I2C em um controlador (como o ESP8266, Raspberry Pi e o Arduino) usa apenas pinos de E/S digitais para implementar o barramento I2C. Os pinos no Raspberry Pi e no Arduino são especiais, com suporte de hardware para o barramento I2C.

|pino|Função  | Observação   |
|--------|------|-----|
|pino1 | SCL | Clock I2C |
|pino2   | SDA| Dados I2C|
|pino3   | VCC  | Alimentação para módulo Grove, 5V/3,3V|
|pino4 | GND  | Terra |

### Tamanho do Grove

Existem 5 tamanhos de placas Grove disponíveis.

| 1X1 | 1X2 | 1X3 | 2X2 | 2X3 |
|---|-----|------|-----|----|
|20x20mm|20x40mm|20x60mm|40x40mm|40x60mm|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x1.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x3.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x3.jpg)|

Aqui estão as dimensões.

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

Para o desenho mecânico detalhado, consulte [Grove Mechnical Drawing](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip).

<!-- 
## Escolha seu Grove

Quer alguns módulos Grove para o seu projeto? Aqui estão algumas recomendações, para mais produtos consulte o [Bazaar](https://www.seeedstudio.com/) ou [Bazaar-Grove](https://www.seeedstudio.com/catalogsearch/result/?q=Grove).

### Grove básico de entrada e saída

| Grove - LED| Grove - Sensor de Ângulo Rotativo |Grove - Botão(P)|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Red_LED/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/101020017.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Button/image/Button_p_s.png)|
| [More Details](https://www.seeedstudio.com/Grove-Red-LED.html) | [More Details](https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html) | [More Details](https://www.seeedstudio.com/Grove-Button-P.html) |

| Grove - Micro Switch| Grove - Encoder | Grove - I2C Touch Sensor |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Switch-P/img/small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/basic_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-I2C_Touch_Sensor/img/45d_small.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-Micro-Switch.html) | [More Details](https://www.seeedstudio.com/Grove-Encoder-p-1352.html) | [More Details](https://www.seeedstudio.com/Grove-I2C-Touch-Sensor-p-840.html) |

### Grove para Display

| OLED Display 0.96" (SSD1315) | OLED Display 1.12" V2 | Triple Color E-Ink Display 2.13" |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-OLED-Display-0.96-SSD1315-/img/Grove-OLED-Displey-0.96-SSD1315-thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_OLED_1.12/images/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_2.13/img/thumbnail.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-OLED-Display-0-96-SSD1315-p-4294.html) | [More Details](https://www.seeedstudio.com/Grove-OLED-Display-1-12-V2.html) | [More Details](https://www.seeedstudio.com/Grove-Triple-Color-E-Ink-Display-2-13-p-2889.html) |

|Tripple Color E-Ink Diaplay 1.54"|0.54 Red Dual Alphanumeric Display|4 Digit Display|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_1.54/img/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-0.54-Red-Dual-Alphanumeric-Display/img/front-s.png)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-4-Digit_Display/img/Thumbnail.png)|
| [More Details](https://www.seeedstudio.com/Grove-LCD-RGB-Backlight-p-1643.html) | [More Details](https://www.seeedstudio.com/Grove-4-Digit-Display-p-1198.html) | [More Details](https://www.seeedstudio.com/Grove-LED-Bar-v2.0-p-2474.html) |

### Grove para detecção de movimento

|Acelerômetro analógico de eixo único| Acelerômetro digital(±400g) | Giroscópio digital de 3 eixos |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001/img/Grove---Single-Axis-Analog-Accelerometer-100g-ADXL1001-thumbnail.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_3.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001-p-4035.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer%28%C2%B1400g%29-p-1897.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Gyro-p-750.html)|

| Bússola digital de 3 eixos | Bússola digital de 3 eixos V2 | Acelerômetro analógico de 3 eixos |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_4.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-3-Axis_Digitial_Compass_v2.0/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_6.JPG)|
|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-p-759.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-V2.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Analog-Accelerometer-p-1086.html)|

| Acelerômetro Digital de 3 Eixos (±16g) | Acelerômetro e Bússola de 6 Eixos v2.0 | Acelerômetro e Giroscópio de 6 Eixos |
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_7.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_8.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_9.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer(%C2%B116g)-p-1156.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Compass-v2.0-p-2476.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Gyroscope-p-2606.html)|

### Grove para Comunicação

| Uart Wifi V2 | Kit de link RF simples de 433MHz | Leitor RFID de 125KHz |
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Grove-Uart_Wifi/img/V2/thumbnail.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_2.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_5.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/Grove-UART-WiFi-V2-ESP8285.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-433MHz-Simple-RF-link-kit-p-1062.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-125KHz-RFID-Reader-p-1008.html)|

|BLE|BLE (modelo duplo) |BLE Shield|
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_6.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Seeed_BLE_Shield/img/small.png)|
|[Mais detalhes](https://www.seeedstudio.com/Grove-BLE-p-1929.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-BLE-(dual-model)-p-2407.html)|[Mais detalhes](https://www.seeedstudio.com/Seeed-Blueseeed-Shield-HM11.html)|

|Antena NFC| Grove - NFC | Grove - NFC Tag |
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_8.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_9.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/NFC-Antenna-p-1805.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-NFC-p-1804.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-NFC-Tag-p-1866.html)|

### Grove para Ambiente

|Sensor de CO2, Temperatura e Umidade|Sensor de Gás Multicanal v2|Sensor de Temperatura, Umidade e Barômetro|
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Grove-CO2-Temperature-Humidity-Sensor-SCD30/img/thumbnial.png)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Grove-Multichannel_Gas_Sensor/img/Grove-Multichannel_Gas_Sensor_V2_101020820/IMG/V2.png)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/env_3.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/Grove-CO2-Temperature-Humidity-Sensor-SCD30-p-2911.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-Multichannel-Gas-Sensor-v2-p-4569.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)|

|Sensor de Força Redondo|Sensor de Qualidade do Ar v1.3| Sensor de Gás (O2) |
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Grove-Round_Force_Sensor_FSR402/img/thumbnail.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Grove_Air_Quality_Sensor_v1.3/img/Grove_Air_Quality_Sensor_small.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/env_6.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/Grove-Round-Force-Sensor-FSR402.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-Air-Quality-Sensor-v1-3-Arduino-Compatible.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-Gas-Sensor(O2)-p-1541.html)|

| Sensor de Poeira | Sensor de Umidade do Solo |Kit de Sensor de Pressão Integrado|
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/env_7.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/env_8.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP/img/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-thumbnail.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/Grove-Dust-Sensor-p-1050.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-Moisture-Sensor-p-955.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-p-4295.html)|

### Grove para Robô

| Driver de Motor Mini I2C | Driver de Motor I2C | Grove - Servo |
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_1.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_2.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_3.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/Grove%C2%A0-%C2%A0I2C%C2%A0Mini%C2%A0Motor%C2%A0Driver-p-2508.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-I2C-Motor-Driver-p-907.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-Servo-p-1241.html)|

|Localizador de Linha v1.1| Sensor Ultrassônico | Sensor de Proximidade Infravermelho de 80cm |
|--------------------------|---------------------------|-----------------------|
|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/Grove_Line_Finder/img/line_finder_s.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_5.jpg)|![insira a descrição da imagem aqui](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_6.jpg)|
|[Mais detalhes](https://www.seeedstudio.com/Grove-Line-Finder-v1-1.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-Ultrasonic-Ranger-p-960.html)|[Mais detalhes](https://www.seeedstudio.com/Grove-80cm-Infrared-Proximity-Sensor-p-788.html)| -->

## <span id="jump12"> Recursos para Grove </span>

【**ZIP**】[Desenho Mecânico do Grove](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip)

【**ZIP**】[Dimensões do Grove 20X20 DIP](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-Plug-vertical.zip)

【**ZIP**】[Dimensões do Grove 20X40 DIP](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-Plug-vertical.zip)

【**ZIP**】[Dimensões do Grove 20X20 SMD Vertical](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-SMD-vertical.zip)

【**ZIP**】[Dimensões do Grove 20X40 SMD Vertical](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-vertical.zip)

【**ZIP**】[Dimensões do Grove 20X20 SMD Horizontal](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove20x20-SMD-horizontal.zip)

【**ZIP**】[Dimensões do Grove 20X40 SMD Horizontal](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-horizontal.zip)

## <span id="jump13"> Suporte Técnico & Discussão de Produto </span>

Obrigado por escolher nossos produtos! Estamos aqui para fornecer diferentes tipos de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
