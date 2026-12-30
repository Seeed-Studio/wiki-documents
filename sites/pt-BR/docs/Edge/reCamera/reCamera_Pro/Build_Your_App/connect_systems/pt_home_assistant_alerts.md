---
description: Integre a reCamera Pro ao Home Assistant para enviar uma mensagem e uma captura da câmera quando um som específico for detectado, usando MQTT.
title: 'Home Assistant: Alerta com foto acionado por som'
keywords:
  - reCamera
  - reCamera Pro
  - Home Assistant
  - MQTT
  - Detecção de som
  - IA na borda
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_HA_Voice_Capture/reCamera-PRO_Voice_Capture.gif
slug: /recamera_pro_ha_sound_alert
sku: 10003420
sidebar_position: 4
sidebar_label: 'Home Assistant: Alertas com foto acionados por som'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_ha_sound_alert/
createdAt: '2026-07-28'
updatedAt: '2026-12-03'
---

# Integração da reCamera Pro com o Home Assistant: alerta com foto acionado por som

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" /></div>

## Introdução

Este wiki explica como integrar a reCamera Pro ao Home Assistant (HA) para enviar automaticamente uma mensagem personalizada e uma captura atual da câmera ao painel do Home Assistant quando um som específico for detectado. Usando o protocolo MQTT para comunicação bidirecional, quando a reCamera Pro detecta um som especificado (por exemplo, "help") com um nível de confiança acima de um limite, ela envia automaticamente uma mensagem de alerta e uma imagem ao vivo para o HA.
<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_HA_Voice_Capture/reCamera-PRO_Voice_Capture.gif" /></div>

## Preparação do hardware

- Um host executando o Home Assistant (compatível com implantação via Docker, HA OS ou venv)
- Um dispositivo reCamera Pro

<table align="center">
 <tr>
  <th>reCamera Pro</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Compre agora 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>

## Instalação do complemento reCamera no HA

Adicionaremos um complemento reCamera ao Home Assistant para exibir mensagens e imagens da reCamera Pro no HA. Há dois métodos de instalação disponíveis: script de instalação automática (recomendado) e instalação manual.

### Método 1: Script de instalação automática (recomendado)

