---
description: Uma lista de verificação pré-implantação para a reCamera Pro — verifique a alimentação, a rede, a hora, o armazenamento, o modelo de IA e o comportamento após a reinicialização antes de colocar o dispositivo em campo.
title: Lista de verificação pré-implantação
keywords:
  - reCamera
  - reCamera Pro
  - implantação
  - lista de verificação
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_deploy_checklist
sku: 10003420
sidebar_position: 1
sidebar_label: 'Preparar um dispositivo para implantação'
last_update:
  date: 12/28/2026
  author: Rick
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_deploy_checklist/
createdAt: '2026-09-21'
updatedAt: '2026-12-10'
---

# Lista de verificação pré-implantação

Execute esta lista de verificação **na bancada, antes de montar a reCamera Pro em seu local definitivo**. Cada item tem um critério concreto de aprovação — se um item falhar, corrija-o primeiro (consulte os guias vinculados) ou colete os logs e entre em contato com o suporte. Um dispositivo que passar nas seis verificações pode ser implantado sem supervisão.

| # | Verificação | Critério de aprovação |
| --- | --- | --- |
| 1 | Alimentação | O dispositivo inicializa e o LED verde permanece aceso com a fonte de alimentação definitiva |
| 2 | Rede | Interface web acessível pelo endereço da LAN a partir do computador de monitoramento |
| 3 | Hora | O relógio do dispositivo corresponde à hora real e permanece correto após uma reinicialização |
| 4 | Armazenamento | Armazenamento de gravação dimensionado para o período de retenção necessário; política de disco cheio definida |
| 5 | Modelo de IA | O modelo correto é executado e detecta o alvo no ambiente real |
| 6 | Reinicialização | O dispositivo volta a funcionar automaticamente, com as configurações e a detecção intactas |

{/* TODO(verify): validate each check below on a real device in the field-installation orientation, and add measured pass/fail thresholds (e.g. minimum supply voltage, Wi-Fi signal level, retention days per GB) once tested. */}

## 1. Alimentação

- Use a fonte de alimentação de fábrica de 12 V CC (12 V, mínimo de 1 A; a fonte de fábrica é de 12 V, 3 A) ou uma fonte igualmente estável com a fiação **definitiva** — não o cabo USB da bancada.
- **Aprovado**: o LED verde permanece aceso após a inicialização e o dispositivo continua funcionando durante uma sessão completa de visualização e inferência. Consulte a seção de hardware do [guia de início rápido](/pt-br/recamera_pro_getting_started/).

## 2. Rede

- Conecte o dispositivo à rede Wi-Fi/rede de produção, reserve um endereço fixo para seu MAC no roteador (ou registre o endereço atribuído) e confirme que a interface web abre no computador que fará o monitoramento.
- Configure o acesso de forma consciente: habilite o SSH somente se necessário, revise as configurações de HTTP e altere a senha padrão.
- **Aprovado**: a interface web está acessível pelo endereço da LAN após desconectar o cabo USB. Consulte [Acessar o dispositivo por Wi-Fi](/pt-br/recamera_pro_wifi_access/) e [Rede, hora e controle de acesso](/pt-br/recamera_pro_device_info/).

## 3. Hora

- As programações de gravação e os registros de data e hora dos arquivos dependem de um relógio correto. Configure a hora do sistema (e a fonte de hora) em **Device Info → Time Settings**.
- **Aprovado**: a hora exibida corresponde à hora real e os registros de data e hora dos arquivos gravados correspondem ao diretório da data correta — inclusive após uma reinicialização.

## 4. Armazenamento

- Insira/verifique o armazenamento que será usado para as gravações e, em **Recording Settings → Storage Management**: verifique o uso do disco, defina o tamanho/cota de armazenamento disponível e escolha a política para disco cheio (sobrescrever os arquivos mais antigos ou parar).
- **Aprovado**: cota e política definidas, e uma gravação de teste aparece em **File Preview**. Consulte [Encontrar gravações e armazenamento](/pt-br/recamera_pro_storage/).

## 5. Modelo de IA

- Carregue o modelo que será executado em produção (pré-carregado ou próprio), configure suas categorias e limites de detecção, habilite a inferência e verifique se ele detecta **seu alvo real na posição de montagem definitiva** — considerando iluminação, ângulo e distância.
- **Aprovado**: o monitoramento de inferência em tempo real mostra `class_name`/`score` corretos para o alvo, com um FPS aceitável. Consulte [Configuração de inferência de IA](/pt-br/recamera_pro_ai_inference/); para modelos personalizados, consulte [Escolher uma opção de implantação de modelo](/pt-br/recamera_pro_model_path/).

## 6. Reinicialização

- Reinicie o dispositivo em **Device Info → System Settings** (ou desligue e ligue a alimentação) como teste final.
- **Aprovado**: o dispositivo inicializa sozinho e o LED verde permanece aceso, mantém a hora, a rede, a senha, as regras de gravação e o modelo em execução — e volta a detectar sem nenhuma intervenção manual.

## Antes de fechar a caixa

- [Faça backup da configuração](/pt-br/recamera_pro_backup_restore/) e guarde o arquivo exportado em segurança — essa é a maneira mais rápida de recuperação.
- Registre a versão do firmware exibida em **Device Info → System Settings** na sua lista de ativos; mantenha o guia de [atualização e recuperação de firmware](/pt-br/recamera_pro_firmware_update/) à mão.
- Anote o endereço da LAN do dispositivo, a política da conta de administrador e o local de montagem na sua documentação operacional.

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
