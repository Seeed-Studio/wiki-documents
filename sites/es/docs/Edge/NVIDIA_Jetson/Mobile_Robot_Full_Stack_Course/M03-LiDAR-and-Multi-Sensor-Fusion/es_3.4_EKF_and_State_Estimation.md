---
title: "Fusión de sensores EKF en Jetson para la estimación de estado de robots móviles"
description: "Curso integral de robótica móvil: 3.4 Fusión de sensores: introducción al EKF y a la estimación de estado"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_ekf_state_estimation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.4 Fusión de sensores: introducción al EKF y a la estimación de estado

Un robot móvil necesita algo más que un conjunto de lecturas contradictorias de sensores. Necesita una trayectoria de estado continua con incertidumbre cuantificada que puedan utilizar los sistemas de control y navegación. Esta lección presenta el filtro de Kalman extendido (EKF), utiliza `robot_localization` de ROS 2 para fusionar datos de odometría de ruedas e IMU, y presenta la arquitectura estándar para la localización global con GNSS.

## Objetivos de aprendizaje

- Comprender el estado, la predicción, la observación, la covarianza y la ganancia de Kalman;
- Configurar un EKF para un robot móvil bidimensional;
- Seleccionar los campos de mensaje correctos para la fusión y evitar reutilizar información de la misma fuente;
- Identificar problemas de fusión causados por la covarianza, las marcas de tiempo y los sistemas de coordenadas;
- Diseñar una arquitectura de dos capas con estimación local continua y estimación global basada en GNSS.

## 3.4.1 ¿Qué problema resuelve la estimación de estado?

Para un robot bidimensional, un posible vector de estado es:

$$
\mathbf{x}=[x,y,\psi,v_x,v_y,\dot{\psi},a_x,a_y]^T
$$

Aquí, $x,y$ representan la posición, $\psi$ es la guiñada, $v$ es la velocidad, $\dot{\psi}$ es la velocidad de guiñada y $a$ es la aceleración.

Un ciclo de EKF consta de dos pasos:

1. **Predicción**: propagar el estado anterior mediante el modelo de movimiento y aumentar su incertidumbre;
2. **Actualización**: comparar las observaciones de los sensores con la predicción y corregir el estado según sus covarianzas.

Una formulación simplificada es:

$$
\hat{x}_{k|k-1}=f(\hat{x}_{k-1|k-1},u_k)
$$

$$
K_k=P_{k|k-1}H_k^T(H_kP_{k|k-1}H_k^T+R_k)^{-1}
$$

$$
\hat{x}_{k|k}=\hat{x}_{k|k-1}+K_k(z_k-h(\hat{x}_{k|k-1}))
$$

$P$ es la covarianza de la estimación de estado, $R$ es la covarianza de la medición y $K$ es la ganancia de Kalman. Una covarianza de medición menor hace que el filtro confíe más en esa medición. Por lo tanto, establecer incorrectamente una covarianza en cero o en un valor irrealmente pequeño puede permitir que un sensor ruidoso domine toda la estimación.

## 3.4.2 Arquitectura de fusión utilizada en esta lección

Primero, crea una cadena de fusión local que no dependa de GNSS:

```text
/wheel/odometry ─┐
                  ├─ EKF local ─→ /odometry/filtered ─→ odom → base_link
/imu/data ────────┘
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation/images/ekf_sensor_fusion.png" alt="Wheel speed, IMU, and GNSS fused by an EKF into a continuous state trajectory" /></div>

> Figura 3.4: Las mediciones de velocidad de las ruedas, IMU y GNSS tienen distintas características de precisión y deriva. El filtro combina predicción y observación para producir una trayectoria continua con una envolvente de incertidumbre.

Principios de selección:

- La odometría de ruedas proporciona la velocidad de avance del robot, `vx`;
- La IMU proporciona la velocidad de guiñada, `vyaw`;
- Activa `two_d_mode` para un chasis de tracción diferencial a fin de restringir `z/roll/pitch`;
- No fusiones una orientación absoluta basada en magnetómetro que no se haya verificado en la configuración inicial;
- No trates la posición, la velocidad y la orientación derivadas de los mismos codificadores de rueda como mediciones independientes.

## 3.4.3 Instalación y comprobaciones de entrada

```bash
sudo apt update
sudo apt install -y ros-humble-robot-localization

