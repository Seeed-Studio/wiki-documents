---
description: Instala y utiliza la habilidad oficial de desarrollo en C++ para reCamera 2002 con agentes de programación con IA para generar estructuras de proyectos, convertir modelos, realizar compilaciones cruzadas, desplegar y verificar aplicaciones SG200X.
title: Usar la habilidad
keywords:
  - reCamera
  - reCamera 2002
  - Agente de programación con IA
  - Habilidades de agentes
  - SG200X
  - RISC-V
  - IA en el borde
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_2002_development_cpp_skill
sidebar_position: 6
last_update:
  date: '2026-12-04'
  author: Go
createdAt: '2026-11-20'
updatedAt: '2026-12-04'
url: https://wiki.seeedstudio.com/es/recamera_2002_development_cpp_skill/
---

import AgentSkillsInstaller from '@site/src/components/recamera/agentSkills';

# Usa la habilidad para desarrollar aplicaciones para reCamera 2002

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp" alt="reCamera 2002 AI coding agent skill" /></div>

## Introducción

El [kit de desarrollo en C++ para reCamera 2002](https://github.com/Seeed-Projects/recamera-2002-cpp-dev) empaqueta un flujo de trabajo reproducible en C++ para reCamera 2002 (SG200X) como una habilidad de agente. Tras la instalación, tu agente de programación puede generar un espacio de trabajo de demostración, preparar modelos, compilar binarios RISC-V de forma cruzada, ejecutar pruebas básicas en el equipo anfitrión, empaquetar artefactos, desplegar mediante SSH y recopilar evidencias.

La habilidad se basa en la configuración: `demo.json` describe lo que debe hacer la demostración, cada etapa es un comando y las etapas sin conexión deben superarse antes de utilizar un dispositivo.

:::note
Esta habilidad está destinada a **reCamera 2002 con el SoC SG200X** (SO >= 0.2.4). **No** es para reCamera Pro / RV1126B / RKNN. Para reCamera Pro, utiliza la [habilidad para reCamera Pro](/es/recamera_pro_development_cpp_skill/).
:::

## Qué puede hacer la habilidad

- **Generar un espacio de trabajo de demostración** a partir de `demo.json`: estructura de directorios, scripts de compilación y código inicial
- **Obtener o convertir modelos**: modelos alojados por Seeed u ONNX → `.cvimodel` con TPU-MLIR
- **Compilar de forma cruzada** demostraciones C/C++ para RISC-V con la cadena de herramientas Xuantie y el SDK SG200X
- **Ejecutar pruebas básicas en el equipo anfitrión** sin un dispositivo, para detectar errores de lógica antes del despliegue
- **Empaquetar** artefactos deterministas con hashes para una entrega reproducible
- **Desplegar mediante SSH**, sondear el dispositivo y diagnosticar fallos
- **Iniciar un visor en directo** con vídeo H.264 por UDP, superposiciones de detección y ajuste de parámetros
- **Capturar evidencias** y evaluar los resultados frente a una referencia

## Entorno compatible

| Elemento | Configuración compatible |
| --- | --- |
| Dispositivo | Seeed reCamera 2002 (SG200X), SO >= 0.2.4 |
| SoC | SG200X |
| Arquitectura de destino | riscv64 Linux |
| Formato del modelo | `.cvimodel` (TPU-MLIR / CVI) |
| Equipo anfitrión | Linux x86_64 (macOS para validación en el equipo anfitrión; Windows mediante WSL2) |
| Agentes compatibles | Claude Code, Codex, Gemini CLI |
| No compatible | reCamera Pro / RV1126B / RKNN |

## Instalar la habilidad

<AgentSkillsInstaller skill="recamera-2002" />

Tras la instalación, conserva el nombre `recamera-2002-cpp-dev` para el directorio de la habilidad. El mismo directorio puede servir a varios agentes. Si la habilidad no aparece en tu sesión actual, reinicia el agente.

## Usar la habilidad: guía de conteo de personas

Después de instalar la habilidad, no necesitas ejecutar cada script manualmente. Describe el objetivo a tu agente de programación y este seguirá el flujo de trabajo de la habilidad. A continuación se muestra una sesión real de desarrollo adicional para el conteo de personas.

### 1. Describe la tarea

Introduce lo siguiente en Claude Code / Codex:

```text
Use the recamera-2002-cpp-dev skill to implement people counting in the camera view.
```

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera-people-counter-status-en.png" alt="Starting a people counting task with the recamera-2002-cpp-dev skill" />
  <p><em>El agente gestiona automáticamente la validación, la compilación cruzada, el empaquetado, el despliegue y el visor en directo</em></p>
</div>

A partir de aquí no necesitas ejecutar ningún script manualmente. El agente sigue la habilidad desde la generación del espacio de trabajo hasta la visualización en directo del dispositivo y, después, muestra `LIVE_URL`.

### 2. Despliega y abre la página en directo

El agente ejecuta automáticamente el sondeo → la instalación → el inicio, abre el visor en el equipo anfitrión y muestra `LIVE_URL`.

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_count.png" alt="People counting count" />
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_result.png" alt="People counting result in the reCamera Live page" />
  <p><em>reCamera Live: vista en directo, recuadros de personas, línea de conteo, panel de parámetros y registro del dispositivo</em></p>
</div>

La página muestra la vista en directo, los recuadros de personas y los conteos de entrada y salida; los cambios en la línea de conteo y la ROI se aplican inmediatamente.

### 3. Itera

Continúa la conversación:

```text
Move the counting line up and shrink the ROI to the lower half of the frame.
```

```text
Increase the track confirmation frames from 2 to 3 to reduce false counts.
```

```text
Publish the current count and in/out totals to Home Assistant over MQTT.
```

El agente modifica el proyecto, lo recompila, lo vuelve a desplegar y reutiliza el mismo flujo de verificación.

## Referencia de comandos

Aquí solo se incluyen los dos puntos de entrada más habituales. Para consultar el conjunto completo de comandos, los parámetros y las advertencias, visita el repositorio oficial:

- [README.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/README.md)
- [SKILL.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/SKILL.md)

```bash
# Create a workspace with the live transport skeleton
python3 scripts/new_demo.py --name my_live --task detection --live udp --out ~/reCamera_demo

# Deploy and open the live page
python3 scripts/launch_demo.py --demo-dir ~/reCamera_demo/my_live --host <device-ip>
```

## Flujo de trabajo de desarrollo

1. **Genera** el espacio de trabajo a partir de `demo.json`.
2. **Valida** la configuración del proyecto sin conexión.
3. **Compila** el binario RISC-V y registra la versión fijada de la cadena de herramientas.
4. **Ejecuta pruebas básicas** de la lógica en el equipo anfitrión sin un dispositivo.
5. **Empaqueta** un archivo determinista con los hashes de los artefactos.
6. **Despliega** mediante SSH y sondea el dispositivo.
7. **Captura evidencias** y evalúa el resultado frente a una referencia.

De forma predeterminada, la habilidad compila e inspecciona los artefactos localmente. La transferencia de archivos, los cambios en los servicios y la ejecución en el dispositivo solo se realizan cuando los solicitas y autorizas explícitamente.

## Solución de problemas

| Problema | Posible causa | Solución |
| --- | --- | --- |
| La habilidad no aparece en la lista | El agente no ha recargado su directorio de habilidades | Reinicia el agente y verifica la ruta de instalación indicada anteriormente |
| La compilación cruzada falla | Falta Xuantie GCC 10.2.0, el SDK SG200X o `SG200X_SDK_PATH` | Utiliza un equipo anfitrión Linux/WSL2 y vuelve a ejecutar la comprobación del entorno |
| La conversión del modelo falla | Falta TPU-MLIR o el paquete `onnx`, o el contrato del modelo es incompatible | Instala las dependencias opcionales e inspecciona primero las entradas y salidas del modelo |
| El despliegue mediante SSH falla | No se puede acceder al dispositivo o no se ha establecido la contraseña | Comprueba la conexión USB/RNDIS y establece `RECAMERA_PASSWORD` |
| El binario se ejecuta en el equipo anfitrión, pero no en el dispositivo | Arquitectura incorrecta o biblioteca C incompatible | Verifica que el ELF sea riscv64 y coincida con el sysroot de SG200X |
| La vista en directo no muestra detecciones | La sección `live` está incompleta o la detección no está implementada | Corrige la demostración antes de afirmar que funciona; informa con honestidad de `placeholder` o `degraded` |

## Recursos

- [Repositorio del kit de desarrollo en C++ para reCamera 2002](https://github.com/Seeed-Projects/recamera-2002-cpp-dev)
- [Desarrollo en reCamera con C/C++](https://wiki.seeedstudio.com/es/recamera_develop_with_c_cpp/)
- [Especificaciones de hardware de reCamera 2002](https://wiki.seeedstudio.com/es/recamera_2002_series_hardware_and_specs/)
- [Habilidad de desarrollo para reCamera Pro](https://wiki.seeedstudio.com/es/recamera_pro_development_cpp_skill/)

## Preguntas y respuestas

### ¿Puedo usar esta habilidad con reCamera Pro?

No. Esta habilidad está destinada únicamente a **reCamera 2002 (SG200X)**. Para reCamera Pro (RV1126B / RKNN), utiliza la [habilidad de desarrollo para reCamera Pro](/es/recamera_pro_development_cpp_skill/).

### ¿Cómo exporto los registros para solucionar problemas?

Si falla el despliegue o la vista en directo, recopila los registros de la demostración en el equipo anfitrión y los registros del dispositivo en un archivo:

```bash
# On the host: pack the demo workspace logs and evidence
cd ~/reCamera_demo/my_live
tar -czf recamera-2002-host-logs.tar.gz logs/ evidence/ 2>/dev/null || true

# Collect device-side logs over SSH
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; tar -czf /tmp/recamera-2002-device-logs.tar.gz -C /var/log . /tmp/dmesg.log 2>/dev/null" || true
scp recamera@<device-ip>:/tmp/recamera-2002-device-logs.tar.gz .
```

Envía los archivos junto con una descripción del problema, el modelo de hardware y la versión del SO de reCamera a **techsupport@seeed.io**.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos niveles de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
