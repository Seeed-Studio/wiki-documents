---
description: Conecte a reCamera Pro ao Frigate
title: Conectar a reCamera Pro ao Frigate
keywords:
  - IA de borda
  - reCamera
  - Frigate
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: yylin
createdAt: 2026-10-22T00:00:00.000Z
updatedAt: '2026-10-23'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_frigate/
---

# Integrar a reCamera Pro ao Frigate

O Frigate é uma plataforma de NVR e análise de vídeo de código aberto que pode receber fluxos de vídeo RTSP padrão para detecção de objetos, gravação e alertas. A reCamera Pro pode transmitir um fluxo RTSP diretamente pela interface web, portanto, integrá-la ao Frigate exige apenas duas etapas: ativar a transmissão RTSP na reCamera Pro e adicionar esse fluxo como uma câmera no Frigate.

:::tip
Este guia se aplica à **reCamera Pro**. A série reCamera 2002 usa um método de conexão diferente; consulte a documentação de conexão da reCamera 2002.
:::

A integração completa consiste em duas etapas:

1. Ativar o fluxo RTSP na interface web da reCamera Pro;
2. Adicionar esse fluxo RTSP como uma câmera na interface web do Frigate.

## Pré-requisitos

- Um dispositivo reCamera Pro ligado e conectado à sua rede local, com o endereço IP conhecido (este guia usa `192.168.3.207` como exemplo).
- As credenciais de acesso à interface web do dispositivo (nome de usuário padrão `admin`; a senha é aquela definida no dispositivo, `recamera.1` neste guia).
- Um host na mesma rede local com o Frigate instalado (uma implantação com Docker é suficiente) e sua interface web acessível.
- Um computador com `ffprobe` / `ffplay` ou VLC instalado, usado para verificar o fluxo (opcional).

## Ativar a transmissão RTSP na reCamera Pro

1. Abra a interface web da reCamera Pro em um navegador, por exemplo, `https://192.168.42.1/`, e entre com o nome de usuário e a senha do dispositivo.
2. Abra **Live View** no menu de navegação à esquerda.
3. No painel de configurações à direita, selecione a aba **Stream Settings**.
4. Ative a chave **Streaming Settings**. O painel exibirá o protocolo de transmissão (**RTSP**), a **Stream URL** e as credenciais de **Authentication**. Mantenha os padrões ou ajuste-os e clique em **Apply Settings**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/pro_stream_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

5. Copie a **Stream URL** exibida no painel; esse é o endereço que o Frigate acessará. Com as configurações padrão, ela é:

```
rtsp://admin:admin@<device-ip>:554/main
```

:::note
O nome de usuário e a senha RTSP no painel Stream Settings são independentes das credenciais de acesso à interface web. Neste guia, a interface web usa `admin` / `recamera.1`, enquanto o fluxo RTSP usa `admin` / `admin`. Se você alterar as credenciais RTSP aqui, use os novos valores no Frigate.
:::

A reCamera Pro disponibiliza dois fluxos:

| Fluxo | URL | Formato padrão |
| --- | --- | --- |
| Principal | `rtsp://<user>:<password>@<device-ip>:554/main` | 3840x2160 (4K) a 30 fps, H.264, áudio G.711A |
| Secundário | `rtsp://<user>:<password>@<device-ip>:554/sub` | 640x480, H.265 |

Para o Frigate, o fluxo principal é a escolha adequada: use-o tanto para detecção quanto para gravação. Verifique-o em um computador antes de configurar o Frigate:

```bash
# Inspect codec / resolution / frame rate
ffprobe -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"

# Play it directly
ffplay  -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"
```

Você deverá ver um fluxo de vídeo `h264`, `3840x2160`, a 30 fps, além de uma faixa de áudio `pcm_alaw`.

## Adicionar a câmera na interface do Frigate

