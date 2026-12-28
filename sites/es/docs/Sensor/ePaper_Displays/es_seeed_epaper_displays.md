---
description: Una descripción completa de la gama de pantallas ePaper de Seeed Studio, desde los terminales integrados reTerminal E Serie hasta las placas controladoras, los kits de bricolaje y los frameworks de aplicaciones que los hacen funcionar.
title: Pantallas ePaper de Seeed
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png
slug: /seeed_epaper_displays
sidebar_position: 1
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-04-28'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/es/seeed_epaper_displays/
---

# Pantallas ePaper de Seeed — Descripción de la gama de productos

## Introducción

ePaper (papel electrónico) solo consume energía cuando cambia su contenido, lo que lo convierte en la tecnología de visualización ideal para **paneles informativos siempre encendidos**: señalización digital, paneles de control para hogares inteligentes, etiquetas electrónicas de estantería, paneles para salas de reuniones, marcos de fotos y mucho más.

Seeed Studio ofrece una gama integral de productos ePaper organizada en tres líneas:

1. **reTerminal E Serie** — terminales ePaper totalmente integrados y listos para usar (solo hay que encenderlos).
2. **Placas controladoras / de expansión** — combina un MCU con pantallas ePaper universales o de gran formato para crear tu propio producto.
3. **Kits de bricolaje y paneles sin carcasa** — diseñados para la comunidad de creadores y optimizados para plataformas específicas como TRMNL o XIAO.

Las tres líneas comparten el **mismo ecosistema de software**: SenseCraft Seeedash (sin código), Home Assistant / ESPHome, TRMNL, Arduino / ESP-IDF / PlatformIO, Zephyr, además de herramientas visuales de interfaz como SquareLine Vision, EEZ Studio y Lopaka. Elige una familia de hardware y el resto de la cadena de herramientas seguirá siendo el mismo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

## Elige según el formato

Si no sabes por dónde empezar, utiliza esta matriz de decisión:

<div class="table-center">
  <table align="center">
    <tr>
      <th>Quiero…</th>
      <th>Línea de productos recomendada</th>
      <th>Por qué</th>
    </tr>
    <tr>
      <td>Encender un panel de control ePaper listo para usar, sin soldaduras ni cableado adicional</td>
      <td><a href="https://wiki.seeedstudio.com/es/reterminal_e10xx_main_page" target="_blank" rel="noopener noreferrer"><strong>reTerminal E Serie →</strong></a></td>
      <td>Batería, carcasa, sensor de temperatura y humedad, zumbador, botones y Wi-Fi integrados. Se suministra con el firmware SenseCraft Seeedash.</td>
    </tr>
    <tr>
      <td>Combinar una pantalla ePaper existente (de 24 pines, 50 pines, 13,3", 10,3", etc.) con un MCU y una batería</td>
      <td><a href="https://wiki.seeedstudio.com/es/xiao_epaper_display_board_overview" target="_blank" rel="noopener noreferrer"><strong>Serie de placas controladoras / de expansión →</strong></a></td>
      <td>Las placas controladoras (EE0x para ESP32-S3, EN0x para nRF52840) incluyen un conector JST para batería, un circuito integrado de carga, un botón de reinicio y botones de usuario.</td>
    </tr>
    <tr>
      <td>Crear un panel de control compatible con TRMNL con un kit de bricolaje fácil de usar para creadores</td>
      <td><a href="https://wiki.seeedstudio.com/es/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer"><strong>Kit de bricolaje TRMNL de 7,5" (OG) →</strong></a></td>
      <td>Preconfigurado para la plataforma TRMNL; también es compatible con ESPHome y Arduino.</td>
    </tr>
    <tr>
      <td>Conectar un panel ePaper de 7,5" directamente a un módulo Seeed Studio XIAO</td>
      <td><a href="https://wiki.seeedstudio.com/es/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer"><strong>Panel ePaper XIAO de 7,5" →</strong></a></td>
      <td>Panel sin carcasa y placa adaptadora compatible con cualquier placa XIAO; ocupa un espacio mínimo.</td>
    </tr>
  </table>