ros2 topic info /wheel/odometry --verbose
ros2 topic info /imu/data --verbose
ros2 topic hz /wheel/odometry
ros2 topic hz /imu/data
```

Antes de iniciar el EKF, verifica todo lo siguiente:

- Ambos mensajes tienen marcas de tiempo válidas en el mismo dominio temporal;
- Existe una transformación estática `base_link → imu_link`;
- Tanto la odometría de ruedas como los datos de la IMU siguen la convención `x` hacia delante, `y` hacia la izquierda y `z` hacia arriba;
- Las unidades de velocidad lineal y angular son `m/s` y `rad/s`, respectivamente;
- Las covarianzas son distintas de cero y coinciden aproximadamente con la varianza de las mediciones estáticas;
- Ningún otro nodo publica simultáneamente `odom → base_link`.

## 3.4.4 Configuración mínima viable del EKF

Crea `config/ekf_local.yaml`:

```yaml
ekf_filter_node:
  ros__parameters:
    frequency: 30.0
    sensor_timeout: 0.2
    two_d_mode: true
    publish_tf: true
    print_diagnostics: true

    map_frame: map
    odom_frame: odom
    base_link_frame: base_link
    world_frame: odom

    odom0: /wheel/odometry
    odom0_config: [false, false, false,
                   false, false, false,
                   true,  false, false,
                   false, false, false,
                   false, false, false]
    odom0_queue_size: 10
    odom0_differential: false
    odom0_relative: false

    imu0: /imu/data
    imu0_config: [false, false, false,
                  false, false, false,
                  false, false, false,
                  false, false, true,
                  false, false, false]
    imu0_queue_size: 50
    imu0_differential: false
    imu0_relative: false
    imu0_remove_gravitational_acceleration: false

    process_noise_covariance: [
      0.05, 0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.05, 0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.06, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.06,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.04,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.02,0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.015]
```

Los 15 valores booleanos corresponden, en orden, a `x, y, z, roll, pitch, yaw, vx, vy, vz, vroll, vpitch, vyaw, ax, ay, az`. Este ejemplo fusiona únicamente `vx` derivada de las ruedas y `vyaw` de la IMU, creando una configuración de referencia fácil de diagnosticar.

`process_noise_covariance` es solo un ejemplo inicial, no una solución universal para todos los robots. Los parámetros de producción deben ajustarse según el modelo de movimiento, el ciclo de control y los datos medidos.

Inicia el filtro:

```bash
ros2 run robot_localization ekf_node --ros-args \
  --params-file ~/robot_ws/src/<your_package>/config/ekf_local.yaml
```

## 3.4.5 Verificación de la salida

```bash
ros2 topic hz /odometry/filtered
ros2 topic echo /odometry/filtered --once
ros2 run tf2_ros tf2_echo odom base_link
ros2 topic echo /diagnostics
```

Realiza las pruebas en el siguiente orden:

1. **En reposo**: la posición no debe desviarse rápidamente y la velocidad debe permanecer cerca de cero;
2. **Línea recta**: `x` debe aumentar en la dirección correcta con una deriva lateral limitada;
3. **Rotación sobre el sitio**: la posición debe cambiar poco y la guiñada debe permanecer continua;
4. **Recorrido rectangular**: el error de posición final debe ser menor o, al menos, no mayor que el de la integración directa de las ruedas;
5. **Desconexión breve de una entrada**: el filtro debe realizar predicciones durante un breve periodo y emitir un diagnóstico; la recuperación no debe causar un salto grande.

Muestra juntas en RViz2 la trayectoria de odometría de ruedas sin procesar y la trayectoria fusionada. No evalúes únicamente si la trayectoria parece más suave; compara el error del punto final, el error de orientación, la latencia y si la covarianza crece de forma razonable.

## 3.4.6 Ajuste de la covarianza

Parte de las mediciones:

1. Registra entre 5 y 10 minutos de datos de la IMU mientras el robot está en reposo;
2. Calcula la media, la varianza y la deriva a lo largo del tiempo para cada eje;
3. Repite las pruebas en línea recta y de rotación sobre el sitio para estimar el error de la odometría de ruedas;
4. Introduce las varianzas de las mediciones en las covarianzas de los mensajes en lugar de ajustar el EKF solo por intuición;
5. Comprueba si las innovaciones mantienen un sesgo en una dirección. Si es así, investiga primero el error sistemático.

Errores comunes:

- Establecer la covarianza en cero, lo que otorga a una medición incorrecta una confianza prácticamente ilimitada;
- Hacer que la covarianza sea extremadamente grande solo para suprimir el ruido, lo que equivale a no fusionar esos datos;
- Fusionar la pose, la velocidad y la orientación derivadas de los mismos codificadores tratándolas como independientes;
- Intentar utilizar el EKF para corregir unidades, ejes, marcas de tiempo o parámetros extrínsecos incorrectos.

## 3.4.7 Incorporación de GNSS a la estimación global

La latitud y la longitud GNSS no pueden introducirse directamente en un EKF local como coordenadas cartesianas. `navsat_transform_node` suele recibir:

- `/gps/fix`: `NavSatFix`;
- `/imu/data`: datos de la IMU con una orientación referenciada a la Tierra;
- `/odometry/filtered`: salida del EKF local.

Convierte las mediciones GNSS en odometría según la convención de coordenadas globales del robot y envía el resultado a un filtro global. Arquitectura recomendada:

```text
Wheel odometry + IMU ─→ EKF local (world=odom) ─→ odom → base_link
          │                         │