1. Abra a interface web do Frigate e entre. Se ainda não houver câmeras configuradas, o painel exibirá "No Cameras Configured"; clique em **Add Camera** para abrir o assistente. Você também pode acessá-lo em **Settings → Global configuration → Camera management** e clicar em **Add New Camera**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_no_camera.png" alt="reCamera Pro Development Skill workflow" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_management.png" alt="reCamera Pro Development Skill workflow" /></div>

2. No assistente "Add Camera", insira um nome para a câmera e o IP do dispositivo. Em **Stream Detection Method**, escolha **Manual selection**, defina **Camera Brand** como **Other** e cole a URL do fluxo principal da reCamera Pro (incluindo as credenciais RTSP) em **Custom Stream URL**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_add_camera_rtsp.png" alt="reCamera Pro Development Skill workflow" /></div>

3. Clique em **Continue**. O Frigate se conecta ao endereço e testa o fluxo. Se o teste for bem-sucedido, ele exibirá um quadro junto com a resolução, a taxa de quadros, o codec e o áudio (3840x2160, 30 FPS, h264, pcm_alaw); confirme e clique em **Continue** novamente.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_test_ok.png" alt="reCamera Pro Development Skill workflow" /></div>

4. Na página de configuração do fluxo, ative as funções necessárias para esse fluxo: ative **detect** (detecção de objetos) e **record** (gravação). Deixe **audio** desativado (consulte a observação abaixo). Em seguida, clique em **Next**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_roles.png" alt="reCamera Pro Development Skill workflow" /></div>

5. A etapa final valida o fluxo antes de salvá-lo. Ela informa a largura de banda estimada (cerca de 3,4 GB por hora para o fluxo principal em 4K) e dois avisos que você pode confirmar sem problemas:
   - *O codec de áudio AAC é necessário para oferecer suporte a áudio nas gravações*: o fluxo principal da Pro transmite áudio G.711A (`pcm_alaw`), que o Frigate não consegue armazenar nas gravações. Como a função **audio** está desativada, as gravações simplesmente não contêm som; nada mais é afetado.
   - *Uma resolução de 3840x2160 pode aumentar o uso de recursos*: isso é esperado para um fluxo 4K. A detecção é executada em um quadro reduzido para 1280x720 (veja abaixo), e a decodificação acelerada por hardware mantém moderada a carga do host.

   Quando o status indicar **Connected**, clique em **Save New Camera**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_validate.png" alt="reCamera Pro Development Skill workflow" /></div>

6. Após salvar, a câmera aparece na lista de gerenciamento de câmeras com o estado definido como **On**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_saved.png" alt="reCamera Pro Development Skill workflow" /></div>

7. Volte ao painel para ver a transmissão ao vivo da reCamera Pro; o Frigate agora executa a detecção de objetos e a gravação nesse fluxo.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_live_view.png" alt="reCamera Pro Development Skill workflow" /></div>

### Opcional: ajustar os parâmetros de detecção

Em **Settings → Camera configuration → `<camera name>` → Object detection**, você pode ajustar a resolução e a taxa de quadros da detecção. A Pro transmite em 4K, mas a detecção não precisa da resolução máxima: manter os padrões de 1280x720 a 5 fps proporciona uma detecção estável na maioria das cenas, mantendo baixo o uso de CPU / GPU do host.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_detect_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

:::tip
Se o host tiver dificuldades para decodificar o vídeo 4K, reduza a resolução do fluxo principal na interface web da reCamera Pro (Live View → Basic Settings) ou adicione o fluxo secundário (`rtsp://<user>:<password>@<device-ip>:554/sub`) como uma segunda entrada dedicada à função **detect**, mantendo o fluxo principal para **record**.
:::

As etapas acima na interface equivalem a escrever o seguinte em `config.yaml`, que usuários familiarizados com o arquivo de configuração podem editar diretamente:

```yaml
go2rtc:
  streams:
    recamera_pro:
      - rtsp://admin:admin@192.168.3.207:554/main

cameras:
  recamera_pro:
    enabled: true
    ffmpeg:
      inputs:
        - path: rtsp://admin:admin@192.168.3.207:554/main
          roles:
            - detect
            - record
    detect:
      width: 1280
      height: 720
```

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