</div>

## reTerminal E Serie — Terminales ePaper integrados

Cuatro terminales basados en ESP32-S3 que comparten la misma familia de carcasas, pila de software y diseño de batería. Se diferencian en el tamaño de pantalla, el color o monocromo, la función táctil y la duración de la batería.

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
      <th>reTerminal E1003</th>
      <th>reTerminal E1004</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/24.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/25.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/2-reTerminal-E1003-Epaper-Display.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/2-reterminal-e1004-epaper-display.jpg" style={{width:240, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center"><strong>7,5" monocromo</strong><br/>Escala de grises de 4 niveles<br/>Batería de ~3 meses</td>
      <td align="center"><strong>7,3" a todo color</strong><br/>E Ink Spectra 6<br/>Batería de ~3 meses</td>
      <td align="center"><strong>10,3" monocromo</strong><br/>Escala de grises de 16 niveles + función táctil<br/>Batería de ~6 meses</td>
      <td align="center"><strong>13,3" a todo color</strong><br/>E Ink Spectra 6<br/>Batería de ~6 meses</td>
    </tr>
    <tr>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/getting_started_with_reterminal_e1001" target="_blank" rel="noopener noreferrer"><strong>Wiki de E1001 →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/getting_started_with_reterminal_e1002" target="_blank" rel="noopener noreferrer"><strong>Wiki de E1002 →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/getting_started_with_reterminal_e1003" target="_blank" rel="noopener noreferrer"><strong>Wiki de E1003 →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/getting_started_with_reterminal_e1004" target="_blank" rel="noopener noreferrer"><strong>Wiki de E1004 →</strong></a></td>
    </tr>
  </table>
</div>

