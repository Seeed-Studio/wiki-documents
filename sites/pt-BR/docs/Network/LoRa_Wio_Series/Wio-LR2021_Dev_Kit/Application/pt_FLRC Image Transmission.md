---
description: Envie imagens de câmera entre dois Wio-LR2021 Dev Kits via FLRC a 913,76 MHz, execute modelos de detecção facial, gestos e hidrômetros no transmissor e visualize o resultado em um navegador.
title: Demonstração de transmissão de imagens via FLRC com o Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - LR2021
  - FLRC
  - transmissão de imagens
  - câmera
  - detector facial
  - reconhecimento de gestos
  - hidrômetro
  - ESP32-S3
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_flrc_image_transmission_demo
sku: 100038329
type: project
sidebar_position: 1
last_update:
  date: 11/19/2026
  author: David Du
createdAt: '2026-11-19'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/pt-br/wio_lr2021_dev_kit_flrc_image_transmission_demo/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Demonstração de transmissão de imagens via FLRC com o Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

<div className="table-center">
  <table align="center">
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Wio-LR2021-Dev-Kit-p-7040.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  Adquira agora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
  </table>
</div>

## Introdução

Dois Wio-LR2021 Dev Kits são suficientes para criar um enlace de câmera sem fio completo. Um kit captura um quadro de `320 × 240`, executa um pequeno detector no **ESP32-S3**, desenha o resultado e comprime o quadro como JPEG. Ele envia o JPEG via **FLRC** a 2,6 Mbps. O segundo kit remonta a imagem na PSRAM e a disponibiliza em uma página web. Um celular ou notebook se conecta ao ponto de acesso do receptor e acompanha o enlace em um navegador, sem precisar instalar um aplicativo. O resultado é uma sequência de imagens estáticas, não uma transmissão de vídeo.

A demonstração tem quatro versões de firmware para o transmissor. Três executam um modelo: **detecção facial**, **reconhecimento de gestos das mãos** e **leitura de hidrômetro**. A quarta envia a imagem da câmera sem inferência e estabelece a referência de desempenho do enlace. Você grava uma versão por vez, de modo que o mesmo hardware transmissor pode demonstrar qualquer um dos quatro modos.

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/flrc_demo_summary.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note
A versão facial é um **detector facial**, não um sistema de reconhecimento facial. Ela encontra um rosto e desenha uma caixa ao redor dele. Ela não identifica quem é a pessoa e não é adequada para autenticação.
:::

### O que você vai construir

- Um **transmissor** que captura uma imagem, executa um modelo Swift-YOLO, desenha caixas e rótulos e envia o JPEG anotado via FLRC.
- Um **receptor** que remonta a imagem, verifica-a e publica o quadro completo mais recente via Wi-Fi.
- Uma **visualização no navegador** em `192.168.4.1` que mostra a imagem, a contagem de imagens completas e a taxa de quadros atual.

## Como funciona

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/flrc_demo_architecture.png" style={{width:1000, height:'auto'}} alt="Block diagram of the FLRC camera link: camera, ESP32-S3 inference and JPEG, LR2021 transmitter, FLRC burst, LR2021 receiver, PSRAM reassembly, SoftAP and browser"/>
</div>

### Fluxo do transmissor

O transmissor executa todo o processamento em uma única placa:

1. A câmera **GC2145** no Media HAT captura um quadro `320 × 240 RGB565`.
2. O **ESP32-S3** redimensiona o quadro para a entrada do modelo e executa a inferência.
3. O firmware desenha cada detecção no quadro, incluindo o rótulo da classe e uma porcentagem de confiança. A versão para hidrômetro também desenha uma pontuação por dígito e uma linha `READING:`.
4. O quadro anotado é comprimido como JPEG.
5. O LR2021 divide o JPEG em fragmentos, adiciona um ID de imagem e um CRC32 e envia a imagem em uma rajada FLRC.

A câmera e o codificador JPEG são fixos nesta versão do firmware. 

### Fluxo do receptor

