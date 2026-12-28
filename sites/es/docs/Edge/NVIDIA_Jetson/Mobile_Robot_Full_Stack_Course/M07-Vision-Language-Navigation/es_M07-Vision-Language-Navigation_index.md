---
title: "M7 Navegación por visión y lenguaje: de LightNav a una demostración en Jetson"
description: "Curso integral de robótica móvil: M7 Navegación por visión y lenguaje: de LightNav a una demostración en Jetson"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_vision_language_navigation_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M7 Navegación por visión y lenguaje: de LightNav a una demostración en Jetson

> Localiza el refrigerador en la habitación y detente a su lado.

Aprende cómo el lenguaje y las observaciones de la cámara se convierten en una trayectoria local y, después, ejecuta un modelo real de LightNav-0 en la GPU con un chasis DM-H65 en MuJoCo sobre AGX Orin. Sigue una tarea desde los conceptos de VLN hasta la interpretación del algoritmo y una demostración web en funcionamiento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav refrigerator navigation demo" /></div>

*El chasis observa la habitación, sigue las trayectorias predichas y se acerca al refrigerador.*

## Capítulos

| Capítulo | Pregunta principal | Entregable |
| --- | --- | --- |
| [7.1 Introducción a la navegación por visión y lenguaje](/es/jetson_mobile_robot_vln_fundamentals) | ¿Cómo forman el lenguaje, las observaciones, las acciones y la retroalimentación una tarea de navegación? | Análisis de instrucciones y criterios de evaluación |
| [7.2 Comprender LightNav-0](/es/jetson_mobile_robot_semantic_grounding_learned_vln) | ¿Cómo generan SlowFast, APOS/OPOS y RVQ diez puntos de ruta? | Una explicación de una predicción |
| [7.3 Ejecutar la demostración de navegación LightNav en Jetson](/es/jetson_mobile_robot_navigation_prediction_closed_loop_control) | ¿Cómo se inician los servicios, se abre la página y se ejecuta una instrucción? | Una sesión de demostración grabada |

Comienza con los conceptos, continúa con el algoritmo y después ejecuta la demostración preparada. ROS 2, SLAM y Nav2 no son requisitos de instalación para este ejercicio de MuJoCo. Los tres capítulos, la guía de laboratorio, la lectura avanzada y el punto de entrada al código están disponibles en inglés y chino. Los registros históricos conservan su idioma original.

## Código y práctica

- **Código:** Comienza en [code/README.md](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) para consultar la estructura del paquete, las versiones fijadas, las comprobaciones y las herramientas de preparación.
- **Dispositivo preparado:** Sigue [7.3](/es/jetson_mobile_robot_navigation_prediction_closed_loop_control) y la [guía de laboratorio, ruta A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device), y comprueba el estado actual antes de reutilizar los servicios.
- **Dispositivo nuevo:** Sigue la [ruta B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device) para preparar el código fuente con versiones fijadas, dos entornos, el modelo, la escena y el paquete CAD externo.
- **Tu propio chasis:** Usa los [materiales para chasis personalizados](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md) para inspeccionar los componentes y crear una vista previa independiente antes de adaptar el backend.
- **Sin hardware:** Mira la demostración y analiza los [registros reales archivados](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md).
- **Más detalles del algoritmo:** Consulta la [lectura avanzada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md).

## Progreso y resultados experimentales

**Materiales del curso:** Aquí se organizan los capítulos en inglés y chino, las guías prácticas complementarias, el código y una grabación de la demostración en funcionamiento.

**Implementación verificada:** La evidencia existente muestra inferencia real de LightNav en la GPU y movimiento continuo del chasis en simulación. La demostración utiliza cinemática simplificada de tracción diferencial, seguimiento geométrico con anticipación y comprobaciones rápidas de colisiones. Registra por separado las trayectorias originales del modelo, las correcciones locales limitadas y las trayectorias reales. La dinámica física de los neumáticos y las ruedas giratorias, así como la calibración del frenado, quedan fuera de esta demostración.

**Caso del refrigerador:** El video proporcionado está etiquetado con una velocidad de 3× y muestra 17 predicciones, la aproximación al electrodoméstico y la orden de parada del modelo. Es una tarea personalizada sin una evaluación independiente del éxito registrada. Por tanto, el final del video es una observación del comportamiento, no una tasa de éxito medida.

**Muestra archivada:** El registro anterior del marco de la puerta contiene cinco predicciones y termina con el rechazo de una trayectoria insegura, con el criterio estricto de éxito marcado como falso. Es distinto tanto del video del refrigerador como de otra ejecución fallida con ocho predicciones para el refrigerador.

**Materiales externos:** Los pesos, los paquetes wheel para ARM y el paquete CAD del instructor deben obtenerse por separado. El paquete CAD no tiene una URL de descarga pública, por lo que la reproducción en un dispositivo nuevo depende del acceso proporcionado por el instructor. Consulta la [guía de laboratorio](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) y las [sumas de comprobación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/SHA256SUMS.txt).

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