:::tip
Para consultar una comparación de especificaciones (resolución, tiempo de actualización, compatibilidad con actualización parcial, certificaciones, precio de venta recomendado, etc.) y una matriz detallada de compatibilidad de software, visita la página dedicada **[Descripción general de reTerminal E Serie](https://wiki.seeedstudio.com/es/reterminal_e10xx_main_page)**.
:::

## Serie de placas controladoras / de expansión — Usa tu propia pantalla

Si ya tienes un panel ePaper de 24 pines, 50 pines, 10,3" o 13,3", o quieres adquirirlo por separado, la familia de placas controladoras proporciona la electrónica de soporte: gestión de batería, botones, circuito integrado de carga y MCU.

### Placas controladoras ESP32-S3 (Wi-Fi / BLE, SenseCraft Seeedash)

<div class="table-center">
  <table align="center">
    <tr>
      <th>Placa</th>
      <th>Pantallas compatibles</th>
      <th>Características destacadas</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EE02</strong></td>
      <td align="center">Spectra 6 de 13,3"</td>
      <td>Controlador dedicado para pantallas a color de gran formato; Wi-Fi + BLE; ideal para señalización digital.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/getting_started_with_ee02" target="_blank" rel="noopener noreferrer">EE02 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE03</strong></td>
      <td align="center">Monocromo de 10,3" (actualización de alta velocidad)</td>
      <td>Control de temporización T-CON integrado; SHT40 incorporado para compensación de forma de onda; XIAO ESP32-S3 Plus.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/getting_started_with_ee03" target="_blank" rel="noopener noreferrer">EE03 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE04</strong></td>
      <td align="center">Universal de 24 pines / 50 pines</td>
      <td>Distribución de pines seleccionable mediante puentes; funciona con la mayoría de las pantallas ePaper pequeñas disponibles en el mercado.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/epaper_ee04" target="_blank" rel="noopener noreferrer">EE04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE05</strong></td>
      <td align="center">Universal de 24 pines (más reciente)</td>
      <td>Diseño actualizado de EE04; misma base XIAO ESP32-S3, compatible con el firmware más reciente.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/epaper_ee05" target="_blank" rel="noopener noreferrer">EE05 →</a></td>
    </tr>
  </table>
</div>

### Placas controladoras nRF52840 (BLE / NFC, consumo ultrabajo)

<div class="table-center">
  <table align="center">
    <tr>
      <th>Placa</th>
      <th>Pantallas compatibles</th>
      <th>Características destacadas</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EN04</strong></td>
      <td align="center">Universal de 24 pines / 50 pines</td>
      <td>Bluetooth LE + NFC; XIAO nRF52840 Plus; ideal para etiquetas electrónicas de estantería y etiquetas sin conexión.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/epaper_EN04" target="_blank" rel="noopener noreferrer">EN04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EN05</strong></td>
      <td align="center">Universal de 24 pines (más reciente)</td>
      <td>Diseño actualizado de EN04; misma base nRF52840 compatible con el firmware más reciente.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/epaper_en05" target="_blank" rel="noopener noreferrer">EN05 →</a></td>
    </tr>
  </table>
</div>

### Placas diseñadas para módulos XIAO

<div class="table-center">
  <table align="center">
    <tr>
      <th>Placa</th>
      <th>Descripción</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>Placa de expansión eInk XIAO v2</strong></td>
      <td>Placa de expansión lista para usar con cualquier módulo XIAO; compatible con pantallas ePaper pequeñas populares.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/xiao_eink_expansion_board_v2" target="_blank" rel="noopener noreferrer">v2 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>Placa adaptadora ePaper XIAO</strong></td>
      <td>La placa adaptadora original para XIAO + ePaper; bien documentada y compatible con OpenEpaperLink (OEPL).</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/XIAO-eInk-Expansion-Board" target="_blank" rel="noopener noreferrer">Placa adaptadora →</a></td>
    </tr>
  </table>
</div>

:::tip
También está disponible una **[descripción general de las placas controladoras ePaper](https://wiki.seeedstudio.com/es/xiao_epaper_display_board_overview)**, con listas comparativas de las características de cada placa.
:::

## Kits de bricolaje y paneles sin carcasa

Para los creadores que prefieren montarlo todo por sí mismos, hay tres opciones flexibles:

<div class="table-center">
  <table align="center">
    <tr>
      <th>Producto</th>
      <th>Contenido de la caja / descripción</th>
      <th>Ideal para</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td><strong>Kit DIY TRMNL 7.5" (OG)</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/head.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>Pantalla ePaper monocromática de 7.5" + placa controladora ESP32 + soporte acrílico. Preconfigurado para la plataforma en la nube TRMNL; también ejecuta ESPHome y Arduino.</td>
      <td>La forma más rápida de crear un panel de estilo TRMNL con el menor coste de materiales.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer">Kit TRMNL →</a></td>
    </tr>
    <tr>
      <td><strong>Kit DIY ePaper a color de alta resolución de 7.09"</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>Pantalla ePaper Spectra™ 6 de seis colores de 7.09" (1200×1600 a 282 PPI) + placa de pantalla ePaper XIAO EE02 (ESP32-S3). Premontado con carcasa, batería de 3000 mAh y antena; se entrega con el firmware SenseCraft Seeedash preinstalado.</td>
      <td>Paneles y marcos de fotos a color de alta resolución, listos para usar sin programar.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit" target="_blank" rel="noopener noreferrer">Kit de 7.09" →</a></td>
    </tr>
    <tr>
      <td><strong>Panel ePaper XIAO de 7.5"</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/100.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>Panel ePaper de 7.5" sin carcasa, con un conector FPC que se acopla directamente a la huella de un módulo XIAO.</td>
      <td>Proyectos compactos y económicos en los que ya tienes un XIAO y quieres añadir una pantalla.</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/es/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer">Panel XIAO →</a></td>
    </tr>
  </table>
</div>

## El ecosistema de software de un vistazo

Todos los productos ePaper de Seeed convergen en el mismo ecosistema de software. Elige el flujo de trabajo que se adapte a tu nivel de experiencia; puedes combinarlos:

<div class="table-center">
  <table align="center">
    <tr>
      <th>Herramienta / Plataforma</th>
      <th>Tipo</th>
      <th>Qué hace</th>
      <th>Compatible con</th>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/sensecraft_hmi_overview" target="_blank" rel="noopener noreferrer"><strong>SenseCraft Seeedash</strong></a></td>
      <td align="center">Sin código (nube)</td>
      <td>Generador de IA, galería, lienzo, RSS / contenido web, despliegue OTA. El firmware predeterminado de reTerminal E Serie.</td>
      <td>reTerminal E1001 / E1002 / E1003 / E1004 · EE02 · EE03 · EE04 · EE05</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/epaper_work_with_esphome" target="_blank" rel="noopener noreferrer"><strong>ESPHome / Home Assistant</strong></a></td>
      <td align="center">Basado en YAML</td>
      <td>Integración nativa con Home Assistant; crea paneles de forma declarativa en YAML.</td>
      <td>reTerminal E1001 / E1002 / E1004 · EE04 · Kit DIY TRMNL · Panel XIAO de 7.5"</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/reterminal_e10xx_trmnl" target="_blank" rel="noopener noreferrer"><strong>TRMNL</strong></a></td>
      <td align="center">Panel en la nube</td>
      <td>Paneles basados en complementos (calendario, noticias, tiempo, finanzas, datos personalizados).</td>
      <td>reTerminal E1001 · E1002 (modo monocromático) · Kit DIY TRMNL de 7.5" · Panel XIAO de 7.5"</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/reterminal_e10xx_with_arduino" target="_blank" rel="noopener noreferrer"><strong>Arduino / PlatformIO / ESP-IDF</strong></a></td>
      <td align="center">Código (C/C++)</td>
      <td>Control programático completo: GPIO, sensores, red, renderizado personalizado.</td>
      <td>Todos los productos ESP32-S3 (E1001–E1004, EE02–EE05, kit TRMNL, panel XIAO)</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/epaper_work_with_zephyr" target="_blank" rel="noopener noreferrer"><strong>Zephyr RTOS</strong></a></td>
      <td align="center">RTOS</td>
      <td>Flujo de trabajo con placas en Zephyr oficial, con west, árbol de dispositivos, servicios del núcleo, controladores, flasheo y depuración.</td>
      <td>reTerminal E1001 / E1002 / E1003</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/reterminal_e10xx_with_squareline_vision" target="_blank" rel="noopener noreferrer"><strong>SquareLine Vision</strong></a></td>
      <td align="center">Diseño visual de interfaces</td>
      <td>Crea interfaces LVGL arrastrando y soltando en el navegador y exporta código listo para compilar.</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/reterminal_e10xx_with_eezstudio" target="_blank" rel="noopener noreferrer"><strong>EEZ Studio</strong></a></td>
      <td align="center">Diseño visual de interfaces</td>
      <td>Diseña pantallas HMI visualmente y despliégalas mediante Arduino IDE.</td>
      <td>reTerminal E1001 / E1002 · EE04</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/reterminal_e10xx_with_lopaka" target="_blank" rel="noopener noreferrer"><strong>Lopaka</strong></a></td>
      <td align="center">Diseño visual de interfaces</td>
      <td>Herramienta de dibujo web que exporta código para diseños ePaper monocromáticos y a color.</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/es/EN04_opendisplay" target="_blank" rel="noopener noreferrer"><strong>OpenEPaperLink / OpenDisplay</strong></a></td>
      <td align="center">Firmware de código abierto (BLE)</td>
      <td>Firmware ePaper de código abierto basado en BLE. OpenDisplay es compatible con EN04 desde el primer momento; OEPL Config Builder está orientado a la opción DIY con la placa de expansión + XIAO nRF52840.</td>
      <td>EN04 · Placa de expansión ePaper XIAO</td>
    </tr>
  </table>
</div>

## Índice de tutoriales de aplicaciones

Cada tutorial a continuación explica una plataforma de principio a fin:

### Entornos para hogares inteligentes y paneles

- [Trabajar con ESPHome](https://wiki.seeedstudio.com/es/epaper_work_with_esphome) — referencia principal: métodos de flasheo, estructura YAML genérica e integración con Home Assistant. cookbooks por producto: [reTerminal E (básico)](https://wiki.seeedstudio.com/es/reterminal_e10xx_with_esphome), [reTerminal E (avanzado)](https://wiki.seeedstudio.com/es/reterminal_e10xx_with_esphome_advanced), [EE04](https://wiki.seeedstudio.com/es/EE04_with_esphome_advanced), [Panel XIAO de 7.5"](https://wiki.seeedstudio.com/es/xiao_075inch_epaper_panel_esphome), [Kit DIY TRMNL](https://wiki.seeedstudio.com/es/ogdiy_kit_works_with_esphome).
- [Trabajar con TRMNL](https://wiki.seeedstudio.com/es/reterminal_e10xx_trmnl) — despliega paneles E-Ink mediante la plataforma en la nube TRMNL. Un solo artículo cubre ahora reTerminal E1001/E1002, el kit DIY TRMNL y el panel ePaper XIAO de 7.5": elige tu hardware en las pestañas.

### Herramientas sin código / de diseño visual de interfaces

- [Trabajar con SenseCraft Seeedash](https://wiki.seeedstudio.com/es/EE04_with_hmi) — plataforma de interfaces visuales sin código de Seeed; cubre reTerminal E Serie y las placas controladoras EE0x.
- [Trabajar con SquareLine Vision](https://wiki.seeedstudio.com/es/reterminal_e10xx_with_squareline_vision)
- [Trabajar con EEZ Studio](https://wiki.seeedstudio.com/es/reterminal_e10xx_with_eezstudio) — flujo de trabajo LVGL combinado para reTerminal E Serie + EE04.
- [Trabajar con Lopaka](https://wiki.seeedstudio.com/es/reterminal_e10xx_with_lopaka)

### Desarrollo basado en código

- [Trabajar con Arduino](https://wiki.seeedstudio.com/es/epaper_work_with_arduino) — referencia principal: configuración del IDE, biblioteca `Seeed_GFX` y generación de `driver.h`. cookbooks por producto: reTerminal E Serie — [Pantalla ePaper](https://wiki.seeedstudio.com/es/reterminal_e10xx_with_arduino) y [Periféricos integrados](https://wiki.seeedstudio.com/es/reterminal_e10xx_with_arduino_peripherals), [Kit DIY TRMNL](https://wiki.seeedstudio.com/es/ogdiy_kit_works_with_arduino), [Panel XIAO de 7.5"](https://wiki.seeedstudio.com/es/xiao_075inch_epaper_panel_arduino).
- [Trabajar con PlatformIO](https://wiki.seeedstudio.com/es/epaper_work_with_platformio) — referencia principal: configuración de VS Code, configuración de `platformio.ini`, configuración de `Seeed_GFX` y selección del entorno PlatformIO para cada producto. cookbook por producto: [EE04 / EE0x PlatformIO](https://wiki.seeedstudio.com/es/ee04_with_platformio).
- [Trabajar con Zephyr](https://wiki.seeedstudio.com/es/epaper_work_with_zephyr) — página de entrada para la compatibilidad de Zephyr RTOS con reTerminal E1001, E1002 y E1003, con enlaces a la documentación oficial de las placas Zephyr y sus destinos de compilación.

### ESL / OEPL de código abierto

- [Trabajar con OpenEPaperLink / OpenDisplay](https://wiki.seeedstudio.com/es/EN04_opendisplay) — un solo artículo cubre el kit BLE EN04 y la opción DIY con la placa de expansión ePaper + XIAO nRF52840.

## Recursos

- [Documentación de SenseCraft Seeedash](https://wiki.seeedstudio.com/es/sensecraft_hmi_overview/)
- [Hoja de datos de ESP32-S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [Descripción general de XIAO Serie](https://wiki.seeedstudio.com/es/xiao_topic_page/)
- [Categoría ePaper de la tienda Seeed Studio](https://www.seeedstudio.com/catalogsearch/result/?q=epaper)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
