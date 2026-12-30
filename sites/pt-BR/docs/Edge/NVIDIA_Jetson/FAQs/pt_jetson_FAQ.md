---
description: As perguntas frequentes de uso do Jetson cobrem problemas comuns, como espaço eMMC insuficiente no reComputer, e fornecem etapas práticas de solução de problemas para os produtos da série Jetson.
title: Perguntas frequentes sobre o uso do Jetson
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Jetson_FAQ
last_update:
  date: 07/15/2026
  author: Seraphina
createdAt: '2025-04-11'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/pt-br/Jetson_FAQ/
---


Este documento contém todas as perguntas frequentes relacionadas aos produtos da série Jetson. Ele será muito útil caso você encontre algum problema ao usar o Jetson.

#### P1: Solução de problemas de instalação

Para obter detalhes, clique [aqui](/pt-br/Troubleshooting_Installation)

#### P2: O espaço restante na eMMC do reComputer recebido é de apenas cerca de 2 GB. Como resolver o problema de espaço insuficiente?

Para obter detalhes, clique [aqui](/pt-br/solution_of_insufficient_space)

#### P3: Como resolver o problema de compatibilidade entre o reComputer e a câmera VEYE?

Para obter detalhes, clique [aqui](/pt-br/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera)

#### P4: Como resolver o problema de compatibilidade entre a câmera IMX477 e a placa de suporte A603?

Para obter detalhes, clique [aqui](/pt-br/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board)

#### P5: Como obter o registro do sistema do reComputer J30/J40?

Para obter detalhes, clique [aqui](/pt-br/get_the_system_log_of_recomputer_j30_and_j40)

#### P6: Erros comuns durante a gravação do Jetson.

Para obter detalhes, clique [aqui](/pt-br/usb_timeout_during_flash)

#### P7: Não consigo usar a porta USB-A ou a porta Ethernet, ou não há imagem via HDMI após a gravação do dispositivo.
**R:** Verifique a integridade dos arquivos (por exemplo, fornecemos as somas de verificação SHA256). Para algumas placas de suporte (especialmente as da série A60X), certifique-se de que o patch do driver foi copiado/aplicado com sucesso ao diretório **Linux_for_tegra**. Há arquivos que exigem permissão de **sudo** e, ao copiar diretórios, certifique-se de incluir o parâmetro **-r** no comando.

#### P8: Meu sistema travou/não consegue inicializar/apresenta tela preta/perdeu os drivers de periféricos após a execução dos comandos "sudo apt-get update && sudo apt-get upgrade".
**R:** Esses problemas podem ser resumidos na pergunta **"Por que não posso atualizar o sistema com apt upgrade em placas de suporte personalizadas?"** A resposta curta é: **não** execute o comando apt upgrade em placas de suporte **personalizadas/de terceiros**. Além disso, evite executar scripts que incluam comandos apt upgrade ou usar ferramentas gráficas de atualização no Ubuntu. Os pacotes Debian do servidor não levam em conta o projeto específico de nossas placas personalizadas, e forçar a atualização pode causar incompatibilidades que inutilizem o dispositivo. Esse processo é compatível apenas com o kit de desenvolvimento oficial. Para resolver esses problemas, siga nosso guia para gravar novamente o JetPack.

#### P9: Como posso atualizar os pacotes de software se não posso executar apt upgrade? Haverá riscos de segurança se eu não atualizar o software?

Para obter detalhes, clique [aqui](/pt-br/upgrade_software_packages_for_jetson)

<!-- #### P10: Como usar o método OTA (atualização sem fio) para atualizar a versão do sistema do dispositivo Jetson.

Para obter detalhes, clique [aqui](/pt-br/updating_jetpack_with_ota) -->

#### P11: Quais modificações a Seeed faz no BSP Jetson da NVIDIA?

Para obter detalhes, clique [aqui](/pt-br/differences_of_l4t_between_seeed_and_nvidia)

#### P12: Como habilitar a interface SPI no Jetson-nano?
Para obter detalhes, clique [aqui](/pt-br/enable_spi_interface_on_jetsonnano)

#### P13: Por que, às vezes, após concluir o processo de gravação no Jetson, o sistema não consegue inicializar a partir do SSD?
Esse problema ocorre atualmente ao gravar o JetPack 5 e foi documentado oficialmente pela NVIDIA. Para consultar a solução, clique [aqui.](/pt-br/issue_of_jetpack5_failing_to_boot_from_certain_ssd)