GNSS ─────┴─→ navsat_transform ─────→ /odometry/gps
                                         │
Wheel odometry + IMU + odometry/gps ─→ EKF global (world=map) ─→ map → odom
```

Esto mantiene `odom → base_link` localmente continuo mientras las correcciones GNSS aparecen en `map → odom`, lo que evita que las coordenadas locales del controlador cambien bruscamente cuando el GPS presenta saltos.

Antes de usarlo, verifica:

- Si la referencia de orientación de la IMU es ENU, norte magnético o norte verdadero, y configura correctamente la declinación magnética y `yaw_offset`;
- La transformación extrínseca de la antena GNSS `base_link → gps_link` es correcta;
- `/odometry/gps` no está configurado como diferencial cuando se utiliza como medición absoluta;
- En interiores o cuando la posición no es válida, no se envían continuamente coordenadas cero ni datos obsoletos al filtro global;
- La primera prueba se realiza lentamente en un área abierta.

## Práctica y criterios de aceptación

1. Comienza solo con la odometría de las ruedas y guarda la trayectoria de referencia;
2. Añade la velocidad angular de la IMU y repite la misma ruta;
3. Compara la deriva en reposo, la respuesta al giro y el error de cierre del recorrido rectangular;
4. Detén intencionadamente los datos de la IMU y observa los diagnósticos de tiempo de espera y el comportamiento de recuperación;
5. Configura el EKF global solo cuando se disponga de GNSS fiable y de un rumbo absoluto;
6. Guarda los parámetros, el rosbag, el árbol TF y las capturas de pantalla de los resultados.

Criterios de aceptación: `/odometry/filtered` tiene una frecuencia estable; solo un publicador proporciona `odom → base_link`; las direcciones de avance en línea recta y de giro son correctas; la salida fusionada no presenta oscilaciones sostenidas ni saltos inexplicables; los fallos de entrada generan diagnósticos; y se pueden explicar el origen y la justificación de cada campo de configuración habilitado.

## Solución de problemas

| Síntoma | Posible causa | Acción correctiva |
| --- | --- | --- |
| La salida oscila violentamente | La covarianza es demasiado pequeña, los relojes no están sincronizados o las fuentes entran en conflicto | Comprueba la sincronización y los marcos de referencia y, después, vuelve a estimar la covarianza |
| El rumbo deriva en reposo | Sesgo del giroscopio o ausencia de una restricción de rumbo absoluto | Calibra la IMU; añade un rumbo absoluto verificado si es necesario |
| La posición traza un círculo durante la rotación sobre el propio eje | Transformación extrínseca de traslación o rotación de la IMU incorrecta, o modelo de ruedas incorrecto | Verifica TF, el ancho de vía y los signos de las ruedas izquierda y derecha |
| TF está duplicado o parpadea | Tanto la odometría sin procesar como el EKF publican la misma transformación | Deshabilita uno de los publicadores de TF |
| La trayectoria presenta saltos después de añadir GPS | Multitrayectoria, desfase de rumbo, transformación extrínseca de la antena o error de covarianza | Comprueba primero el estado de GNSS y después los parámetros de transformación |
| El registro informa de problemas de cola o mediciones antiguas | Las marcas de tiempo retroceden, la latencia es excesiva o la cola es demasiado pequeña | Corrige la fuente de tiempo e inspecciona la latencia del enlace |

## Resumen

Esta lección completa el ciclo mínimo de estimación de estado para M3: la velocidad de las ruedas describe la traslación del chasis, la IMU describe la rotación rápida y el EKF utiliza la incertidumbre para generar una transformación continua `odom → base_link`. Sobre esta base, `navsat_transform_node` y un EKF global pueden incorporar GNSS para proporcionar tanto continuidad local como precisión global.

## Referencias

- [Documentación de robot_localization](https://docs.ros.org/en/rolling/p/robot_localization/)
- [Parámetros de navsat_transform_node](https://docs.ros.org/en/lunar/api/robot_localization/html/navsat_transform_node.html)
- [ROS REP-105: Marcos de coordenadas para plataformas móviles](https://www.ros.org/reps/rep-0105.html)
- [ROS 2 Humble: Mensaje de odometría](https://docs.ros.org/en/humble/p/nav_msgs/msg/Odometry.html)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
