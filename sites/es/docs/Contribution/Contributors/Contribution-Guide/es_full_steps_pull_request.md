---
description: Guía rápida y simplificada
title: Pasos completos para una solicitud de extracción
keywords:
  - Colaborador
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /full_steps_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2023-03-02'
updatedAt: '2025-01-23'
url: https://wiki.seeedstudio.com/es/full_steps_pull_request/
---

### ¡Gracias por considerar contribuir a nuestros archivos de seeed-studio!

Este proceso de contribución simplificado ofrece todos los pasos para enviar los archivos mediante una solicitud de extracción. Si solo quieres añadir un archivo Markdown e imágenes, puedes consultar [aquí](/es/quick_pull_request).


## Enviar los archivos al repositorio paso a paso

### Requisito previo: clonar el repositorio con `git clone` y desplegar los sitios web localmente

<strong><a href="/es/Deploy_Page_Locally"><span><font color={'8DC215'} size={"4"}>¡Haz clic aquí para desplegar el sitio web localmente y ver los cambios!</font></span></a></strong>

### 1. Actualiza la rama de tu bifurcación

<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/1.jpg" /></div>

### 2. Actualiza los archivos descargados

Usa el siguiente código para actualizar los archivos descargados.

```
git checkout docusaurus-version
git pull
```

### 3. Modifica el contenido de los archivos existentes

Los documentos originales en inglés se almacenan en `sites/en/docs/`. Los documentos traducidos se almacenan en sus respectivos directorios de idioma, incluidos `sites/zh-CN/docs/`, `sites/ja/docs/`, `sites/es/docs/` y `sites/pt-BR/docs/`. Cuando contribuyas con cambios a una página existente en inglés, edita el archivo correspondiente en `sites/en/docs/`.

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/2.jpg" /></div>

:::note
El nombre del archivo que quieres modificar suele ser la última parte de la URL (tomemos Seeed Studio XIAO ESP32C3 como ejemplo).
<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/3.jpg" /></div>
:::

#### Si vas a añadir archivos

Guarda todos los archivos añadidos (los archivos Markdown y las imágenes) en la carpeta "Contributor_Files":

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>


### 4. Comprueba los archivos modificados localmente

Una vez que hayas terminado de actualizar, puedes usar el siguiente comando para comprobar si se muestra correctamente.

```
yarn start
```

Nota: Los archivos almacenados en la carpeta `Contributor_Files/` del directorio raíz son archivos de preparación de contribuciones y no se incluyen automáticamente en el sitio web local de Docusaurus. Para obtener una vista previa de una página nueva, coloca temporalmente una copia de trabajo en la ubicación prevista dentro de `sites/en/docs/`. Elimina la copia temporal de vista previa antes de enviar el paquete de contribución en `Contributor_Files/`.

En la plataforma de edición:

![imagen4](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/4.jpg)

En la página local:

![imagen5](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/5.jpg)

### 5. Guarda y envía los cambios a tu repositorio bifurcado de GitHub


Si todo está bien, puedes usar el siguiente comando para enviar los cambios a tu repositorio bifurcado de GitHub.

```
git add "the files that you changed"
git commit -m "Update：I have updated ..."
git push
```

### 5. Envía una solicitud de extracción al repositorio de Seeed Studio

Una vez que hayas enviado los cambios a tu repositorio de GitHub, aparecerá una columna automáticamente. Haz clic en el botón "Compare & Pull Request":

![imagen6](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/6.jpg)

Muéstranos lo que has editado y haz clic en el botón "create pull request" para enviarnos la solicitud.

![imagen7](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/7.jpg)

¡Gracias por tus contribuciones!