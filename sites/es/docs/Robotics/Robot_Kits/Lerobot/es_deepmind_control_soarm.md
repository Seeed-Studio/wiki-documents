---
description: Usa Google Antigravity y el complemento Google DeepMind Robotics para controlar SO-101 con un agente de IA, combinando conversación en lenguaje natural, calibración automática y agarre autónomo.
title: Controla SO-101 con Google Antigravity y DeepMind
slug: /so_arm101_google_deepmind_plugin_control
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-101
  - Google Antigravity
  - Google DeepMind
  - DeepMind Robotics
  - agente de IA
  - calibración automática
  - control mediante lenguaje natural
  - agarre autónomo
  - LeRobot
sku: 114993666,114993667
last_update:
  date: 12/02/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-12-02'
updatedAt: '2026-12-02'
url: https://wiki.seeedstudio.com/es/so_arm101_google_deepmind_plugin_control/
---

import '/src/css/rebot-wiki-style.css';

# Controla SO-ARM con DeepMind

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-101 robotic arm kit"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue el kit SO-101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Conecta **SO-101** a **Google Antigravity** e instala el **complemento Google DeepMind Robotics** para describir tareas del brazo robótico a un **agente de IA** mediante una conversación en lenguaje natural. El agente te guía durante las comprobaciones del entorno, la calibración automática y el agarre autónomo. Con Gemini 4 Hydrogen controlando SO-101, todo el proceso, desde la configuración inicial hasta completar una tarea de recogida y colocación, tarda solo 20 minutos sin necesidad de recopilar datos, mucho menos que los procesos de desarrollo anteriores.

[Lee la publicación del blog de Google Developers sobre Gemini 4 Hydrogen para robótica](https://developers.googleblog.com/gemini-hydrogen-for-robotics/)

Este tutorial comienza haciendo que el brazo salude y después utiliza la recogida de un plátano de la mesa como ejemplo de cómo convertir instrucciones conversacionales en acciones físicas con SO-101.

## Demostración en vídeo

<div style={{width: '100%', maxWidth: '800px', aspectRatio: '16 / 9', margin: '0 auto'}}>
  <iframe
    src="https://www.youtube.com/embed/2J5zoJ_ghfk?autoplay=0"
    title="SO-101 with Google Antigravity and DeepMind AI Agent Video Demo"
    width="100%"
    height="100%"
    style={{border: 0, display: 'block'}}
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

[Ver en YouTube](https://youtu.be/2J5zoJ_ghfk)

## 1. Descarga Google Antigravity

Descarga e instala Google Antigravity para tu sistema operativo desde la [página de descarga de Google Antigravity](https://antigravity.google/download#antigravity-2). Úsalo como espacio de trabajo para conversar con el agente de IA y configurar SO-101.

## 2. Instala el complemento DeepMind Robotics

En Google Antigravity, abre la página de complementos, busca **Robotics** e instala el complemento para proporcionar al agente de IA las herramientas de robótica necesarias para configurar y controlar SO-101.

![Instalación del complemento DeepMind Robotics en Google Antigravity para SO-101](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/1.webp)

## 3. Selecciona un modelo para el agente de IA

Selecciona Gemini 4 Hydrogen o un modelo posterior. Los usuarios nuevos pueden probar Gemini 4 Hydrogen con la cuota de prueba proporcionada.

![Selección del modelo del agente de IA en Google Antigravity](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/2.webp)

## 4. Controla SO-101 mediante una conversación en lenguaje natural

Antes de comenzar, comprueba que LeRobot esté instalado en tu entorno de SO-101 y pueda leer los archivos de calibración del brazo.

Cuando todo esté listo, introduce la siguiente instrucción en Google Antigravity para que el agente de IA haga saludar a SO-101:

```text
Connect to my SO-101 robotic arm and make it wave.
```

## 5. Configura la calibración automática y el agarre con el agente de IA

Indica al agente de IA qué objeto quieres que agarre SO-101, qué repositorio del complemento debe usar y cómo has preparado los marcadores de calibración. El siguiente ejemplo utiliza un plátano. También puedes solicitar primero la calibración automática y después configurar el agarre autónomo en una conversación posterior.

<style>{`
  .deepmind-prompt pre,
  .deepmind-prompt pre code {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .deepmind-prompt pre code {
    display: block;
    float: none;
  }
`}</style>

<div className="deepmind-prompt">

```text
I want to use the Google DeepMind Robotics plugin in Google Antigravity so that an AI Agent can control my SO-101 and pick up a banana from the table. The plugin repository is https://github.com/google-deepmind/robotics-antigravity-plugin.git. I have already attached red triangular markers to the arm to help with calibration. Please guide me through environment checks, automatic calibration, and autonomous grasping.
```

</div>

### Coloca los marcadores de calibración en SO-101

Coloca los marcadores de calibración triangulares rojos como se muestra a continuación:

![Colocación de los marcadores triangulares rojos para la calibración automática de SO-101](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/3.webp)

### Configura las cámaras cenital y de muñeca

- Una cámara RGB cenital.
- Una cámara RGB montada en la muñeca.

## 6. Completa la calibración automática e inicia el agarre autónomo

Despeja la mesa antes de iniciar la calibración automática. Espera a que el agente de IA termine de calibrar SO-101 y, a continuación, coloca los objetos objetivo y los elementos de apoyo para su colocación. Continúa la conversación en lenguaje natural indicándole al agente qué debe recoger y dónde debe colocarlo; después, procede con la tarea de agarre autónomo.

## Referencias

- [Repositorio del complemento Google DeepMind Robotics](https://github.com/google-deepmind/robotics-antigravity-plugin)
- [Guía de puesta en marcha de SO-101](https://github.com/google-deepmind/robotics-antigravity-plugin/blob/main/plugins/robotics/skills/so101-bringup/SKILL.md)