Baixe o [script install.py](https://drive.google.com/file/d/1nFBHJNkOUPqcAAUCYw43IhGhDWIYNhUX/view?usp=drive_link), execute-o e informe o diretório de configuração do HA para concluir toda a instalação automaticamente.

```bash
# Download install.py (includes all files, no additional downloads needed)
python3 install.py

# Or specify the configuration directory directly (non-interactive)
python3 install.py /home/zsz/HA/config
```

O script executará automaticamente as seguintes ações:
1. Copiar o código de integração para `custom_components/recamera_chat/`
2. Copiar os arquivos de interface para `www/recamera_chat/`
3. Adicionar as configurações de `recamera_chat` e `panel_custom` a `configuration.yaml` (criando automaticamente uma cópia de segurança do original)
4. Verificar se todos os arquivos estão nos locais corretos

:::tip
O script é compatível com Linux / Windows / macOS e funciona com todos os métodos de implantação, incluindo Docker, HA OS e venv.
:::

Após a instalação, vá para a [Etapa 4: Reiniciar o Home Assistant](#etapa-4-reiniciar-home-assistant).

### Método 2: Instalação manual

#### Etapa 1: Baixar o pacote de implantação

Baixe o pacote de implantação [recamera_chat.zip](https://drive.google.com/file/d/1UgukqGPetQhh_klJBN13dTUfxcCZCAMY/view?usp=drive_link) e extraia-o. A estrutura do diretório extraído é a seguinte:

```
recamera_chat/
└── custom_components/
    └── recamera_chat/
        └── __init__.py
        └── const.py
        └── manifest.json
        └── services.yaml
└── www/
    └── recamera_chat/
        └── panel.js
        └── panel.html
└── configuration_snippet.yaml
```

#### Etapa 2: Copiar os arquivos para o diretório de configuração do HA

Copie as pastas `custom_components` e `www` para o diretório de configuração do Home Assistant.

:::note
A localização do diretório de configuração do HA depende do método de instalação:
- **HA OS**: Acessível via Samba ou SSH em `/config`
- **Docker**: O diretório de configuração montado (por exemplo, `/home/zsz/HA/config`)
- **venv**: Seu diretório de instalação do HA
:::

:::danger
`www/` e `custom_components/` são **diretórios no mesmo nível** e ambos devem ser colocados diretamente no diretório raiz de configuração. Não coloque `www/` dentro de `custom_components/`, caso contrário, a barra lateral não será exibida.
:::

**Exemplo de implantação com Docker:**

```bash
# Assuming the HA configuration directory is /home/zsz/HA/config
cd /home/zsz/HA/config

# Copy the integration files
cp -r recamera_chat/custom_components/recamera_chat custom_components/

# Copy the frontend files
cp -r recamera_chat/www/recamera_chat www/
```

A estrutura de diretórios após a cópia:

```
/config/
└── custom_components/
    └── recamera_chat/
        └── __init__.py
        └── const.py
        └── manifest.json
        └── services.yaml
└── www/
    └── recamera_chat/
        └── panel.js
        └── panel.html
        └── images/          # Images are automatically saved here
└── configuration.yaml
```

#### Etapa 3: Editar configuration.yaml

Adicione a seguinte configuração ao arquivo `configuration.yaml` do HA:

```yaml
# ===== reCamera Chat (MQTT Bidirectional Chat) =====
recamera_chat:
  broker: 127.0.0.1       # MQTT broker address (127.0.0.1 if HA and broker are on the same host)
  port: 1883              # MQTT broker port
  # username: youruser    # Uncomment and fill in if authentication is required
  # password: yourpass
  topic_in: recamera/chat/to_ha       # reCamera publishes to this topic -> HA receives
  topic_out: recamera/chat/to_camera  # HA panel sends -> reCamera subscribes to this topic
  message_field: ""       # Leave empty = auto-extract message/text/payload/msg/content
  max_history: 200        # Maximum number of message history entries

panel_custom:
  - name: recamera-chat
    sidebar_title: reCamera
    sidebar_icon: mdi:camera
    url_path: recamera-chat
    module_url: /local/recamera_chat/panel.js?v=13
    require_admin: false
```

:::warning
O número da versão em `module_url` (por exemplo, `?v=13`) deve corresponder ao número da versão no arquivo `panel.js`. Se os números das versões não corresponderem, o navegador poderá carregar um cache antigo, impedindo a exibição do painel.
:::

#### Etapa 4: Reiniciar o Home Assistant

Reinicie o HA para aplicar a configuração:

- Interface web: Settings -> System -> ícone de energia (canto superior direito) -> Restart
- Linha de comando (Docker): `docker restart homeassistant`

#### Etapa 5: Verificar a implantação

1. Após a conclusão da reinicialização, a aba **reCamera** (com um ícone de câmera) deverá aparecer na barra lateral do HA.
2. Clique nela para ver a interface de conversa, com o status **Connected** no canto superior direito.
3. Digite um texto na caixa de entrada e pressione Enter ou clique no botão **Send**.
4. A reCamera inscrita em `recamera/chat/to_camera` deverá receber a mensagem.

:::warning
Se a aba reCamera não aparecer na barra lateral após a reinicialização, siga esta ordem para solucionar o problema:
1. Verifique se `www/recamera_chat/panel.js` está localizado no diretório `www/` na raiz de configuração (não em `custom_components/www/`)
2. Verifique se `configuration.yaml` contém o bloco de configuração `panel_custom`
3. Verifique se o número da versão `?v=13` em `panel.js` corresponde ao número da versão em `module_url` no arquivo `configuration.yaml`
4. Pressione Ctrl+F5 para forçar a atualização do navegador e limpar o cache
:::

## Configuração da reCamera Pro

Como este exemplo exige que a câmera tire fotos, primeiro é necessário interromper o processo principal da reCamera Pro para liberar os recursos da câmera. Execute o seguinte comando:

```bash
pkill -x rkipc
```

Após interromper o processo principal, baixe o programa Python: [Programa da reCamera](https://drive.google.com/file/d/1hQZNFvYzIFAPasy6_DWrxtMavjDmzrV_/view?usp=drive_link)

### Modificar os parâmetros de configuração do programa

Após baixar o programa, é necessário modificar os seguintes parâmetros para que ele seja executado corretamente:

```python
# ===================== MQTT Configuration =====================

MQTT_HOST = "192.168.6.215"         # MQTT Broker Address
MQTT_PORT = 1883                    # MQTT Broker Port
TARGET_SOUND = "help"               # Name of the sound to detect
CONFIDENCE_THRESHOLD = 94.0         # Trigger threshold, unit: percentage
MQTT_MESSAGE = "Someone is calling for help!!"  # Message to send when triggered
```

- **MQTT_HOST**: Endereço do broker MQTT, informe o endereço IP do seu host HA
- **MQTT_PORT**: Porta do broker MQTT, informe 1883
- **TARGET_SOUND**: Nome do som a detectar, informe `"help"`
- **CONFIDENCE_THRESHOLD**: Limite de acionamento, unidade: porcentagem, informe `94.0`. Mensagens e imagens só serão enviadas se a confiança exceder esse valor.
- **MQTT_MESSAGE**: Mensagem a ser enviada quando houver acionamento; você pode informar o conteúdo que deseja exibir no painel do HA.

### Enviar o código para a reCamera Pro e executá-lo

1. Envie o código modificado para a reCamera Pro usando o seguinte comando:

```bash
scp voice_capture.py root@<device_IP>:/userdata
```

2. Execute o seguinte comando para executar o código:

```bash
python3 ./voice_capture.py
```

## Resultados esperados

1. Após iniciar o programa de detecção de som, a reCamera Pro monitora continuamente os sons do ambiente.
2. Quando o som especificado (por exemplo, "help") é detectado com um nível de confiança acima do limite, ela captura automaticamente a cena atual.
3. Ela envia uma mensagem de alerta personalizada e uma imagem ao Home Assistant via MQTT.
4. O painel reCamera na barra lateral do HA exibe a mensagem e a imagem recebidas.

## Solução de problemas

| Problema | Possível causa | Solução |
| --- | --- | --- |
| Aba reCamera ausente na barra lateral do HA | Caminho de arquivo incorreto ou configuração não aplicada | Verifique o caminho `www/recamera_chat/panel.js` e a configuração em `configuration.yaml` |
| O painel mostra "Disconnected" | Falha na conexão MQTT | Verifique se o endereço e a porta do broker MQTT estão corretos |
| Detecção de som não responde | Microfone não conectado ou permissões insuficientes | Confirme se o microfone USB está conectado e verifique o dispositivo de áudio na reCamera Pro |
| Imagem não exibida | Recurso da câmera ocupado | Confirme se `pkill -x rkipc` foi executado para liberar a câmera |

## Recursos

- [Página do produto reCamera Pro](https://www.seeedstudio.com/reCamera-Pro-2GB.html)
- [Documentação oficial do Home Assistant](https://www.home-assistant.io/)
- [Pacote de implantação do reCamera Chat](https://drive.google.com/file/d/1UgukqGPetQhh_klJBN13dTUfxcCZCAMY/view?usp=drive_link)
- [Programa de detecção de som da reCamera](https://drive.google.com/file/d/1hQZNFvYzIFAPasy6_DWrxtMavjDmzrV_/view?usp=drive_link)
- [Script de instalação automática](https://drive.google.com/file/d/1nFBHJNkOUPqcAAUCYw43IhGhDWIYNhUX/view?usp=drive_link)

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes níveis de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>