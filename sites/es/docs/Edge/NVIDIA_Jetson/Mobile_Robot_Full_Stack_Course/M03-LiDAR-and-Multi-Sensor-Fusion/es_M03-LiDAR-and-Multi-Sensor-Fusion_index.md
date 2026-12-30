---
title: "LiDAR y fusión multisensor en Jetson para robots móviles"
description: "Curso integral de robótica móvil: M03 Capa de percepción: LiDAR y fusión multisensor"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_lidar_and_multi_sensor_fusion_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Código y configuraciones de los experimentos: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M03 Capa de percepción: LiDAR y fusión multisensor

Este módulo está dirigido a reComputer Robotics J501 con Ubuntu 22.04 y ROS 2 Humble, y utiliza cuatro lecciones para completar el ciclo básico desde la adquisición de datos de sensores hasta la estimación del estado del robot.

## Capítulos

1. [3.1 Integración de LiDAR y preprocesamiento de nubes de puntos](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing)
2. [3.2 Integración de sensores IMU, GPS y CAN-FD](/jetson_mobile_robot_imu_gnss_can_fd_integration)
3. [3.3 Sincronización temporal y alineación espacial multisensor](/jetson_mobile_robot_multi_sensor_time_synchronization_spatial)
4. [3.4 Fusión de sensores: introducción al EKF y a la estimación de estado](/jetson_mobile_robot_ekf_state_estimation)

## Resultados de aprendizaje

Al completar este módulo, deberías ser capaz de:

- identificar y validar datos `LaserScan`, `PointCloud2`, `Imu`, `NavSatFix` y `Odometry` en ROS 2;
- recortar, reducir la resolución, eliminar valores atípicos y transformar nubes de puntos;
- conectar sensores IMU, GNSS/GPS y CAN-FD, y evaluar si la calidad de los datos cumple los requisitos de fusión;
- establecer una base de tiempo unificada y un árbol TF, e identificar errores de marcas de tiempo y de parámetros extrínsecos;
- configurar el EKF de `robot_localization` para un robot móvil bidimensional, fusionando la odometría de las ruedas y la IMU;
- comprender las funciones de los marcos `map`, `odom` y `base_link` cuando GNSS participa en la localización global.

> Este módulo establece primero un flujo de datos de sensores estable y diagnosticable. Los algoritmos de SLAM con LiDAR o visión y de creación de mapas se tratan en M5.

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
