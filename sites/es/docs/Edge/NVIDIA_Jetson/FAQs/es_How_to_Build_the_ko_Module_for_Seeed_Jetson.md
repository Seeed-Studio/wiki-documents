---
description: Compile un módulo de controlador .ko en el BSP de Seeed Jetson con JetPack 6.2, con pasos de compilación, notas de carga y un ejemplo de USB a serie PL2303.
title: Cómo compilar el módulo del controlador para el BSP de Jetson de Seeed
keywords:
  - jetson
  - jetpack
  - L4T
image: https://files.seeedstudio.com/wiki/reComputer/nvidia-jetpack-6-0-stack.webp
slug: /how_to_build_the_ko_module_for_seeed_jetson
last_update:
  date: 09/24/2025
  author: Dayu
createdAt: '2025-09-26'
updatedAt: '2025-11-14'
url: https://wiki.seeedstudio.com/es/how_to_build_the_ko_module_for_seeed_jetson/
---


**Cuando el módulo de controlador `.ko` necesario no está disponible en reComputer/reServer, puedes compilarlo en Jetson y cargarlo. Esta wiki muestra los pasos específicos y las notas importantes, utilizando JetPack 6.2 como ejemplo.**

:::note Controladores de cámara aún no compatibles con Seeed
Para una cámara que aún no sea compatible con el BSP de Seeed, recomendamos clonar el [repositorio del BSP Linux_for_Tegra de Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra) desde GitHub y seguir sus instrucciones para preparar el entorno de compilación del BSP en un PC anfitrión. Selecciona la rama o etiqueta que corresponda a tu placa y a la versión instalada de JetPack/L4T, integra el controlador de la cámara y compílalo en ese entorno BSP. Después, implementa los módulos de controlador resultantes y los cambios necesarios en el árbol de dispositivos en Jetson.

No recomendamos compilar estos controladores de cámara directamente en el sistema Jetson en ejecución mediante el procedimiento de módulos independientes que se describe a continuación. Los controladores de cámara pueden depender de componentes de cámara de NVIDIA, de la configuración del kernel y de los ajustes del árbol de dispositivos, que deben coincidir con el BSP de destino; el siguiente ejemplo de `pl2303` para USB a serie no constituye un flujo de trabajo completo de integración de controladores de cámara.
:::

## 1. Preparar el espacio de trabajo

Este artículo utiliza **L4T 36.4.3**, que corresponde al BSP de **JetPack 6.2**, como ejemplo para mostrar cómo compilar el módulo de controlador .ko para `pl2303` (un controlador relacionado con USB a serie) en **reComputer/reServer**.

:::tip
Este tutorial descarga el código fuente en Jetson y compila los módulos `.ko` del kernel.
:::


Primero, descarga el código fuente del BSP desde el sitio web oficial de NVIDIA según tu versión de L4T.

Si no estás seguro de la relación entre las versiones de L4T y las de JetPack, puedes consultar este enlace:
https://developer.nvidia.com/embedded/jetpack-archive.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/L4T-jetpack.png
" alt="Información de versión de L4T y JetPack en la preparación del espacio de trabajo BSP de Jetson"/></div>

Busca la versión específica de **L4T (Linux for Tegra)** que deseas compilar, por ejemplo:
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/google_L4T.jpg" alt="Resultados de búsqueda de Google para la descarga del código fuente BSP L4T de Jetson"/></div>

<!-- Después de acceder al sitio web, descarga y prepara el sistema de archivos raíz de ejemplo, el BSP oficial de NVIDIA y la cadena de herramientas utilizada para la compilación cruzada, como se muestra a continuación.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-BSP-rootfs-toolchain.png" alt="Enlaces de descarga de BSP, rootfs y toolchain en el espacio de trabajo de Jetson"/></div> -->

Descarga el código fuente del BSP correspondiente desde el sitio web de NVIDIA:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-src.png" alt="Página de descarga del código fuente del módulo de controladores Seeed Jetson BSP"/>
</div>

