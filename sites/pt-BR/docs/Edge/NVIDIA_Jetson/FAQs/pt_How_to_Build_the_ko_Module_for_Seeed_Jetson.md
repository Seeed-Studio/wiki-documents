---
description: Compile um módulo de driver .ko no BSP Seeed Jetson usando o JetPack 6.2, com etapas de compilação, notas de carregamento e um exemplo de USB para serial PL2303.
title: Como compilar o módulo de driver para o BSP Jetson da Seeed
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
url: https://wiki.seeedstudio.com/pt-br/how_to_build_the_ko_module_for_seeed_jetson/
---


**Quando o módulo de driver `.ko` necessário não estiver disponível no reComputer/reServer, você poderá compilá-lo no Jetson e carregá-lo. Este wiki demonstra as etapas específicas e observações importantes, usando o JetPack 6.2 como exemplo.**

:::note Drivers de câmera ainda não compatíveis com a Seeed
Para uma câmera que ainda não seja compatível com o BSP da Seeed, recomendamos clonar o [repositório BSP Linux_for_Tegra da Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra) do GitHub e seguir suas instruções para preparar o ambiente de compilação do BSP em um computador host. Selecione a ramificação ou tag correspondente à sua placa e à versão instalada do JetPack/L4T, integre o driver da câmera e compile-o nesse ambiente BSP. Em seguida, implante os módulos de driver resultantes e quaisquer alterações necessárias na árvore de dispositivos no Jetson.

Não recomendamos compilar esses drivers de câmera diretamente no sistema Jetson em execução usando o procedimento de módulo independente abaixo. Os drivers de câmera podem depender de componentes de câmera da NVIDIA, configurações do kernel e da árvore de dispositivos que devem corresponder ao BSP de destino; o exemplo de USB para serial `pl2303` a seguir não é um fluxo de trabalho completo de integração de driver de câmera.
:::

## 1. Preparar o espaço de trabalho

Este artigo usa o **L4T 36.4.3**, que corresponde ao BSP **JetPack 6.2**, como exemplo para mostrar como compilar o módulo de driver .ko para `pl2303` (um driver relacionado à conversão de USB para serial) no **reComputer/reServer**.

:::tip
Este tutorial baixa o código-fonte no Jetson e compila os módulos de kernel `.ko`.
:::


Primeiro, baixe o código-fonte do BSP no site oficial da NVIDIA de acordo com sua versão do L4T.

Se você não tiver certeza sobre a relação entre as versões do L4T e do JetPack, consulte este link:
https://developer.nvidia.com/embedded/jetpack-archive.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/L4T-jetpack.png
" alt="Informações de versão do L4T e JetPack na preparação do espaço de trabalho BSP do Jetson"/></div>

Pesquise a versão específica do **L4T (Linux for Tegra)** que deseja compilar, por exemplo:
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/google_L4T.jpg" alt="Resultados da pesquisa do Google para o download do código-fonte BSP L4T do Jetson"/></div>

<!-- Após acessar a página, baixe e prepare o sistema de arquivos raiz de exemplo, o BSP oficial da NVIDIA e o conjunto de ferramentas usado para compilação cruzada, conforme mostrado abaixo.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-BSP-rootfs-toolchain.png" alt="Links de download de BSP, rootfs e toolchain no workspace do Jetson"/></div> -->

Baixe o código-fonte do BSP correspondente no site da NVIDIA:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-src.png" alt="Página de download do código-fonte do módulo de driver Seeed Jetson BSP"/>
</div>

Coloque o arquivo compactado do código-fonte do BSP baixado no seu diretório de trabalho e execute os seguintes comandos no terminal para extraí-lo completamente:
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


Após extrair todos os arquivos compactados, acesse `Linux_for_Tegra/source` e localize o caminho do código-fonte do driver usando palavras-chave:
```python
sudo find . -type f -name "*<keyword>*"

# For exmaple:
sudo find . -type f -name "*pl2303*"
```
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/path-pl2303.png" alt="Caminho do terminal listando o diretório do módulo de kernel pl2303"/>
</div>

Crie um novo espaço de trabalho para compilação. De acordo com o caminho do código-fonte exibido no terminal, copie o código-fonte do driver para esse espaço de trabalho.

Em seguida, dentro do espaço de trabalho, crie um `Makefile` para compilação com o seguinte conteúdo:
```cpp
obj-m   += pl2303.o
all:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules
clean:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean
```
Aqui, `pl2303.o` deve ser substituído pelo nome correspondente do driver que você deseja compilar.

O espaço de trabalho será semelhante à figura abaixo, contendo o arquivo-fonte e o `Makefile`:
<div align="center">
<img width ="500" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/wkspace-ko.png" alt="Listagem do diretório do espaço de trabalho com módulos de kernel .ko compilados"/>
</div>

Antes de compilar, você precisa criar um link simbólico:
```python
# Remove existing redundant directory if it exists
sudo rm -r /lib/modules/$(uname -r)/build

# Create symbolic link
sudo ln -s /usr/src/linux-headers-$(uname -r)-ubuntu22.04_aarch64/3rdparty/canonical/linux-jammy/kernel-source /lib/modules/$(uname -r)/build
```

Após criar o link simbólico, execute o seguinte comando no seu espaço de trabalho para compilar e obter o módulo de driver `.ko `:
```bash
make
```

Após a compilação, o arquivo `.ko` será gerado no diretório atual:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/compiled-ko.png" alt="Saída do terminal mostrando o arquivo do módulo de kernel .ko compilado"/>
</div>


Em seguida, copie o arquivo `.ko` para o caminho de destino correto:
```bash
sudo cp pl2303.ko /lib/modules/$(uname -r)/kernel/drivers/usb/serial/
```

Para módulos de driver `.ko` compilados, o prefixo do caminho de destino é sempre `/lib/modules/$(uname -r)/kernel/`. O sufixo depende do tipo de módulo de driver e pode ser deduzido do caminho relativo do código-fonte, fornecendo o caminho de destino completo: 
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/mark_path.png" alt="Caminho do módulo do kernel destacado para criação de link simbólico"/>
</div>


Após copiar para o caminho de destino, carregue o módulo de driver `.ko`:
```python
sudo depmod -a
sudo modprobe pl2303
```

Após o carregamento bem-sucedido, você pode executar `modinfo <driver_name>` para verificar:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/modinfo-pl.png" alt="saída do comando modinfo para o módulo de kernel pl2303"/>
</div>




## Recursos

- [Código-fonte do L4T da Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra)

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
