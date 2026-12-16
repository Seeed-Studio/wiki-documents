---
title: "7.3 Executando a demonstração de navegação LightNav no Jetson"
description: "Curso completo de robótica móvel: 7.3 Executando a demonstração de navegação LightNav no Jetson"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_navigation_prediction_closed_loop_control
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 7.3 Executando a demonstração de navegação LightNav no Jetson

[Inglês](/pt-br/jetson_mobile_robot_navigation_prediction_closed_loop_control)

Os capítulos anteriores explicaram como o LightNav gera trajetórias a partir de imagens e de uma instrução. Aqui você executará a simulação do chassi em um AGX Orin já preparado, solicitará que ele encontre uma geladeira e observará as previsões, o movimento e as novas imagens da câmera sendo atualizados em um ciclo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav chassis navigation demo" /></div>

*Figura 7.3-1. O chassi observa a sala, prevê trajetórias e se move em resposta a uma instrução em linguagem natural.*

Este capítulo pressupõe que o projeto, os pesos do modelo, os dois ambientes Python, a cena e os recursos do chassi estejam prontos. Para a primeira instalação, siga o [Guia de laboratório, Rota B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device). Para usar seu próprio CAD, consulte os [materiais para chassi personalizado](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md). Os comandos abaixo usam os recursos padrão do projeto existente.

## 7.3.1 Verificar e iniciar os serviços no Jetson

Conecte-se por SSH e execute no **terminal do Jetson**:

```bash
cd /home/seeed/workspace/LightNav-0
bash scripts/jetson_lightnav.sh status
python3 scripts/jetson_sim_demo.py status
```

O serviço do modelo na porta 8050 executa a inferência na GPU. A demonstração na porta 8091 disponibiliza a simulação e a interface web. Reutilize um modelo que esteja pronto. Antes de usar uma demonstração existente, confirme que ninguém mais está controlando-a.

**Inicie apenas os serviços que não estiverem em execução.** Se o modelo estiver parado:

```bash
bash scripts/jetson_lightnav.sh start
bash scripts/jetson_lightnav.sh status
```

Aguarde até que o modelo esteja pronto. Se a demonstração estiver parada, inicie-a e verifique seu estado:

```bash
python3 scripts/jetson_sim_demo.py start --host 127.0.0.1 --port 8091
curl -fsS http://127.0.0.1:8091/api/health
```

Os valores esperados são `ok=true`, `model_ready=true`, os campos de simulação `physics_alive=true` e `render_alive=true`, e `frame_age_s` abaixo de 1. Verifique novamente após alguns segundos: o tempo de simulação e a contagem de quadros devem avançar. Um ID de processo retornado, por si só, não confirma que o serviço está pronto.

Esses comandos usam os caminhos dos recursos da implantação original. Se você preparou os recursos do curso em outro local, forneça os argumentos de configuração indicados no [Guia de laboratório, Rota A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device). Se um arquivo estiver ausente, verifique o caminho do recurso antes de reinstalar qualquer coisa.

## 7.3.2 Abrir a demonstração web no seu computador

Execute os comandos a seguir **no seu próprio computador**. Substitua `YOUR_JETSON_IP` e, se necessário, o nome de usuário SSH. Use dois terminais para duas conexões independentes.

Terminal 1:

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18091:127.0.0.1:8091 "$JETSON_HOST"
```

Terminal 2:

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18092:127.0.0.1:8091 "$JETSON_HOST"
```

Mantenha os dois terminais abertos e acesse **http://127.0.0.1:18091/**.

Nesse endereço, a página usa a porta 18091 para vídeo e a 18092 para controle, portanto, ambos os túneis são necessários. É normal que um túnel permaneça aguardando sem exibir mais mensagens. Se uma porta estiver ocupada, verifique os túneis locais existentes. O backend do Jetson se conecta à porta 8050 do modelo; o navegador não precisa de um túnel separado para o modelo.

## 7.3.3 Iniciar a navegação com uma instrução

Confirme que as visualizações em primeira e terceira pessoa estão sendo atualizadas e que o modelo está pronto. Digite:

> Localize a geladeira na sala e pare ao lado dela.

Você também pode experimentar sua própria instrução. Clique em **Start navigation** uma vez. O sistema continua coletando imagens, solicitando previsões e seguindo trajetórias válidas sem que seja necessário clicar novamente para cada previsão.

Observe três áreas:

- **Visualizações ao vivo:** o que o robô vê no momento e se o chassi está se movendo.
- **Previsão mais recente:** a imagem capturada usada para essa decisão, a direção apontada para o alvo e a trajetória.
- **Trajetória vista de cima:** a trajetória de referência e o movimento real do robô.

Enquanto uma nova previsão é calculada, o robô pode continuar seguindo uma trajetória que ainda seja válida. Uma trajetória concluída, um resultado desatualizado ou uma verificação malsucedida faz com que o robô aguarde ou pare, e o motivo é exibido na página. Leia esse motivo antes de iniciar novamente.

**STOP** cancela a tarefa imediatamente. **RESET** retorna a simulação parada ao ponto de partida configurado. Antes de alterar a instrução ou tentar novamente, pressione STOP e confirme que o robô parou. Registre separadamente a parada pelo modelo, o cancelamento pelo usuário e a parada pela verificação da trajetória.

## 7.3.4 Encerrar a demonstração

Pressione STOP na página. Para encerrar a demonstração do seu grupo, execute no Jetson:

```bash
cd /home/seeed/workspace/LightNav-0
python3 scripts/jetson_sim_demo.py stop
```

Pressione `Ctrl+C` em cada terminal SSH local para fechar os túneis. Deixe o serviço de modelo compartilhado conforme as orientações do instrutor e use o inicializador para gerenciar o processo da sua própria demonstração.

A saída de inicialização ou o campo de saída de `status` identifica o diretório de logs. Salve a instrução, o motivo do encerramento e as observações. Consulte o [Guia de laboratório](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) para uma análise detalhada.

## 7.3.5 Solução rápida de problemas

| Sintoma | Primeira verificação |
| --- | --- |
| A página não abre | O estado da demonstração no Jetson e o túnel local da porta 18091 |
| O vídeo funciona, mas os botões não | O túnel de controle da porta 18092 e outros clientes de controle concorrentes |
| O modelo não está pronto | O estado do modelo na porta 8050; quando estiver pronto, peça ao responsável que reinicie apenas a demonstração ociosa |
| O robô aguarda ou para | O motivo exibido: parada pelo modelo, expiração da referência ou verificação de colisão |

Verifique, nessa ordem, se os serviços estão prontos, a conectividade do navegador, as respostas do modelo e o movimento real. A implantação inicial, a preparação dos recursos e outros diagnósticos estão no [Guia de laboratório completo](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md).

[7.2 Entendendo o LightNav-0](/pt-br/jetson_mobile_robot_semantic_grounding_learned_vln) · [Voltar para M7](/pt-br/jetson_mobile_robot_vision_language_navigation_overview)

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
