---
title: "7.3 Ejecución de la demostración de navegación LightNav en Jetson"
description: "Curso integral de robótica móvil: 7.3 Ejecución de la demostración de navegación LightNav en Jetson"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_navigation_prediction_closed_loop_control
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 7.3 Ejecución de la demostración de navegación LightNav en Jetson

[Inglés](/es/jetson_mobile_robot_navigation_prediction_closed_loop_control)

Los capítulos anteriores explicaron cómo LightNav genera rutas a partir de imágenes y una instrucción. Aquí ejecutarás la simulación del chasis en un AGX Orin ya preparado, le pedirás que encuentre un refrigerador y observarás cómo se actualizan en bucle las predicciones, el movimiento y las nuevas vistas de la cámara.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav chassis navigation demo" /></div>

*Figura 7.3-1. El chasis observa la habitación, predice rutas y se mueve en respuesta a una instrucción en lenguaje natural.*

Este capítulo presupone que el proyecto, los pesos del modelo, los dos entornos de Python, la escena y los recursos del chasis están preparados. Para una primera instalación, completa la [guía de laboratorio, ruta B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device). Para tu propio diseño CAD, consulta los [materiales para chasis personalizados](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md). Los comandos siguientes utilizan los recursos predeterminados del proyecto existente.

## 7.3.1 Comprobar e iniciar los servicios en Jetson

Conéctate por SSH y ejecuta en la **terminal de Jetson**:

```bash
cd /home/seeed/workspace/LightNav-0
bash scripts/jetson_lightnav.sh status
python3 scripts/jetson_sim_demo.py status
```

El servicio del modelo en el puerto 8050 realiza la inferencia en la GPU. La demostración en el puerto 8091 proporciona la simulación y la interfaz web. Reutiliza un modelo que esté listo. Antes de utilizar una demostración existente, confirma que nadie más la esté controlando.

**Inicia solo los servicios que no estén en ejecución.** Si el modelo está detenido:

```bash
bash scripts/jetson_lightnav.sh start
bash scripts/jetson_lightnav.sh status
```

Espera a que el modelo esté listo. Si la demostración está detenida, iníciala y comprueba su estado:

```bash
python3 scripts/jetson_sim_demo.py start --host 127.0.0.1 --port 8091
curl -fsS http://127.0.0.1:8091/api/health
```

Deberías obtener `ok=true`, `model_ready=true`, los campos de simulación `physics_alive=true` y `render_alive=true`, y un valor de `frame_age_s` inferior a 1. Comprueba de nuevo después de unos segundos: el tiempo de simulación y los contadores de fotogramas deberían avanzar. Un identificador de proceso devuelto por sí solo no confirma que el servicio esté listo.

Estos comandos utilizan las rutas de los recursos de la implementación original. Si preparaste los recursos del curso reubicados, proporciona los argumentos de configuración indicados en la [guía de laboratorio, ruta A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device). Si falta un archivo, comprueba la ruta del recurso antes de reinstalar nada.

## 7.3.2 Abrir la demostración web desde tu ordenador

Ejecuta lo siguiente en **tu propio ordenador**. Sustituye `YOUR_JETSON_IP` y, si es necesario, el nombre de usuario de SSH. Utiliza dos terminales para establecer dos conexiones independientes.

Terminal 1:

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18091:127.0.0.1:8091 "$JETSON_HOST"
```

Terminal 2:

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18092:127.0.0.1:8091 "$JETSON_HOST"
```

Mantén abiertas ambas terminales y visita **http://127.0.0.1:18091/**.

En esta dirección, la página utiliza el puerto 18091 para el vídeo y el 18092 para el control, por lo que se necesitan ambos túneles. Es normal que un túnel permanezca a la espera sin mostrar más información. Si un puerto está ocupado, comprueba los túneles locales existentes. El servidor de Jetson se conecta al puerto 8050 del modelo; el navegador no necesita un túnel independiente para el modelo.

## 7.3.3 Iniciar la navegación con una instrucción

Confirma que las vistas en primera y tercera persona se actualizan y que el modelo está listo. Introduce:

> Localiza el refrigerador en la habitación y detente a su lado.

También puedes probar tu propia instrucción. Haz clic una vez en **Start navigation**. El sistema sigue recopilando imágenes, solicitando predicciones y siguiendo rutas válidas sin necesidad de hacer clic de nuevo para cada predicción.

Observa tres áreas:

- **Vistas en directo:** lo que el robot ve en ese momento y si el chasis se está moviendo.
- **Última predicción:** la vista capturada que se utilizó para esa decisión, la dirección hacia su objetivo y su ruta.
- **Trayectoria desde arriba:** la ruta de referencia y el movimiento real del robot.

Mientras se calcula una nueva predicción, el robot puede seguir una ruta que aún sea válida. Una ruta agotada, un resultado desactualizado o una comprobación fallida hacen que espere o se detenga, y el motivo se muestra en la página. Lee ese motivo antes de volver a empezar.

**STOP** cancela la tarea inmediatamente. **RESET** devuelve la simulación detenida al punto de inicio configurado. Antes de cambiar la instrucción o volver a intentarlo, pulsa STOP y confirma que el robot se ha detenido. Registra por separado la detención por el modelo, la cancelación del usuario y la detención por la comprobación de la ruta.

## 7.3.4 Finalizar la demostración

Pulsa STOP en la página. Para cerrar la demostración de tu grupo, ejecuta en Jetson:

```bash
cd /home/seeed/workspace/LightNav-0
python3 scripts/jetson_sim_demo.py stop
```

Pulsa `Ctrl+C` en cada terminal SSH local para cerrar los túneles. Deja el servicio compartido del modelo según las indicaciones del instructor y utiliza el lanzador para gestionar tu propio proceso de demostración.

La salida de inicio o el campo de salida de `status` identifica el directorio de registros. Guarda la instrucción, el motivo de finalización y las observaciones. Consulta la [guía de laboratorio](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) para obtener un análisis detallado.

## 7.3.5 Solución rápida de problemas

| Síntoma | Primera comprobación |
| --- | --- |
| La página no se abre | El estado de la demostración en Jetson y el túnel local 18091 |
| El vídeo funciona, pero los botones no | El túnel de control 18092 y otros clientes que intenten controlar la demostración |
| El modelo no está listo | El estado del modelo en el puerto 8050; cuando esté listo, pide al responsable que reinicie solo la demostración inactiva |
| El robot espera o se detiene | El motivo mostrado: detención por el modelo, caducidad de la referencia o comprobación de colisiones |

Comprueba, en ese orden, que los servicios estén listos, la conectividad del navegador, las respuestas del modelo y el movimiento real. La primera implementación, la preparación de recursos y otros diagnósticos se describen en la [guía de laboratorio completa](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md).

[7.2 Comprender LightNav-0](/es/jetson_mobile_robot_semantic_grounding_learned_vln) · [Volver a M7](/es/jetson_mobile_robot_vision_language_navigation_overview)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
