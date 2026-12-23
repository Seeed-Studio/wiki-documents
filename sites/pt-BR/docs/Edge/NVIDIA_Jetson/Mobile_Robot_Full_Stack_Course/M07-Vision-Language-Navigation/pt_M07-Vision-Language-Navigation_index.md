---
title: "M7 Navegação por Visão e Linguagem: do LightNav a uma demonstração no Jetson"
description: "Curso full-stack de robótica móvel: M7 Navegação por Visão e Linguagem: do LightNav a uma demonstração no Jetson"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_vision_language_navigation_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M7 Navegação por Visão e Linguagem: do LightNav a uma demonstração no Jetson

> Localize a geladeira no cômodo e pare ao lado dela.

Aprenda como a linguagem e as observações da câmera se transformam em um trajeto local e, em seguida, execute um modelo LightNav-0 real na GPU com um chassi DM-H65 no MuJoCo em um AGX Orin. Acompanhe uma tarefa desde os conceitos de VLN até a interpretação do algoritmo e a execução de uma demonstração na web.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav refrigerator navigation demo" /></div>

*O chassi observa o cômodo, segue os trajetos previstos e se aproxima da geladeira.*

## Capítulos

| Capítulo | Pergunta principal | Resultado |
| --- | --- | --- |
| [7.1 Introdução à Navegação por Visão e Linguagem](/pt-br/jetson_mobile_robot_vln_fundamentals) | Como linguagem, observações, ações e feedback formam uma tarefa de navegação? | Análise da instrução e critérios de avaliação |
| [7.2 Entendendo o LightNav-0](/pt-br/jetson_mobile_robot_semantic_grounding_learned_vln) | Como SlowFast, APOS/OPOS e RVQ produzem dez pontos de passagem? | Uma explicação de uma previsão |
| [7.3 Executando a demonstração de navegação do LightNav no Jetson](/pt-br/jetson_mobile_robot_navigation_prediction_closed_loop_control) | Como iniciar os serviços, abrir a página e executar uma instrução? | Uma sessão de demonstração gravada |

Comece pelos conceitos, prossiga com o algoritmo e depois execute a demonstração preparada. ROS 2, SLAM e Nav2 não são pré-requisitos de instalação para este exercício no MuJoCo. Os três capítulos, o guia de laboratório, a leitura avançada e o ponto de entrada do código estão disponíveis em inglês e chinês. Os registros históricos mantêm seu idioma original.

## Código e prática

- **Código:** Comece por [code/README.md](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) para conhecer a estrutura do pacote, as versões fixadas, as verificações e as ferramentas de preparação.
- **Dispositivo preparado:** Siga [7.3](/pt-br/jetson_mobile_robot_navigation_prediction_closed_loop_control) e o [Guia de laboratório, Rota A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device), verificando o estado atual antes de reutilizar os serviços.
- **Novo dispositivo:** Siga a [Rota B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device) para preparar o código-fonte em versões fixadas, dois ambientes, o modelo, a cena e o pacote CAD externo.
- **Seu próprio chassi:** Use os [materiais para chassi personalizado](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md) para inspecionar os componentes e criar uma visualização independente antes da adaptação do backend.
- **Sem hardware:** Assista à demonstração e analise os [registros reais arquivados](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md).
- **Mais detalhes sobre o algoritmo:** Consulte a [Leitura avançada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md).

## Progresso e resultados experimentais

**Materiais do curso:** Os capítulos em inglês e chinês, os guias de prática complementares, o código e uma gravação da demonstração em execução estão organizados aqui.

**Implementação verificada:** As evidências existentes mostram inferência real do LightNav na GPU e movimento contínuo do chassi em simulação. A demonstração usa cinemática simplificada de acionamento diferencial, rastreamento geométrico com antecipação e verificações rápidas de colisão. Ela registra separadamente os trajetos originais do modelo, as correções locais limitadas e as trajetórias reais. A dinâmica física dos pneus e das rodas livres e a calibração da frenagem estão fora do escopo desta demonstração.

**Caso da geladeira:** O vídeo fornecido está identificado como acelerado em 3× e mostra 17 previsões, a aproximação do eletrodoméstico e a parada do modelo. Trata-se de uma tarefa personalizada sem avaliação independente de sucesso registrada. Portanto, o final do vídeo é uma observação do comportamento, não uma taxa de sucesso medida.

**Amostra arquivada:** O registro anterior do batente de porta tem cinco previsões e termina com a rejeição de um trajeto inseguro, com o critério estrito de sucesso não atendido. Ele é distinto tanto do vídeo da geladeira quanto de uma execução separada com falha na tarefa da geladeira e oito previsões.

**Materiais externos:** Os pesos, os pacotes wheel para ARM e o pacote CAD do instrutor devem ser obtidos separadamente. O pacote CAD não tem uma URL pública para download, portanto, a reprodução em um novo dispositivo depende do acesso fornecido pelo instrutor. Consulte o [Guia de laboratório](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) e as [somas de verificação](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/SHA256SUMS.txt).

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
