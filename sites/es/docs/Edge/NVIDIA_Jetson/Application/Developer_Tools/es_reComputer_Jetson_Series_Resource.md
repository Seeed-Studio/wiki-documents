---
description: Los módulos y kits de desarrollo NVIDIA Jetson comparten una misma pila de software, con el SDK de JetPack, las bibliotecas CUDA-X y los controladores de Jetson Linux para el desarrollo de IA en el borde.
title: Recurso Jetson
keywords:
  - Edge
  - reComputer Application
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /reComputer_Jetson_Series_Resource
last_update:
  date: 01/04/2023
  author: w0x7ce
no_comments: false
createdAt: '2025-09-03'
updatedAt: '2025-09-03'
url: https://wiki.seeedstudio.com/es/reComputer_Jetson_Series_Resource/
---

# Recurso Jetson

## [Software Jetson](https://developer.nvidia.com/embedded/develop/software)

Todos los módulos NVIDIA® Jetson™ y kits de desarrollo están soportados por la misma pila de software, permitiéndote desarrollar una vez e implementar en cualquier lugar. El Software Jetson está diseñado para proporcionar aceleración de extremo a extremo para aplicaciones de IA y acelerar tu tiempo de comercialización. Llevamos las mismas tecnologías poderosas de NVIDIA que impulsan las implementaciones de centros de datos y la nube al borde.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputerzhongwen/rewendang.png" alt="pir" width={800} height="auto" /></p>

### [SDK NVIDIA JetPack](https://developer.nvidia.com/embedded/jetpack)

La pila de software Jetson comienza con el SDK NVIDIA JetPack™, que proporciona un entorno de desarrollo completo incluyendo bibliotecas de aceleración CUDA-X y otras tecnologías NVIDIA para impulsar tu desarrollo. JetPack incluye el paquete de controladores Jetson Linux, que proporciona el kernel de Linux, bootloader, controladores NVIDIA, utilidades de flash, sistema de archivos de muestra y cadena de herramientas para la plataforma Jetson. También incluye características de seguridad, actualizaciones por aire y más. JetPack incluye el tiempo de ejecución de contenedores NVIDIA para habilitar tecnologías y flujos de trabajo Cloud-Native en el borde.

Aprende más:

- [SDK JetPack](https://developer.nvidia.com/embedded/jetpack)
- [Jetson Linux](https://developer.nvidia.com/embedded/linux-tegra)
- [Cloud-Native en Jetson](https://developer.nvidia.com/embedded/jetson-cloud-native)

### [NVIDIA TAO y modelos de IA preentrenados](https://developer.nvidia.com/tao)

NVIDIA TAO simplifica las partes que consumen tiempo de los flujos de trabajo de aprendizaje profundo, desde la preparación de datos hasta el entrenamiento y la optimización, reduciendo el tiempo de valor.

Aprende más:

- [TAO](https://developer.nvidia.com/tao)
- [Modelos Preentrenados](https://developer.nvidia.com/tao-toolkit)

### [Servidor de Inferencia NVIDIA Triton](https://developer.nvidia.com/nvidia-triton-inference-server)

El servidor de inferencia NVIDIA Triton™ simplifica la implementación de modelos de IA a escala. Triton Inference Server es de código abierto y proporciona una plataforma de inferencia estandarizada única que puede soportar inferencia de modelos multi-marco en diferentes implementaciones como centro de datos, nube, dispositivos embebidos y entornos virtualizados. Soporta diferentes tipos de consultas de inferencia con algoritmos avanzados de lotes y programación, y soporta actualizaciones de modelos en tiempo real.

Aprende más:

- [Servidor de Inferencia NVIDIA Triton](https://developer.nvidia.com/nvidia-triton-inference-server)

### [NVIDIA Riva](https://developer.nvidia.com/riva)

NVIDIA Riva es un SDK completamente acelerado para construir aplicaciones de IA conversacional multimodal usando pipelines de aprendizaje profundo de extremo a extremo. El SDK Riva incluye modelos de IA conversacional preentrenados, el kit de herramientas NVIDIA TAO, y habilidades optimizadas de extremo a extremo para tareas de habla, visión y procesamiento de lenguaje natural (NLP).

Aprende más:

- [Riva](https://developer.nvidia.com/riva)

### [SDK NVIDIA DeepStream](https://developer.nvidia.com/deepstream-sdk)

El SDK NVIDIA DeepStream proporciona un kit de herramientas completo de análisis de flujo para procesamiento multi-sensor basado en IA y comprensión de video e imagen en Jetson. DeepStream es una parte integral de NVIDIA Metropolis, una plataforma para construir servicios y soluciones de extremo a extremo que transforman datos de píxeles y sensores en información procesable. Aprende más: DeepStream >

Aprende más:

- [DeepStream >](https://developer.nvidia.com/deepstream-sdk)

### [NVIDIA Isaac](https://developer.nvidia.com/isaac-sdk)

NVIDIA Isaac ROS GEM es un paquete de aceleración de hardware que facilita a los desarrolladores de ROS construir soluciones de alto rendimiento en hardware NVIDIA. NVIDIA Isaac Sim, impulsado por Omniverse, es una aplicación de simulación robótica escalable. Incluye Replicator - una herramienta que genera varios conjuntos de datos sintéticos para entrenar modelos de percepción. Isaac Sim también es una herramienta que soporta entornos virtuales realistas y físicamente precisos para desarrollar, probar y gestionar robots basados en IA.

Aprende más:

- [Isaac ROS GEM](https://developer.nvidia.com/isaac-ros-gems)
- [Isaac Sim](https://developer.nvidia.com/isaac-sim)

---

## [Módulos Jetson](https://developer.nvidia.com/embedded/jetson-modules)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputerzhongwen/rewendang2.png" alt="pir" width={500} height="auto" /></p>

NVIDIA ® Jetson™ lleva rendimiento de IA acelerado a dispositivos de borde en un factor de forma eficiente en energía y compacto. La familia de módulos Jetson todos usan el mismo software NVIDIA CUDA-X™ y soportan tecnologías cloud-native como contenedorización y orquestación para construir, implementar y gestionar IA en el borde.

[Aprende sobre todos los módulos Jetson >](https://developer.nvidia.com/embedded/jetson-modules)

**reComputer Jetson aplica estos módulos:**

### Serie Jetson Xavier NX

<table align="center">
  <tbody><tr>
      <th align="center" />
      <th align="center" />
    </tr>
    <tr>
      <td align="center"><p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputerzhongwen/rewendang3.jpg" alt="pir" width={300} height="auto" /></p></td>
      <td align="left">Jetson Xavier NX lleva hasta 21 TOPs de poder de cómputo de IA al borde en un módulo de factor de forma pequeño. Puede ejecutar múltiples redes neuronales modernas en paralelo y procesar datos de múltiples sensores de alta resolución como requisito para un sistema de IA completo. La serie Jetson Xavier NX puede usarse en aplicaciones de producción y soporta todos los marcos de IA populares.<br /> Jetson Xavier NX - <a href="https://www.seeedstudio.com/Jetson-20-1-H1-p-5328.html">reComputer J2011</a><br /> Jetson Xavier NX 16GB - <a href="https://www.seeedstudio.com/Jetson-20-1-H2-p-5329.html">reComputer J2012</a></td>
    </tr>
  </tbody>
</table>

### Jetson Nano

<table align="center">
  <tbody><tr>
      <th align="center" />
      <th align="center" />
    </tr>
    <tr>
      <td align="center"><p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputerzhongwen/rewendang4.jpg" alt="pir" width={300} height="auto" /></p></td>
      <td align="left">El Jetson Nano es una computadora pequeña y poderosa para sistemas de IA embebidos y el IoT, entregando el poder de la IA moderna en una plataforma de bajo consumo. Puedes ponerte al día rápidamente con el SDK NVIDIA Jetpack y un entorno completo de escritorio Linux y comenzar a explorar el nuevo mundo de productos embebidos.<br /> Jetson Nano - <a href="https://www.seeedstudio.com/Jetson-10-1-A0-p-5336.html">reComputer J1010</a>, <a href="https://www.seeedstudio.com/Jetson-10-1-H0-p-5335.html">reComputer J1020</a></td>
    </tr>
  </tbody>
</table>

## Guía de flasheo

Dado que los productos de la serie reComputer Jetson han sido equipados con 16 GB eMMC, y tanto `ubuntu 18.04 LTS` como `NVIDIA JetPack 4.6` están preinstalados, puedes aplicarlo directamente para desarrollar tus proyectos. Si quieres volver a flashear, por favor visita la documentación apropiada a continuación:

- [Versión portadora J1010](https://wiki.seeedstudio.com/es/reComputer_J1010_J101_Flash_Jetpack/)
- [Placa portadora Jetson A206](https://wiki.seeedstudio.com/es/reComputer_J1020_A206_Flash_JetPack/)

## Soporte

Haz y recibe preguntas en el Foro Jetson. Ingenieros de NVIDIA, desarrolladores de la comunidad y socios de Jetson todos contribuyen aquí. Revisa:

- [Foro Jetson Nano](https://forums.developer.nvidia.com/c/agx-autonomous-machines/jetson-embedded-systems/jetson-nano) para kits de desarrollo Jetson Nano y módulos de producción Jetson Nano.
- [Foro Jetson Xavier NX](https://forums.developer.nvidia.com/c/agx-autonomous-machines/jetson-embedded-systems/jetson-xavier-nx) para Kits de Desarrollo Jetson Xavier NX y Módulos de Producción Jetson Xavier NX.

## Soporte Técnico y Discusión de Productos

¡Gracias por elegir nuestros productos! Estamos aquí para proporcionarte diferentes tipos de soporte para asegurar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>