Coloca el archivo comprimido del código fuente del BSP descargado en tu directorio de trabajo y, a continuación, ejecuta los siguientes comandos en la terminal para extraerlo por completo:
```python
# First extract the main file
tar -xjf public_sources.tbz2

# Enter the extracted directory
cd Linux_for_Tegra/source

# Recursively extract all .tbz2, .tar.bz2, .tar.gz, .tgz, .tar.xz files
find . -type f \( -name "*.tbz2" -o -name "*.tar.bz2" -o -name "*.tar.gz" -o -name "*.tgz" -o -name "*.tar.xz" \) -exec bash -c '
    dir=$(dirname "$1")
    filename=$(basename "$1")
    cd "$dir"
    if [[ "$filename" == *.tbz2 || "$filename" == *.tar.bz2 ]]; then
        tar -xjf "$filename"
    elif [[ "$filename" == *.tar.gz || "$filename" == *.tgz ]]; then
        tar -xzf "$filename"
    elif [[ "$filename" == *.tar.xz ]]; then
        tar -xJf "$filename"
    fi
    cd - > /dev/null
' _ {} \;
```


Después de extraer todos los archivos comprimidos, ve a `Linux_for_Tegra/source` y localiza la ruta del código fuente del controlador mediante palabras clave:
```python
sudo find . -type f -name "*<keyword>*"

# For exmaple:
sudo find . -type f -name "*pl2303*"
```
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/path-pl2303.png" alt="Ruta de terminal que lista el directorio del módulo de kernel pl2303"/>
</div>

Crea un nuevo espacio de trabajo para la compilación. Según la ruta del código fuente mostrada en la terminal, copia el código fuente del controlador en este espacio de trabajo.

A continuación, dentro del espacio de trabajo, crea un `Makefile` para la compilación con el siguiente contenido:
```cpp
obj-m   += pl2303.o
all:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules
clean:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean
```
Aquí, `pl2303.o` debe sustituirse por el nombre correspondiente del controlador que deseas compilar.

El espacio de trabajo tendrá un aspecto similar al de la siguiente figura y contendrá tanto el archivo fuente como el `Makefile`:
<div align="center">
<img width ="500" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/wkspace-ko.png" alt="Listado del directorio del espacio de trabajo con módulos de kernel .ko compilados"/>
</div>

Antes de compilar, debes crear un enlace simbólico:
```python
# Remove existing redundant directory if it exists
sudo rm -r /lib/modules/$(uname -r)/build

# Create symbolic link
sudo ln -s /usr/src/linux-headers-$(uname -r)-ubuntu22.04_aarch64/3rdparty/canonical/linux-jammy/kernel-source /lib/modules/$(uname -r)/build
```

Después de crear el enlace simbólico, ejecuta el siguiente comando en tu espacio de trabajo para compilar y obtener el módulo de controlador `.ko `:
```bash
make
```

Después de la compilación, el archivo `.ko` se generará en el directorio actual:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/compiled-ko.png" alt="Salida de terminal que muestra el archivo del módulo de kernel .ko compilado"/>
</div>


A continuación, copia el archivo `.ko` en la ruta de destino correcta:
```bash
sudo cp pl2303.ko /lib/modules/$(uname -r)/kernel/drivers/usb/serial/
```

Para los módulos de controlador `.ko` compilados, el prefijo de la ruta de destino es siempre `/lib/modules/$(uname -r)/kernel/`. El sufijo depende del tipo de módulo de controlador y puede deducirse de la ruta relativa del código fuente, lo que proporciona la ruta de destino completa: 
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/mark_path.png" alt="Ruta del módulo del kernel resaltada para crear un enlace simbólico"/>
</div>


Después de copiarlo en la ruta de destino, carga el módulo de controlador `.ko`:
```python
sudo depmod -a
sudo modprobe pl2303
```

Una vez cargado correctamente, puedes ejecutar `modinfo <driver_name>` para verificarlo:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/modinfo-pl.png" alt="salida del comando modinfo para el módulo del kernel pl2303"/>
</div>




## Recursos

- [Código fuente de L4T de Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
