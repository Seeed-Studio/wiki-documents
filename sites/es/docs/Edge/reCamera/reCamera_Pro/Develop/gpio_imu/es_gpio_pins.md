---
description: Este artículo describe cómo exportar, configurar y utilizar los pines GPIO de reCamera Pro mediante la interfaz sysfs, y proporciona la fórmula para calcular el número de pin y una referencia de código Python.
title: Uso de los pines GPIO
keywords:
  - reCamera
  - reCamera Pro
  - GPIO
  - sysfs
  - Linux
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_gpio_guide
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_gpio_guide/
createdAt: '2026-08-26'
updatedAt: '2026-12-03'
---

# Guía de uso de los pines GPIO de reCamera Pro

## Introducción

Este artículo describe cómo utilizar los pines GPIO de reCamera Pro. Aprenderás a determinar el pin GPIO deseado mediante la fórmula de cálculo del número de pin, exportar y configurar la dirección y el nivel del pin mediante la interfaz sysfs, y utilizar scripts de Python para controlar las salidas GPIO o leer los niveles de entrada.

:::note
En reCamera Pro, solo hay dos GPIO de propósito general accesibles, y su voltaje de salida oscila entre 12 V y 21 V (según la entrada DC-IN), lo que no es adecuado para la mayoría de los dispositivos. Sin embargo, puedes reconfigurar los pines UART o CAN de la interfaz de expansión como GPIO de propósito general. Estos pines proporcionan un nivel estándar de 3,3 V.
:::

## Localización de los pines GPIO

Primero, consulta las siguientes imágenes para encontrar las posiciones de los pines GPIO que necesitas:

![Diagrama de la interfaz de expansión](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Expansion_CON.jpg)
![Diagrama de pines CAN](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/recamera_pro_can_gpio.jpg)

## Fórmula de cálculo del número de pin

El número de pin GPIO se calcula mediante la siguiente fórmula:

```
GPIO bank × 32 + offset within bank
```

El desplazamiento dentro del banco se calcula como: `group number × 8 + pin number within group`.

Por ejemplo, para **GPIO5_A2**:

- El número de banco es 5
- El desplazamiento dentro del banco es `0 × 8 + 2 = 2`

Por lo tanto, el número de pin es:

```
5 × 32 + 2 = 162
```

La correspondencia entre las letras y los números de banco es la siguiente:

| Letra | Número |
| ------ | ------ |
| A      | 0      |
| B      | 1      |
| C      | 2      |
| D      | 3      |
| ...    | ...    |

## Exportación de un pin GPIO

Primero, debes acceder a la terminal del dispositivo. Puedes hacerlo de cualquiera de las siguientes maneras:

1. Conéctate al dispositivo mediante SSH
2. Utiliza la función de terminal de la interfaz web

### Accede a la interfaz sysfs de GPIO

```bash
cd /sys/class/gpio
```

### Exporta el pin GPIO

```bash
echo 162 > export
```

### Configura la dirección del pin GPIO

La dirección del pin admite los dos modos siguientes:

- Salida: `out`
- Entrada: `in` (modo predeterminado)

```bash
echo out > direction
```

### Configura el nivel del pin GPIO

El nivel admite los dos estados siguientes:

- Nivel alto: `1`
- Nivel bajo: `0`

```bash
echo 1 > value
```

## Referencia de código Python

El siguiente script de Python muestra cómo controlar un pin GPIO para generar niveles altos y bajos:

```python
import os
import time

GPIO = 162  # The GPIO pin number calculated earlier

GPIO_PATH = f"/sys/class/gpio/gpio{GPIO}"

def write_file(path, value):
    with open(path, "w") as f:
        f.write(str(value))

# 1. Export the GPIO
if not os.path.exists(GPIO_PATH):
    write_file("/sys/class/gpio/export", GPIO)
    time.sleep(0.1)  # Wait for export to complete

# 2. Set to output mode (use 'in' for input mode)
write_file(f"{GPIO_PATH}/direction", "out")

# 3. Set high level
write_file(f"{GPIO_PATH}/value", 1)
time.sleep(1)

# 4. Set low level
write_file(f"{GPIO_PATH}/value", 0)
time.sleep(1)

# To read the pin level, you can use the following code:
# with open(f"/sys/class/gpio/gpio{GPIO}/value", "r") as f:
#     value = f.read().strip()
#     print(value)
```

## Recursos

- [Documentación oficial de reCamera Pro](/es/recamera_pro_getting_started/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