O receptor não executa um modelo. Ele escuta na mesma frequência FLRC e transfere os pacotes recebidos para a PSRAM usando SPI DMA. O ESP32-S3 remonta os fragmentos, verifica o tamanho e o CRC32 e publica a imagem completa mais recente. Uma imagem incompleta é descartada em vez de ser exibida em partes.

O ESP32-S3 também executa um `SoftAP` e um pequeno servidor HTTP. A página solicita o JPEG mais recente e os contadores a cada 200 ms aproximadamente, para que o navegador sempre mostre o quadro completo mais recente. Toda a inferência e o desenho ocorrem antes da transmissão; o navegador recebe um JPEG finalizado.

### Por que usar FLRC

LoRa sacrifica a taxa de dados em favor do alcance. FLRC faz o contrário: envia uma rajada curta em alta velocidade e aceita um alcance menor. A 2,6 Mbps, um JPEG de 320 × 240 leva uma fração de segundo para ser transmitido pelo rádio. É isso que torna possível uma demonstração de câmera em um rádio da classe LoRa.

O valor de 2,6 Mbps é a taxa de transmissão FLRC pelo rádio, não a taxa de quadros. Captura, inferência, codificação JPEG, transmissão e remontagem acrescentam tempo. A seção [Desempenho](#desempenho) mostra as taxas medidas no receptor nos vídeos.

## Preparação do hardware

### O que você precisa

| Item | Quantidade | Observações |
| --- | --- | --- |
| Wio-LR2021 Dev Kit | 2 | Um transmissor e um receptor |
| Media HAT com câmera GC2145 | 1 | Encaixa apenas no transmissor |
| Antena sub-GHz | 2 | Uma em cada placa, identificada como `SUB-1G` |
| Antena de 2,4 GHz | 1 | Apenas para o receptor; encaixa no conector U.FL de 2,4 GHz do ESP32-S3, não no SMA `LR-2.4G` |
| Cabo USB-C | 2 | Com suporte a dados, não apenas para carregamento |
| Fonte de alimentação USB | 2 | 5 V; uma porta de computador é suficiente |
| Celular ou notebook | 1 | Wi-Fi de 2,4 GHz |

### Etapa 1 — Instale as antenas

Rosqueie a antena sub-GHz no conector `SUB-1G` de cada placa. Aperte apenas com a mão. No receptor, conecte a antena de 2,4 GHz ao conector U.FL do ESP32-S3 identificado como `2.4G`. Deixe o SMA `LR-2.4G` vazio.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/install_antenna.jpg" style={{width:200, height:'auto'}}/>
</div>

:::caution
Transmitir com uma porta de antena aberta pode sobrecarregar o amplificador de potência. Instale a antena antes de ligar qualquer uma das placas.
:::

### Etapa 2 — Instale o HAT de câmera no transmissor

Alinhe os dois soquetes de 16 pinos do Media HAT com os conectores do transmissor, pino 1 com pino 1. Pressione uniformemente nas duas extremidades. A câmera faz parte do HAT, portanto não é necessário um cabo FPC separado.

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/connect_media_hat.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::caution
Não conecte nem remova o HAT de câmera enquanto a placa estiver ligada. Primeiro, desligue a placa e desconecte o USB-C.
:::

Deixe o receptor sem um HAT de câmera. Ele usa a antena sub-GHz, a antena de 2,4 GHz e alimentação, mas não uma câmera.

### Etapa 3 — Identifique as funções

Identifique as placas antes de gravar o firmware:

- **Transmissor:** HAT de câmera, antena sub-GHz, USB-C para alimentação e gravação.
- **Receptor:** antena sub-GHz, antena de 2,4 GHz no conector U.FL do ESP32-S3, USB-C conectado a um computador ou carregador.

As duas placas são iguais, mas os firmwares são diferentes. Uma etiqueta na parte de trás evita ter que gravar o firmware novamente mais tarde.

### Etapa 4 — Alimente as duas placas

Conecte o USB-C às duas placas. O receptor precisa de alimentação para o ponto de acesso e o servidor web; o transmissor precisa de alimentação para a câmera e o rádio. A demonstração gravada usa alimentação USB.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/power_dev_kit.jpg" style={{width:600, height:'auto'}}/>
</div>

## Preparação do software

Baixe o firmware para o **receptor**: 
 - [Firmware do receptor](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-rx-260914-1522.bin)

Baixe o firmware para o **transmissor**:
  - [Firmware de detecção facial](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-face-detection-260914-1520.bin)
  - [Firmware de detecção de gestos](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-gesture-detection-260914-1525.bin)
  - [Firmware de leitura de hidrômetro](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-digital-meter-water-260914-1523.bin)

### Grave o firmware no receptor

<Tabs groupId="flash-tool">
<TabItem value="esptool" label="esptool">

Feche qualquer terminal serial que esteja usando a porta e execute:

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-rx-260914-1522.bin
```

Substitua `<PORT>` pela porta da placa:

| Sistema | Porta |
| --- | --- |
| Windows | `COM5` ou o número no Gerenciador de Dispositivos |
| macOS | `/dev/cu.usbmodem*` |
| Linux | `/dev/ttyACM0` |

</TabItem>
<TabItem value="gui" label="ESP Flash Download Tool">

1. Abra o **ESP Flash Download Tool** e selecione **ESP32-S3**.
2. Adicione `flrc-rx-260914-1522.bin`.
3. Defina o endereço de gravação como `0x0`.
4. Selecione a porta e inicie a gravação.
5. Pressione **RESET** na placa quando a ferramenta terminar.

</TabItem>
</Tabs>

### Grave o firmware no transmissor

Repita o mesmo procedimento com uma versão do firmware do transmissor. Comece com a versão facial:

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-tx-face-detection-260914-1520.bin
```

Para mudar o modo, grave uma versão diferente do firmware do transmissor. O receptor permanece como está.

:::caution
Grave a imagem combinada em `0x0`. Não use os deslocamentos do bootloader ou do aplicativo de uma versão dividida. Não desconecte a placa enquanto a gravação estiver em andamento. A gravação substitui o firmware de fábrica.
:::

### Abra o log serial

Ambas as versões imprimem mensagens de inicialização e status a uma taxa de `115200` baud, com `8 data bits`, `no parity` e `1 stop bit`. A porta é USB CDC, portanto a taxa de baud é nominal.

- Os transmissores com IA imprimem o nome do modelo, o modo da câmera e as configurações FLRC.
- O receptor imprime o ponto de acesso, o contador de imagens e as imagens descartadas.

## Execute a demonstração

### Etapa 1 — Inicialize o receptor

Conecte o receptor ao USB-C e pressione **RESET** uma vez. Aguarde o ponto de acesso aparecer. O SSID começa com `Wio-LR2021-FLRC-RX-` e termina com quatro caracteres hexadecimais derivados do endereço MAC Wi-Fi do receptor. A senha é `12345678`.

Se a rede não aparecer, abra o log serial e procure a mensagem do ponto de acesso. Verifique se o firmware do receptor foi gravado e se a antena de 2,4 GHz está conectada ao conector U.FL do ESP32-S3. Confirme se a placa tem uma alimentação estável de 5 V.

### Etapa 2 — Conecte o dispositivo que usará o navegador

Conecte um celular ou notebook à rede `Wio-LR2021-FLRC-RX-xxxx`. Mantenha o dispositivo nessa rede; ela não precisa de acesso à internet.

Em alguns celulares, os dados móveis assumem a conexão quando o ponto de acesso não tem internet. Desative os dados móveis durante o teste ou escolha a opção que mantém a conexão Wi-Fi.

### Etapa 3 — Abra a página

Abra um navegador e acesse:

```
http://192.168.4.1
```

A página exibe um fundo preto, duas linhas de texto branco e a imagem mais recente. Não há login nem painel de controle.

### Etapa 4 — Aponte o transmissor

Ligue o transmissor e aponte a câmera para o objeto ou pessoa. A primeira imagem pode levar alguns segundos para aparecer. Para obter o melhor resultado:

- Mantenha o objeto ou a pessoa dentro do enquadramento e a uma distância adequada.
- Use iluminação uniforme. Contraluz intensa ou reflexos dificultam a visualização.

## O que você vê

### O cabeçalho da página

A página exibe dois contadores e uma taxa acima da imagem:

```
Received frames: 174 (image 23)
FPS: 2.22
```

- **Quadros recebidos** conta as imagens JPEG que o receptor concluiu.
- **imagem** é o ID da imagem atribuído pelo transmissor.
- **FPS** é a taxa de ponta a ponta medida pelo receptor.

A contagem de quadros e o ID da imagem são independentes e não precisam coincidir. Eles podem ser diferentes após uma reinicialização.

### Detecção de rosto

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/face_detect.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

A versão de detecção de rosto desenha uma caixa magenta ao redor do rosto detectado e uma barra de identificação com `face` e uma porcentagem de confiança. A barra fica no canto superior esquerdo da caixa. A página não gira os quadros; monte a câmera na orientação em que deseja visualizar a imagem.

O detector não identifica a pessoa. Duas pessoas diferentes recebem a mesma identificação `face`.

### Reconhecimento de gestos

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/gesture_meter_recognition.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

A versão de reconhecimento de gestos desenha uma caixa ao redor da mão e a identifica como `paper`, `rock` ou `scissors`. Neste quadro, o modelo retornou dois candidatos sobrepostos para o mesmo punho fechado, então o transmissor desenhou duas caixas e duas identificações. O firmware não combina candidatos duplicados. O candidato com a maior pontuação é o melhor.

Mostre uma mão de cada vez e mantenha os dedos dentro do enquadramento. Evite um fundo com muitos elementos. O modelo foi treinado para os três gestos, não para posições arbitrárias da mão.

### Leitura de hidrômetro

A versão de leitura de hidrômetro desenha uma caixa ao redor de cada dígito e exibe uma pontuação acima dela. Ela adiciona uma linha amarela `READING:` na parte inferior da imagem. A leitura é formada pelos dígitos detectados. Ela pode mudar de um quadro para outro quando o hidrômetro está inclinado ou os dígitos estão parcialmente ocultos.

Esta é uma ferramenta auxiliar de leitura, não um leitor de hidrômetro certificado. Confira a leitura no hidrômetro antes de usá-la em qualquer processo de faturamento ou geração de relatórios.

### Referência da câmera sem processamento

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/raw_camera.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

A versão sem processamento envia a imagem da câmera sem inferência. É o modo mais rápido da demonstração e a melhor maneira de verificar a conexão antes de adicionar um modelo. O vídeo mostra uma imagem invertida; o receptor exibe o JPEG como ele chega e não o gira. Monte a câmera na posição correta para visualizar a imagem na orientação correta.

## Desempenho

Essas taxas foram obtidas na página do receptor nos vídeos de demonstração. São taxas de ponta a ponta: incluem captura, inferência, desenho, codificação JPEG, transmissão FLRC e remontagem.

| Versão do transmissor | Processamento no dispositivo | Taxa observada |
| --- | --- | --- |
| Câmera sem processamento | Captura, JPEG, FLRC | 7,6–9,9 fps, pico de `11.27` fps |
| Detecção de rosto | Modelo 96 × 96, desenho, JPEG, FLRC | cerca de `2.2` fps |
| Reconhecimento de gestos | Modelo 192 × 192, desenho, JPEG, FLRC | cerca de `0.9` fps |
| Leitura de hidrômetro | Modelo 192 × 192, desenho, JPEG, FLRC | cerca de `0.8` fps |

Nesta demonstração, a versão sem processamento representa o limite máximo do fluxo de processamento, não uma taxa garantida. As versões com IA são mais lentas porque o modelo é executado em cada quadro. Os modelos 192 × 192 também levam mais tempo que o modelo de rosto 96 × 96. A taxa FLRC de 2,6 Mbps não é a taxa de quadros; o tamanho da imagem e o processamento de cada quadro são os fatores predominantes.

## Recursos

### Firmware

- 🗃️ [**Conjunto de firmware da demonstração de imagens FLRC do Wio-LR2021 Dev Kit**](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/FLRC_Image_Demo_Firmware_Set.zip)

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