#### P14: Como compilar o projeto de código-fonte do BSP Jetson da Seeed?
Para obter detalhes, clique [aqui](/pt-br/how_to_build_the_source_code_project_for_seeed_jetson_bsp)

#### P15: Por que o comando `apt upgrade` não pode ser executado no reComputer/reServer?
Os kernels e drivers do **reComputer/reServer** são personalizados. Se o comando `apt upgrade` for executado, alguns pacotes relacionados ao kernel e aos drivers poderão ser substituídos por recursos oficiais da NVIDIA, o que pode causar problemas de compatibilidade de software. <mark>Portanto, não execute `apt upgrade` em nenhuma plataforma Jetson de terceiros.</mark>

Você pode consultar as instruções a seguir para bloquear as fontes APT relevantes. Dessa forma, se apt upgrade for executado acidentalmente, o impacto será minimizado:
```bash
sudo apt-mark hold <package-name>

### For example: 
sudo apt-mark hold nvidia-l4t-core
```

#### P16: Se o reComputer/reServer não tiver o módulo de driver `.ko` necessário, como posso compilar um driver utilizável?

Para obter detalhes, clique [aqui](/pt-br/how_to_build_the_ko_module_for_seeed_jetson)

#### P17：Como posso montar uma unidade externa formatada em exFAT no Jetson (JetPack 6)?

Primeiro, instale as dependências:
```
sudo apt install build-essential autoconf automake libtool pkg-config
sudo apt install git libfuse-dev
```

Em seguida, clone e compile o driver exFAT a partir do código-fonte:
```
git clone https://github.com/relan/exfat
cd exfat
autoreconf --install
./configure
make
sudo make install
```

Em seguida, monte manualmente o disco em um diretório local:
```
lsblk   # Check the device name of your external hard drive

sudo mkdir /media/seeed/tmp-exfat   # Create a mount point
sudo mount.exfat /dev/sda3 /media/seeed/tmp-exfat/
```

Isso monta a unidade externa formatada em exFAT em `/media/seeed/tmp-exfat/` para que ela possa ser acessada normalmente no Jetson.

#### P18：Como criptografar o disco do Jetson antes de gravar a imagem?

Para obter detalhes, clique [aqui](/pt-br/how_to_encrypt_the_disk_for_jetson)

#### P19：Como estabelecer comunicação entre o Jetson e dispositivos EtherCAT?

Para obter detalhes, clique [aqui](/pt-br/how_to_establish_the_ethercat_on_jetson)

#### P20： Não modifiquei nada relacionado ao kernel do Jetson, mas, durante a inicialização, o Jetson informou um erro relacionado ao UUID e entrou no terminal de recuperação.

Solução para esse problema: clique [aqui](/pt-br/deal_the_issue_of_UUID)

#### P21: Como usar a câmera IMX219 em dispositivos NVIDIA Jetson?

Para obter detalhes, clique [aqui](/pt-br/how_to_use_camera_imx219)

#### P22: Quais mudanças o JetPack 7.2 traz para o desempenho de inferência do Jetson AGX Orin?

Para obter detalhes, clique [aqui](/pt-br/jetpack72_deep_dive)

#### P23: Como restaurar módulos Wi-Fi como Intel AX210/AX200 ou Realtek RTL8852BE após atualizar para o JetPack 7.2?

Para obter detalhes, clique [aqui](/pt-br/jetpack72_ax210_ax200_wifi_setup_guide)

#### P24: Quais modelos de IA posso implantar no meu dispositivo Jetson e como?

Para obter detalhes, clique [aqui](/pt-br/ai_robotics_deploy_ai_models_on_jetson)

#### P25: Por que determinados dispositivos reComputer/reServer com JetPack 5.1.3 podem deixar de inicializar após inicializações repetidas e como posso corrigir isso?

Para obter detalhes, clique [aqui](/pt-br/jetpack5_uefi_boot_failure_fix)

#### P26: Onde posso encontrar alterações recentes no código-fonte do BSP Jetson da Seeed?

Consulte o [Registro de alterações do BSP Jetson da Seeed](/pt-br/seeed_jetson_bsp_changelog) para ver alterações recentes, placas afetadas, versões do L4T e referências de commits. Filtre por período e navegue por 10 entradas por página.

## Suporte técnico

Obrigado por escolher nossos produtos! Estamos **aqui** para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
