---
description: Esta guía explica cómo instalar Reticulous para conectarse a la red de malla Reticulum mediante el Seeed Studio L2 Pro.
title: Primeros pasos con Reticulous
keywords:
  - reticulum
  - L2 Pro
  - reticulous
  - red de malla
  - pila de red
  - malla LoRa
  - independiente del transporte
image: https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png
slug: /reticulum_l2_pro_reticulous
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/27/2026
  author: Michelle Huang
createdAt: '2026-11-27'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/es/reticulum_l2_pro_reticulous/
---

# Reticulum en el L2 Pro con Reticulous

## ¿Qué es Reticulum?

[Reticulum](https://reticulum.network/) es una _pila de red_ de malla independiente del transporte: con Reticulum, los nodos se interconectan mediante LoRa, wifi, Bluetooth BLE o cualquier otro tipo de radio disponible (FM, AM, UHF, etc.).

El L2 Pro y un portátil que ejecuta Reticulum pueden enviarse mensajes directamente. Cada dispositivo es un nodo de Reticulum. Un nodo de transporte es opcional. Se trata de un nodo de Reticulum que también reenvía el tráfico de otros.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png" alt="An L2 Pro and a laptop communicate directly. An optional transport node forwards traffic to another Reticulum node." style={{width:900, height:'auto'}}/>
</div>

Reticulum también se diferencia de los intentos anteriores de crear redes de malla basadas únicamente en LoRa, ya que es una _pila de red_ completa, no solo un protocolo de mensajería. Se pueden crear y utilizar protocolos y aplicaciones sin límites _sobre_ Reticulum. Reticulum es realmente una nueva [filosofía](https://reticulum.network/manual/zen.html) para las redes de malla y las comunicaciones, para las redes _posteriores a Internet_.

Reticulum Network Stack (RNS) ofrece un inmenso conjunto de posibilidades que apenas comienza a explorarse. Su [documentación](https://reticulum.network/manual/index.html) es extensa y constituye el punto de partida para quienes deseen comprenderlo en profundidad y desarrollar soluciones sobre él. 

Cualquier persona que desee explorar Reticulum puede hacerlo con cualquier ordenador y sistema operativo. Un buen comienzo es utilizar un gestor de paquetes (apt, pip, pipx) para instalar fácilmente el paquete base _reticulum_ y su aplicación complementaria de terminal _nomadnet_ o el programa gráfico _sideband_. Algunas personas pueden preferir formas más modernas e integradas de conectarse a Reticulum, como [ratspeak](https://ratspeak.org/) o [meshchatX](https://meshchatx.com/). Existen muchas aplicaciones de este tipo que permiten conectar teléfonos y ordenadores a la red Reticulum, por ejemplo, mediante wifi local o Internet.

## Reticulous.

Una forma sencilla e integrada de conectarse a Reticulum que requiere pocos o ningún conocimiento técnico previo es [Reticulous](https://reticulous.net/).

Reticulous es un conjunto de herramientas totalmente integrado para la serie de microcontroladores ESP32, que ejecuta una pila completa de Reticulum, un sistema operativo gráfico (incluida una interfaz web) y numerosas aplicaciones fáciles de usar para enviar mensajes, navegar por páginas de nomadnet, realizar llamadas de voz, participar en conferencias de voz y mucho más, mediante LoRa, Bluetooth y wifi.

Reticulous está desarrollado principalmente por Rop Gonggrijp, un pionero neerlandés de Internet. Se ha diseñado cuidadosamente y programado exclusivamente mediante el uso de LLM.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/1_reticulous-website.png" style={{width:900, height:'auto'}}/>
</div>

### Instalación de Reticulous en el L2 Pro


1. Utiliza un navegador compatible con _WebSerial_, como uno basado en Chrome o una versión de Firefox posterior a la v.151. Las versiones anteriores de Firefox requieren el [complemento WebSerial](https://addons.mozilla.org/en-US/firefox/addon/webserial-for-firefox/).

2. Accede con tu navegador al [sitio web de Reticulous](https://reticulous.net), haz clic en _"flashing"_ y en el enlace [open flashmon](https://reticulous.net/flashmon/), o accede directamente a [flashmon](https://reticulous.net/flashmon/), la aplicación de flasheo de Reticulous.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_reticulous-flashing.png" style={{width:600, height:'auto'}}/>
</div>

En Flashmon, abre _"Settings"_ (el icono de engranaje) y establece _"Build"_ en _"dev"_. Es posible que todavía no haya una compilación estable disponible para el L2 Pro.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/flashmon-settings-dev.png" alt="Flashmon Settings with Build set to dev" style={{width:300, height:'auto'}}/>
</div>

Utiliza siempre la compilación _dev_ más reciente de Reticulous. Es compatible con Reticulum 1.6.2, que introdujo cambios incompatibles. Es posible que las compilaciones anteriores de Reticulous no puedan conectarse temporalmente al resto de la red Reticulum.

3. Asegúrate de que tu dispositivo esté conectado mediante USB. Es posible que debas autorizar al navegador para _acceder al puerto serie_ de distintas maneras, según el navegador y tu sistema operativo. 

Si utilizas un sistema operativo basado en Linux, debes añadir tu usuario al grupo _dialout_ mediante el comando:

```
sudo adduser [name-of-your-user] dialout
``` 

CONSEJO: Si el flasheo falla, comprueba que el L2 Pro esté en modo DFU (la pantalla debe estar negra) y prueba con Firefox para comparar. Flasheamos correctamente el L2 Pro con Edge después de cambiar a un ordenador con una compatibilidad más completa con controladores de puerto serie.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_L2-usb-connect.jpg" style={{width:600, height:'auto'}}/>
</div>

4. El dispositivo debe ponerse en modo DFU para poder flashearlo. Pulsa el botón de _usuario_ ("U/B"), situado en el centro del lateral derecho del dispositivo, y mantenlo pulsado mientras enciendes el dispositivo o mientras pulsas el botón de _reinicio_ si ya estaba encendido. La pantalla estará negra y el dispositivo estará en modo DFU, listo para el flasheo.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/3_reticulous-flashing-detecting.png" style={{width:600, height:'auto'}}/>
</div>

5. Reticulous Flashmon debería detectar el modelo correcto del dispositivo y mostrar un cuadro de diálogo. Pulsa _"Flash Reticulous to seeed-l2pro"_.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/4_reticulous-flashing-in-progress.png" style={{width:600, height:'auto'}}/>
</div>

6. Espera a que termine el flasheo y el dispositivo se reiniciará.


### Configuración de Reticulous

Una vez completado el flasheo, hay varias formas de configurar Reticulous:

#### Mediante la aplicación de configuración inicial en pantalla

La pantalla del dispositivo te invitará a configurar parámetros básicos: conectarte a una red wifi, elegir una contraseña maestra para el dispositivo e introducir algunos parámetros de LoRa.

#### Mediante la interfaz web

Una función útil de Reticulous es su interfaz web. Desde un navegador web se pueden controlar todas las funciones de Reticulous con mayor facilidad y más espacio que en la propia pantalla del dispositivo. También se puede utilizar de forma remota (en el caso de dispositivos integrados como un Xiao dentro de una carcasa en una azotea o un balcón) y con dispositivos (como un Xiao) que ni siquiera tienen pantalla o interfaz.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-webui-LXMF.png" style={{width:900, height:'auto'}}/>
</div>

Durante los primeros 10 minutos después del arranque, Reticulous creará una red wifi cuyo nombre comienza por _"reticulous"_. Conéctate a ella y abre https://reticulous.local en tu navegador web (puede aparecer una advertencia sobre el certificado; es normal, conéctate de todos modos).

Aquí se te presentarán las mismas opciones de configuración inicial que en el propio dispositivo: contraseña maestra, configuración wifi, parámetros de LoRa, etc. 


#### Interfaces

Una noción clave en Reticulum es la de las _interfaces_. Como Reticulum es independiente del transporte, puede conectarse por cualquier medio disponible. Cada _interfaz_ es un medio de conexión. Debe configurarse correctamente y, después, Reticulum enrutará la información sin interrupciones a través de todas las interfaces, según la ubicación del destino. Cuando una interfaz deja de funcionar, el tráfico continúa a través de las interfaces restantes.

Las interfaces se pueden configurar en el menú "settings" / "reticulum mesh" / "interfaces" y pueden ser de muchos tipos diferentes:

- _TCP_: un tipo de interfaz que se conecta a Reticulum a través de Internet. Es un buen punto de partida si deseas conectarte a una parte más amplia de la red Reticulum. Encuentra direcciones para usar como interfaces TCP en el [directorio de RNS recipes](https://directory.rns.recipes/)

- _auto_: la interfaz "auto" utiliza la conectividad disponible (wifi, Bluetooth BLE) para conectarse automáticamente a otros dispositivos dentro del alcance que tengan una interfaz "auto" conectada. Es la forma más sencilla de conectar dos dispositivos en una red local.

- _LoRa_: configurar parámetros compartidos para LoRa, como una frecuencia base, un ancho de banda y un factor de dispersión (SF), permite que varios dispositivos se conecten entre sí a largas distancias. Estos parámetros deben acordarse localmente, en función de la normativa local, la ocupación de frecuencias y tus necesidades específicas.

- _Bluetooth_: si está activado, el dispositivo puede conectarse a otros dispositivos con interfaces Bluetooth activadas. Es bastante limitado en comparación con wifi o LoRa, pero puede ser útil en algunos casos (los dispositivos basados en nRF52 no tienen conexión Bluetooth, por ejemplo...).

- _rnode_: un tipo especial de interfaz que conecta un dispositivo compatible con LoRa a otro que NO es compatible con LoRa, para proporcionarle esa capacidad (de algún modo, como un "módem LoRa"). Reticulous permite esta función, por lo que tu dispositivo L2 Pro puede utilizarse para proporcionar una interfaz _rnode_ a un portátil o un teléfono, permitiéndole conectarse a Reticulum mediante LoRa, a través de un cable USB o una conexión Bluetooth. Puedes proporcionar conectividad a un dispositivo (portátil o teléfono) mediante una interfaz rnode y, al mismo tiempo, utilizar todas las demás funciones de Reticulous. 


### Uso de Reticulous

#### Mediante la interfaz web

Una vez configurada tu red wifi, puedes volver a la pantalla de configuración wifi (accediendo al menú _"settings"_ y después al submenú _"wifi"_) para comprobar la dirección IP del L2 Pro e introducirla en el navegador web de un ordenador conectado a la misma red para acceder a la interfaz web.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-wifi-settings.png" style={{width:300, height:'auto'}}/>
</div>

Después de introducir tu _contraseña maestra_, puedes acceder a todas las funciones de Reticulous en tu navegador, en un entorno de ventanas.

#### En el dispositivo mediante la pantalla táctil

Reticulous presenta una interfaz similar a la de un teléfono, con varias aplicaciones dedicadas a utilizar diferentes protocolos a través de la red Reticulum. Pulsa cada aplicación para usarla y utiliza el botón _user_ (en el centro del lado derecho del dispositivo) para volver al _cajón de aplicaciones_ en cualquier momento. Estos son algunos ejemplos de aplicaciones:


<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-main-menu.png" style={{width:300, height:'auto'}}/>
</div>


##### LXMF

LXMF (formato de mensajes extensible y ligero) es el protocolo utilizado para enviar mensajes cifrados a través de Reticulum. Introduce la dirección LXMF de alguien, o espera a que su destino se anuncie y aparezca en la sección _"on the mesh"_ de la aplicación LXMF, ¡y empieza a chatear!

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-LXMF.png" style={{width:300, height:'auto'}}/>
</div>


##### Nomadnet

Algunos nodos de Reticulum son nodos Nomadnet, que ofrecen páginas de texto muy sencillas mediante el lenguaje de marcado _Micron_. Utiliza la aplicación Nomadnet para introducir manualmente el _destino_ de una de esas páginas (por ejemplo, la página Aleph Rngit es donde su autor, Mark Qvist, distribuye el código fuente principal de Reticulum, en el siguiente destino: "a8d24177d946de4f1f0a0fe1af9a1338"), o espera a que algunos destinos aparezcan como _anuncios_ en la sección _on the mesh_ de la aplicación Nomadnet.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/6_reticulous-webui-Nomadnet.png" alt="Nomad Browser displaying a chat room in the Reticulous web UI" style={{width:900, height:'auto'}} />
</div>

##### RRC

RRC es Reticulum Relay Chat, un protocolo similar al antiguo protocolo IRC utilizado en Internet, que permite mantener conversaciones grupales en salas. 

Añade el destino de un _concentrador_ conocido (por ejemplo, el destino del popular concentrador _rnscommunity_ es "28c7c1a68c735693aa8e6b8193ed44b2"), o espera a que aparezca uno anunciado en la sección _on the mesh_ de la aplicación; después, conéctate a él y selecciona una sala a la que unirte o crea la tuya propia.


##### ¡El cielo es el límite!

Explora muchas otras aplicaciones del conjunto Reticulous, descubre más sobre Reticulum y sus infinitas posibilidades, únete a una comunidad de miles de usuarios, organiza encuentros públicos locales con tus amigos y sé testigo del nacimiento de la red posterior a Internet. Quizá quieras desarrollar tus propios protocolos y aplicaciones para Reticulum... pero eso queda fuera del alcance de este tutorial.


### Conectarse a otros dispositivos

Para conectarte localmente a otros dispositivos o crear una red de malla (esté conectada o no al resto de la red Reticulum), debes asegurarte de lo siguiente:

1. El software original de Reticulum es tan minimalista y eficiente que puede ejecutarse en cualquier ordenador de menos de 20 años. Utiliza cualquier portátil antiguo, una Raspberry Pi antigua o cualquier otro ordenador de placa única como nodo. Cualquier teléfono también sirve. Cualquier otro dispositivo basado en un microcontrolador, como otro L2 Pro o un Xiao, también sería un nodo Reticulum perfecto...

2. Instala Reticulum en el otro dispositivo (o Reticulous si es un dispositivo basado en ESP32);

3. Intenta conectar los dos dispositivos localmente antes de unirte a la red Reticulum más amplia. Activa la interfaz _"auto"_ en ambos dispositivos con wifi o Bluetooth activado, o utiliza los mismos parámetros LoRa en ambos. También puedes conectar los dispositivos a través de redes wifi interconectadas o utilizar una interfaz TCP en cada dispositivo para conectarlos a Internet.

4. Espera hasta que ambos dispositivos hayan _anunciado_ su _destino_ entre sí y, en la aplicación LXMF de uno de ellos, pulsa el destino del otro dispositivo cuando aparezca en la lista "on the mesh" para iniciar una conversación;

CONSEJO: La pila de red Reticulum basa su enrutamiento en los _anuncios_ que hacen los nodos de su _destino_ y en las _solicitudes de ruta_ que un nodo envía a sus vecinos para intentar encontrar una _ruta_ hacia un destino específico. Para conectarte a otro dispositivo que ejecute Reticulum, asegúrate de que ambos dispositivos hayan _anunciado_ su destino a sus vecinos. Normalmente, esto se hace automáticamente cuando se inicia Reticulous y, después, cada 30 minutos.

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