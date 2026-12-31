---
description: Tutorial de cartão SD para a série Wio Tracker L2. Inclui formatação, geração e instalação de mapas
title: Usar cartão SD para mapas
keywords:
  - Meshtastic
  - Wio Tracker L2
  - MUI
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /l2_sd_card
sku: 100029766
sidebar_position: 1
last_update:
  date: 3/13/2026
  author: Michelle Huang
createdAt: '2025-06-17'
updatedAt: '2026-11-12'
url: https://wiki.seeedstudio.com/pt-br/l2_sd_card/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Os mapas offline permitem que o **Wio Tracker L2** exiba blocos de mapa localmente, sem conexão com a Internet. Isso é útil ao operar em áreas remotas ou locais com cobertura de rede limitada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={600} height="auto" /></p>

## Pré-requisitos

Prepare os seguintes itens antes de começar.

### Hardware

- Wio Tracker L2
- Cartão microSD (capacidade: **8 GB–32 GB**, sistema de arquivos: **FAT32**)
- Computador
- Leitor de cartão microSD

### Software

- Firmware Meshtastic
- Pacote de mapas offline

:::tip

Se o MUI ainda não estiver instalado no seu dispositivo, conclua primeiro a instalação do firmware.

:::

## Prepare o cartão microSD

### Etapa 1. Formate o cartão microSD

[Clique aqui](https://www.sdcard.org/downloads/formatter/) para baixar o formatador:

Após instalar o software:

1. Insira o cartão microSD no leitor de cartões.
2. Abra o **SD Memory Card Formatter**.
3. Selecione seu cartão microSD.
4. Escolha `Quick format`
5. Clique em **Format**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardFormat.png" alt="pir" width={400} height="auto" /></p>

O cartão está pronto para armazenar mapas offline.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FormatSucceed.png" alt="pir" width={400} height="auto" /></p>

:::warning

A formatação apaga permanentemente todos os dados do cartão microSD. Faça backup dos arquivos importantes antes de continuar.

:::

### Etapa 2. Baixe os mapas offline

Verifique a versão do firmware Meshtastic no seu Wio Tracker L2 antes de baixar um mapa.

| Firmware | Blocos PNG em pastas | Arquivo PMTiles com blocos PNG |
| --- | --- | --- |
| 2.8.1 | Compatível | Use pastas PNG. Um usuário do L2 relatou que o PMTiles não carregou. |
| 2.8.3 | Compatível | Compatível |

Para **PMTiles** na versão 2.8.3, use um arquivo que contenha blocos raster PNG. O MUI não consegue exibir blocos JPEG ou vetoriais. Use o mesmo nome para a pasta e o arquivo, por exemplo, `maps/OSM/OSM.pmtiles`. Copie o arquivo diretamente para essa pasta e avance para a Etapa 4.

Para **pastas PNG**, escolha um ou mais estilos de mapa nos [pacotes de mapas do Meshtastic](https://github.com/meshtastic/device-ui/tree/master/maps) e baixe os arquivos ZIP correspondentes.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Downloadmap.png" alt="pir" width={400} height="auto" /></p>

### Etapa 3. Extraia os arquivos ZIP

Extraia cada arquivo ZIP diretamente na **raiz do cartão microSD**. Mantenha a estrutura de pastas intacta. Cada ZIP já contém a pasta `maps` em letras minúsculas e uma subpasta para seu estilo.

Se o cartão já tiver uma pasta `maps`, mescle o conteúdo para que todos os estilos fiquem lado a lado. Extrair um ZIP dentro de `maps` cria um nível adicional (`maps/maps/`) que impede o MUI de encontrar os estilos.

### Etapa 4. Verifique as pastas de mapas

Verifique se cada estilo baixado aparece diretamente em `maps`. Por exemplo, `osm.zip` é extraído para `maps/openstreetmap/`. Mantenha os nomes das pastas conforme fornecidos.

Com os quatro estilos instalados, o cartão deve ter a seguinte estrutura de pastas.

```text
microSD/
└── maps/
    ├── atlas/
    ├── dark-matter-brown/
    ├── openstreetmap/
    └── positron/
```

Ejete o cartão microSD com segurança e insira-o no seu Wio Tracker L2. No MUI, mantenha pressionado o botão **Map** para ver os estilos disponíveis.
