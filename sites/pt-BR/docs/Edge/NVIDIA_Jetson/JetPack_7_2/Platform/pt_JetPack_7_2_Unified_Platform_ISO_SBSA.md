---
description: Guia reservado para a plataforma unificada Orin e Thor do JetPack 7.2, fluxo de trabalho de instalação via ISO e considerações sobre a arquitetura SBSA.
title: Configuração de ISO unificada e SBSA no Jetson JetPack 7.2
keywords:
  - JetPack 7.2
  - unified ISO
  - SBSA
  - Jetson Orin
  - Jetson Thor
slug: /jetpack_7_2_unified_platform_iso_sbsa
last_update:
  date: 07/31/2026
  author: Dayu
createdAt: '2026-07-31'
updatedAt: '2026-07-31'
url: https://wiki.seeedstudio.com/pt-br/jetpack_7_2_unified_platform_iso_sbsa/
---

# Plataforma Unificada JetPack 7.2, ISO e SBSA

:::info Conteúdo planejado
Esta página está reservada para um guia validado pela Seeed sobre a arquitetura da plataforma unificada JetPack 7.2. Ele explicará quais fluxos de trabalho de instalação e BSP se aplicam ao Jetson Orin, quais se aplicam ao Jetson Thor e onde as duas famílias de plataformas diferem intencionalmente.
:::

O guia planejado abordará:

- o caminho de instalação unificado via ISO introduzido com o Jetson Linux 39.2;
- diferenças de instalação, recuperação, armazenamento e provisionamento entre Orin e Thor;
- comportamento SBSA e considerações de portabilidade de software no Jetson Thor;
- quando usar um fluxo de trabalho de kit de desenvolvimento NVIDIA versus um BSP de produto Seeed;
- pontos de validação antes de implantar um aplicativo comum em Orin e Thor.

Até que a validação seja concluída, use as páginas de gravação específicas de produto do JetPack 7.2 no [resource hub](/pt-br/jetpack_7_2_resource_hub/).
