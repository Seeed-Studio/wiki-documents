---
description: Guía rápida y simplificada
title: Solicitud de incorporación rápida
keywords:
  - Comunidad
  - Proyectos
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /quick_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2024-08-27'
updatedAt: '2024-09-01'
url: https://wiki.seeedstudio.com/es/quick_pull_request/
---

### ¡Gracias por considerar contribuir a nuestros archivos de seeed-studio!

Este proceso de contribución simplificado permite enviar archivos rápidamente mediante una solicitud de incorporación, sin necesidad de desplegar sitios web localmente. Si deseas comprobar los cambios o la página añadida localmente, haz clic [aquí](/es/full_steps_pull_request).


## Código TODO EN UNO

Imagina que solo añades archivos Markdown e imágenes:

1. Visita el [repositorio de GitHub de la plataforma Wiki de Seeed Studio](https://github.com/Seeed-Studio/wiki-documents/tree/docusaurus-version) y crea tu propia bifurcación (`fork`) del repositorio 'wiki-documents'.

2. Copia todo el código de una vez y ejecuta los comandos (recuerda sustituir `{your repo}` por tu repositorio bifurcado):

:::tip
Por ejemplo, si mi nombre de usuario de GitHub es `MatthewJeffson`, mi primer comando es: `git clone --no-checkout --depth 1 https://github.com/MatthewJeffson/wiki-documents.git`
:::

```bash
git clone --no-checkout --depth 1 https://github.com/YOUR_GITHUB_USERNAME/wiki-documents.git
cd wiki-documents
git sparse-checkout init --cone
git sparse-checkout set sites/en Contributor_Files
git switch docusaurus-version
git pull origin docusaurus-version
```

Aparecerá una carpeta llamada "wiki-documents" en tu PC.

2. Guarda todos los archivos (los archivos Markdown y las imágenes) en la carpeta "Contributor_Files":

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>

3. Sube todos los archivos a GitHub ejecutando estos comandos:

```
git add .
git commit -m "Add new document"
git push origin docusaurus-version
```

4. Haz clic en "Pull Request" en tu repositorio y habrás terminado.

<strong><font color={'8DC215'} size={"5"}>¡Listo!</font></strong>

## Introducción PASO A PASO con comprobación automática

A continuación se explica el proceso anterior y se presentan los comandos de comprobación automática.

1. Primero, clona el repositorio con el siguiente comando:

   ```
   git clone --no-checkout --depth 1 https://github.com/Seeed-Studio/wiki-documents.git
   ```

   Aquí utilizamos dos opciones:
   - `--no-checkout`: Clona el repositorio sin extraer ningún archivo, obteniendo únicamente los metadatos del repositorio. Esto acelera el proceso de clonación.
   - `--depth 1`: Clona únicamente la confirmación más reciente de los archivos y metadatos, sin obtener todo el historial. Esto reduce aún más la cantidad de datos descargados.

2. Después de clonar, accede al directorio del repositorio:

   ```
   cd wiki-documents
   ```

3. A continuación, activa la función de extracción selectiva de Git:

   ```
   git sparse-checkout init --cone
   ```

   La extracción selectiva permite extraer solo un subconjunto de archivos del repositorio, en lugar del repositorio completo. La opción `--cone` activa el modo de cono, que admite una coincidencia de rutas más flexible.

4. Después, configura las reglas de extracción selectiva:

   ```
   git sparse-checkout set sites/en Contributor_Files
   ```

   Este comando extrae el directorio del sitio Wiki en inglés (`sites/en/`), incluidos sus archivos de documentación y `sidebars.js`, así como el directorio `Contributor_Files/` del nivel raíz, utilizado para guardar los nuevos archivos de contribución.

5. Después de configurar las reglas de extracción selectiva, asegúrate de cambiar a la rama `docusaurus-version`:

   ```
   git switch docusaurus-version
   ```

   Este paso es necesario porque la documentación se desarrolla y mantiene en esta rama.

6. Después de cambiar a la rama de destino, descarga los archivos y directorios configurados:

   ```
   git pull origin docusaurus-version
   ```

   Este comando descarga la versión más reciente de `sites/en/` y `Contributor_Files/` desde la rama `docusaurus-version` del repositorio remoto.

7. Ahora, los colaboradores pueden colocar los nuevos archivos Markdown y sus imágenes relacionadas en la carpeta `Contributor_Files` del nivel raíz. Este flujo de contribución rápida no requiere modificar `sidebars.js` ni colocar archivos directamente en `sites/en/docs/`.

8. Después de añadir nuevos documentos, utiliza la herramienta Lint Markdown para comprobar la sintaxis de los nuevos archivos:

   ```
   npm install -g @lint-md/cli
   npx @lint-md/cli Contributor_Files/new-file.md
   ```

   Si hay errores de sintaxis o incumplimientos de las convenciones en los nuevos archivos, Lint Markdown mostrará avisos. Los colaboradores pueden realizar modificaciones según los avisos hasta que no aparezcan mensajes de error.

9. Si los colaboradores desean corregir automáticamente algunos errores de sintaxis comunes, pueden utilizar la opción `--fix`:

   ```
   npx @lint-md/cli Contributor_Files/new-file.md --fix
   ```

   Este comando corregirá automáticamente algunos problemas de formato comunes, como la falta de espacios entre texto chino e inglés, el uso incorrecto de puntos suspensivos, etc.

10. Por último, después de completar todas las modificaciones, los colaboradores pueden confirmar los cambios y subirlos al repositorio remoto:

    ```
    git add .
    git commit -m "Add new document"
    git push origin docusaurus-version
    ```

    Con esto, el nuevo documento se habrá añadido correctamente a la rama `docusaurus-version` del repositorio remoto.

Al utilizar la herramienta Lint Markdown en los pasos 8 y 9, podemos garantizar que los documentos recién añadidos cumplan las convenciones, lo que mejora la calidad y la coherencia generales de la documentación.

Este proceso de contribución simplificado, junto con el uso de la extracción selectiva y Lint Markdown, optimiza el flujo de trabajo de los colaboradores y lo hace más eficiente y fácil de usar.
