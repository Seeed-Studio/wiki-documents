---
description: Explore os principais métodos por trás do ACT, da série π e dos modelos VLA generalistas, com tutoriais do LeRobot sobre demonstrações, treinamento e implantação.
title: Análises aprofundadas de artigos sobre IA física e reprodução prática
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - SO101
  - Braço robótico
  - IA física
  - Curso
  - Tutorial
  - SO-ARM101
  - LeRobot
  - Hugging Face
  - Braço
  - Robótica
  - Análise aprofundada de artigos
  - Implantação prática
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_getting_started
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-10-16'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/pt-br/robotics/paper_reading_getting_started/
---

import '/src/css/paper-reading-style.css';

<div className="paper-reading-page">

  <aside className="paper-reading-support" aria-label="Support the open-source project">
    <div>
      <strong>Cursos gratuitos, juntos no código aberto</strong>
      <p>Este curso é totalmente gratuito. Para incentivar nosso trabalho, dê uma estrela ao nosso braço robótico de código aberto!</p>
    </div>
    <a href="https://github.com/Seeed-Projects/reBot-DevArm/" target="_blank" rel="noopener noreferrer">⭐ Dê uma estrela no GitHub</a>
  </aside>

  <section className="paper-reading-intro" aria-labelledby="paper-reading-title">
    <span className="paper-reading-eyebrow">SEEED STUDIO · ROBÓTICA COM IA</span>
    <h1 id="paper-reading-title">Análises aprofundadas de artigos sobre IA física e reprodução prática</h1>
    <p className="paper-reading-lead">Explore pesquisas de ponta em IA física e analise os principais modelos e algoritmos com os braços robóticos da Seeed</p>
    <p>Um <strong>curso que será sempre gratuito</strong>, desenvolvido cuidadosamente pela equipe de robótica com IA da SeeedStudio, acompanhado do <strong>braço robótico reBot 100% de código aberto, disponível para uso comercial e reprodução</strong>. Conclua o curso e torne-se o próximo especialista em robótica!</p>
    <ul className="paper-reading-badges" aria-label="Course features">
      <li>Sempre gratuito</li>
      <li>100% de código aberto · Uso comercial</li>
      <li>Prático · Reproduzível</li>
    </ul>
  </section>

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ Sem código · Sem configuração de ambiente</span>
    <p className="sensecraft-banner__title">Dispense a configuração — execute o reBot Arm e o LeRobot em um único aplicativo</p>
    <p className="sensecraft-banner__lead">O SenseCraft Robotics é a plataforma sem código da Seeed para o SO-ARM101, reBot Arm 102 + B601-RS e B601-DM. Conecte os braços, calibre, colete demonstrações, treine e execute inferências em uma interface guiada — sem ambiente Python, sem terminal.</p>
    <ul className="sensecraft-banner__points">
      <li>✅ Fluxo de trabalho guiado em 6 etapas</li>
      <li>✅ Treinamento na nuvem — sem GPU local</li>
      <li>✅ Aplicativo para Windows / macOS</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">Acesse o SenseCraft Robotics ↗</a>
    <a className="sensecraft-banner__link" href="/pt-br/sensecraft_robotics/">Guia do software</a>
  </div>
