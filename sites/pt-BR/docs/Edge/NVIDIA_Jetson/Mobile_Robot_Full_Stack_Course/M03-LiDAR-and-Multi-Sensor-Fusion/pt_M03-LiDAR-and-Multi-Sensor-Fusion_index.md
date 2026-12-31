---
title: "LiDAR e fusão multissensor no Jetson para robôs móveis"
description: "Curso full-stack de robótica móvel: M03 Camada de Percepção: LiDAR e Fusão Multissensorial"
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

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M03 Camada de Percepção: LiDAR e Fusão Multissensorial

Este módulo é voltado ao reComputer Robotics J501 com Ubuntu 22.04 e ROS 2 Humble e utiliza quatro aulas para completar o ciclo básico, desde a aquisição de dados dos sensores até a estimativa do estado do robô.

## Capítulos

1. [3.1 Integração de LiDAR e Pré-processamento de Nuvens de Pontos](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing)
2. [3.2 Integração de Sensores IMU, GPS e CAN-FD](/jetson_mobile_robot_imu_gnss_can_fd_integration)
3. [3.3 Sincronização Temporal e Alinhamento Espacial Multissensorial](/jetson_mobile_robot_multi_sensor_time_synchronization_spatial)
4. [3.4 Fusão de Sensores: Introdução ao EKF e à Estimativa de Estado](/jetson_mobile_robot_ekf_state_estimation)

## Resultados de Aprendizagem

Após concluir este módulo, você deverá ser capaz de:

- identificar e validar dados `LaserScan`, `PointCloud2`, `Imu`, `NavSatFix` e `Odometry` no ROS 2;
- recortar, reduzir a amostragem, remover valores discrepantes e transformar nuvens de pontos;
- conectar sensores IMU, GNSS/GPS e CAN-FD e avaliar se a qualidade dos dados atende aos requisitos de fusão;
- estabelecer uma base de tempo e uma árvore TF unificadas e identificar erros de marcação de tempo e de parâmetros extrínsecos;
- configurar o EKF do `robot_localization` para um robô móvel bidimensional, combinando a odometria das rodas e a IMU;
- compreender as funções dos referenciais `map`, `odom` e `base_link` quando o GNSS participa da localização global.

> Este módulo começa com a construção de um fluxo de dados de sensores estável e que permite diagnóstico. Os algoritmos de SLAM com LiDAR/visão e de mapeamento são abordados no M5.

---

## Suporte Técnico e Discussão sobre Produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