</div>

  <div className="paper-reading-directory">
    <section className="paper-reading-directory-panel" aria-labelledby="paper-reading-hands-on-title">
      <h2 id="paper-reading-hands-on-title">Implantação prática</h2>
      <p>Comece pela preparação da plataforma e pela coleta de dados, siga as etapas para treinar e implantar o ACT e, em seguida, aprenda a mudar do ACT para outras políticas e domine gradualmente o fluxo de reprodução de diferentes algoritmos.</p>
      <ol className="paper-reading-directory-list">
        <li><a href="/pt-br/robotics/paper_reading_hardware_and_teleoperation/">Configuração de hardware e software</a></li>
        <li><a href="/pt-br/robotics/hands_on_task_design/">Projeto de tarefas e planejamento de demonstrações</a></li>
        <li><a href="/pt-br/robotics/hands_on_camera_recording/">Coleta de dados de múltiplas perspectivas</a></li>
        <li><a href="/pt-br/robotics/hands_on_dataset_quality/">Qualidade dos dados: estrutura, sincronização e validação</a></li>
        <li><a href="/pt-br/robotics/hands_on_act_training/">Treinamento do modelo ACT</a></li>
        <li><a href="/pt-br/robotics/hands_on_act_deployment/">Implantação no robô e avaliação de desempenho</a></li>
        <li><a href="/pt-br/robotics/hands_on_algorithm_switching/">Troca de políticas e execução de tarefas</a></li>
      </ol>
    </section>

    <section className="paper-reading-directory-panel" aria-labelledby="paper-reading-papers-title">
      <h2 id="paper-reading-papers-title">Análises aprofundadas de artigos</h2>
      <p>Leia artigos por tema, desde políticas básicas de aprendizado por imitação até modelos de visão-linguagem-ação.</p>
      <h3>Parte 1 · Agrupamento de ações e políticas multitarefa</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/pt-br/robotics/paper_reading_act/">ACT — Manipulação bimanual de baixo custo</a></li>
        <li><a href="/pt-br/robotics/paper_reading_multi_task_dit/">LBM / MultiTask DiT — Pré-treinamento multitarefa</a></li>
      </ul>
      <h3>Parte 2 · Modelos VLA leves e implantação eficiente</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/pt-br/robotics/paper_reading_smolvla/">SmolVLA — Modelos acessíveis de visão-linguagem-ação</a></li>
        <li><a href="/pt-br/robotics/paper_reading_evo1/">Evo-1 — VLA leve</a></li>
        <li><a href="/pt-br/robotics/paper_reading_nat_vla/">NAT VLA — Transmissão contínua de tokens de ação</a></li>
      </ul>
      <h3>Parte 3 · Modelos fundamentais π para robôs</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/pt-br/robotics/paper_reading_pi0/">π₀ — Controle de robôs de uso geral</a></li>
        <li><a href="/pt-br/robotics/paper_reading_pi0_fast/">π₀-FAST — Tokenização eficiente de ações</a></li>
        <li><a href="/pt-br/robotics/paper_reading_pi05/">π₀.₅ — Generalização em ambientes abertos</a></li>
      </ul>
      <h3>Parte 4 · VLA generalista e adaptação entre diferentes configurações robóticas</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/pt-br/robotics/paper_reading_gr00t_n1/">NVIDIA GR00T — Adaptação e ajuste fino</a></li>
        <li><a href="/pt-br/robotics/paper_reading_eo1/">EO-1 — Pré-treinamento multimodal intercalado</a></li>
        <li><a href="/pt-br/robotics/paper_reading_wall_oss/">WALL-OSS — Raciocínio incorporado e controle de robôs</a></li>
        <li><a href="/pt-br/robotics/paper_reading_lingbot_vla2/">LingBot-VLA 2.0 — Ações entre diferentes configurações robóticas e percepção futura</a></li>
        <li><a href="/pt-br/robotics/paper_reading_dm05/">DM0.5 — Contexto histórico e alinhamento de trajetórias</a></li>
        <li><a href="/pt-br/robotics/paper_reading_g05/">G0.5 — Raciocínio e ação em uma única sequência</a></li>
        <li><a href="/pt-br/robotics/paper_reading_fineart_vla/">FineART-VLA — Ações bimanuais guiadas por subtarefas</a></li>
        <li><a href="/pt-br/robotics/paper_reading_molmoact2/">MolmoAct2 — Contexto por camada para controle contínuo</a></li>
        <li><a href="/pt-br/robotics/paper_reading_x_vla/">X-VLA — Prompts flexíveis para aprendizado entre diferentes configurações robóticas</a></li>
        <li><a href="/pt-br/robotics/paper_reading_wall_oss_05/">WALL-OSS-0.5 — Aprendizado de ações conectado por gradientes</a></li>
      </ul>
      <h3>Parte 5 · Modelos de mundo e aprendizado de vídeo-ação</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/pt-br/robotics/paper_reading_vla_jepa/">VLA-JEPA — Supervisão por vídeo e modelos de mundo latentes</a></li>
        <li><a href="/pt-br/robotics/paper_reading_lingbot_va/">LingBot-VA — Modelagem causal do mundo e controle de robôs</a></li>
        <li><a href="/pt-br/robotics/paper_reading_gr00t_2/">GR00T 2 — Modelagem conjunta de mundo e ação</a></li>
        <li><a href="/pt-br/robotics/paper_reading_lawam/">LaWAM — Previsão de mudanças na cena antes de gerar ações do robô</a></li>
        <li><a href="/pt-br/robotics/paper_reading_fastwam/">Fast-WAM — Treinamento conjunto com vídeo e inferência direta de ações</a></li>
        <li><a href="/pt-br/robotics/paper_reading_long_wam/">Long-WAM — Histórico, previsão futura e controle</a></li>
        <li><a href="/pt-br/robotics/paper_reading_flux3/">FLUX 3 Action — Previsão conjunta e execução eficiente</a></li>
        <li><a href="/pt-br/robotics/paper_reading_cosmos3/">Cosmos 3 — Políticas omnimodais de mundo e ação</a></li>
        <li><a href="/pt-br/robotics/paper_reading_praxis_1/">Praxis-1 — Do pré-treinamento com vídeo ao controle de robôs</a></li>
      </ul>
      <h3>Parte 6 · Avaliação unificada e resumo da pesquisa</h3>
      <span className="paper-reading-update-badge">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M3 12a9 9 0 0 1 15.36-6.36L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.36 6.36L3 16M8 16H3v5" />
        </svg>
        Atualizações contínuas
      </span>
    </section>
  </div>

</div>
