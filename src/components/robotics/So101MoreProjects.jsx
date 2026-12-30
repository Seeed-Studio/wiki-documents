import React from 'react';

import {So101ProjectCards, so101MediaRoot, so101Text} from './So101CommunityShowcase';

const resources = [
  {
    cn: {title: 'LeRobot 桌面抓取仿真', description: '在 MuJoCo 中用 SO-101 把彩色方块放进盒子，并用正面和腕部相机观察抓取。'},
    en: {title: 'LeRobot tabletop grasping in MuJoCo', description: 'Use SO-101 to place colored cubes in a box and watch the grasps from the front and wrist cameras.'},
    ja: {title: 'MuJoCo での LeRobot 卓上把持', description: 'SO-101 で色付きキューブを箱に入れ、正面カメラと手首カメラから把持の様子を確認します。'},
    es: {title: 'Agarre de mesa de LeRobot en MuJoCo', description: 'Usa el SO-101 para colocar cubos de colores en una caja y observa los agarres desde las cámaras frontal y de la muñeca.'},
    'pt-br': {title: 'Preensão de mesa do LeRobot no MuJoCo', description: 'Use o SO-101 para colocar cubos coloridos em uma caixa e observe as preensões pelas câmeras frontal e do pulso.'},
    image: 'https://huggingface.co/lerobot/so101-tabletop-mujoco/resolve/main/media/cameras.png',
    animatedImage: so101MediaRoot + '/so101-mujoco-tabletop.webp',
    fit: 'contain',
    platform: 'Hugging Face',
    url: 'https://huggingface.co/lerobot/so101-tabletop-mujoco',
  },
  {
    cn: {title: 'Windows 仿真与真机教程', description: '跟着 Juxi Technology 搭环境、接 COM 串口、遥操作，再录制和回放数据。', platform: 'GitHub 中文教程'},
    en: {title: 'Windows simulation and hardware tutorial', description: 'Set up Juxi Technology’s simulator, connect over a COM port, teleoperate the arm, and record and replay data.'},
    ja: {title: 'Windows シミュレーションと実機チュートリアル', description: 'Juxi Technology のシミュレーターを構築し、COM ポートで接続して遠隔操作し、データを記録して再生します。', platform: 'GitHub（中国語ガイド）'},
    es: {title: 'Tutorial de simulación y hardware en Windows', description: 'Configura el simulador de Juxi Technology, conéctate por un puerto COM, teleopera el brazo y graba y reproduce datos.', platform: 'GitHub (guía en chino)'},
    'pt-br': {title: 'Tutorial de simulação e hardware no Windows', description: 'Configure o simulador da Juxi Technology, conecte pela porta COM, teleopere o braço e grave e reproduza os dados.', platform: 'GitHub (guia em chinês)'},
    image: 'https://raw.githubusercontent.com/Juxi-Technology/so101-mujoco/main/assets/menagerie_so_arm100/so_arm100.png',
    fit: 'contain',
    platform: 'GitHub (Chinese guide)',
    url: 'https://github.com/Juxi-Technology/so101-mujoco/blob/main/docs/README.md',
  },
  {
    cn: {title: 'Seeed SO-101 装机实录', description: '跟着 Maker Forge 组装机械臂、设置舵机 ID、校准关节，并用主臂控制从臂。'},
    en: {title: 'Building the Seeed SO-101', description: 'Follow Maker Forge through assembly, servo ID setup, calibration, and teleoperation with a leader arm.'},
    ja: {title: 'Seeed SO-101 の組み立て', description: 'Maker Forge の手順に沿って、組み立て、サーボ ID の設定、キャリブレーション、リーダーアームによる遠隔操作を行います。'},
    es: {title: 'Montaje del Seeed SO-101', description: 'Sigue a Maker Forge para ensamblar el brazo, configurar los ID de los servos, calibrar y teleoperar con un brazo líder.'},
    'pt-br': {title: 'Montagem do Seeed SO-101', description: 'Siga o Maker Forge para montar o braço, definir os IDs dos servos, calibrar e teleoperar com um braço líder.'},
    image: 'https://www.makerforge.tech/assets/img/posts/2025-09-17-seeed-so101/thumb.jpg',
    platform: 'Maker Forge',
    url: 'https://www.makerforge.tech/posts/seeed-so101/',
  },
  {
    cn: {title: '在浏览器遥操作 SO-101 仿真机械臂', description: 'ssdunit 的 MuJoCo 工具支持用手机或平板浏览器遥操作、编辑桌面场景，并将录制数据转换为 LeRobot 数据集。'},
    en: {title: 'SO-101 simulation and browser teleoperation', description: 'Use ssdunit’s MuJoCo tool to teleoperate from a phone or tablet, edit tabletop scenes, and convert recordings into LeRobot datasets.'},
    ja: {title: 'SO-101 のシミュレーションとブラウザー遠隔操作', description: 'ssdunit の MuJoCo ツールで、スマートフォンやタブレットから遠隔操作し、卓上シーンを編集して、記録を LeRobot データセットへ変換します。'},
    es: {title: 'Simulación y teleoperación del SO-101 desde el navegador', description: 'Con la herramienta MuJoCo de ssdunit puedes teleoperar desde un teléfono o una tableta, editar escenas de mesa y convertir las grabaciones en conjuntos de datos LeRobot.'},
    'pt-br': {title: 'Simulação e teleoperação do SO-101 pelo navegador', description: 'Com a ferramenta MuJoCo de ssdunit, você pode teleoperar pelo celular ou tablet, editar cenas de mesa e converter gravações em conjuntos de dados LeRobot.'},
    image: so101MediaRoot + '/so101-sim-browser-teleop-poster.webp',
    animatedImage: so101MediaRoot + '/so101-sim-browser-teleop.webp',
    fit: 'contain',
    animatedFit: 'contain',
    platform: 'GitHub',
    url: 'https://github.com/ssdunit/so101-sim',
  },
];

const demos = [
  {
    cn: {title: '用强化学习跟随目标点', description: 'Alex 在 MuJoCo 训练到达策略，再让真实机械臂跟随仿真中的移动目标点。'},
    en: {title: 'Target tracking with reinforcement learning', description: 'Alex trains a reaching policy in MuJoCo, then uses it to track a moving target with a physical arm.'},
    ja: {title: '強化学習による目標点の追従', description: 'Alex は MuJoCo で到達ポリシーを学習させ、実機のアームで移動する目標点を追従します。'},
    es: {title: 'Seguimiento de objetivos con aprendizaje por refuerzo', description: 'Alex entrena una política de alcance en MuJoCo y luego la usa para seguir un objetivo en movimiento con un brazo físico.'},
    'pt-br': {title: 'Rastreamento de alvos com aprendizado por reforço', description: 'Alex treina uma política de alcance no MuJoCo e depois a usa para seguir um alvo em movimento com um braço físico.'},
    image: 'https://pbs.twimg.com/amplify_video_thumb/2122868790278963200/img/A_nkDPJil0yTR8J5.jpg',
    position: 'center 37%',
    animatedImage: so101MediaRoot + '/so101-rl-target-tracking.webp',
    animatedFit: 'contain',
    platform: 'X',
    url: 'https://x.com/lerochette/status/2122870714130735162',
  },
  {
    cn: {title: '语音控制机械臂下井字棋', description: 'tarat 在一台 MacBook 上运行仿真训练得到的策略，让机械臂听指令下棋和整理桌面。'},
    en: {title: 'Voice-controlled tic-tac-toe', description: 'tarat runs policies trained in simulation on a MacBook so the arm can play tic-tac-toe and tidy the desk on voice commands.'},
    ja: {title: '音声で操作する三目並べ', description: 'tarat はシミュレーションで学習したポリシーを MacBook 上で実行し、音声指示でアームに三目並べと机の片付けをさせます。'},
    es: {title: 'Tres en raya controlado por voz', description: 'tarat ejecuta en un MacBook políticas entrenadas en simulación para que el brazo juegue al tres en raya y ordene el escritorio con comandos de voz.'},
    'pt-br': {title: 'Jogo da velha controlado por voz', description: 'tarat executa em um MacBook políticas treinadas em simulação para que o braço jogue jogo da velha e organize a mesa por comandos de voz.'},
    image: 'https://i.ytimg.com/vi/t_DcI7miW7s/hqdefault.jpg',
    platform: 'YouTube',
    url: 'https://www.youtube.com/watch?v=t_DcI7miW7s',
  },
  {
    cn: {title: 'SO-101 × GPT-6.3 Astra 还原魔方', description: 'Vlad Marian 让 GPT-6.3 Astra 控制两只 3D 打印机械臂，通过反复试错还原实体魔方。'},
    en: {title: 'Solving a Rubik’s Cube with SO-101 and GPT-6.3 Astra', description: 'Vlad Marian has GPT-6.3 Astra control two 3D-printed arms and solve a physical Rubik’s Cube through trial and error.'},
    ja: {title: 'SO-101 と GPT-6.3 Astra でルービックキューブを解く', description: 'Vlad Marian は GPT-6.3 Astra に 3D プリントした 2 本のアームを制御させ、試行錯誤で実物のルービックキューブを解きます。'},
    es: {title: 'Resolver un cubo de Rubik con SO-101 y GPT-6.3 Astra', description: 'Vlad Marian hace que GPT-6.3 Astra controle dos brazos impresos en 3D y resuelva un cubo de Rubik físico mediante ensayo y error.'},
    'pt-br': {title: 'Resolver um Cubo Mágico com SO-101 e GPT-6.3 Astra', description: 'Vlad Marian faz o GPT-6.3 Astra controlar dois braços impressos em 3D e resolver um Cubo Mágico físico por tentativa e erro.'},
    image: 'https://dms.licdn.com/playlist/vid/v2/D4D05AQF-FaWYUpuNsQ/thumbnail-with-play-button-overlay-high/B4DaJ08UNXJcDA-/0/1797258301039?e=2147483647&v=beta&t=NMT3-uGcL1KrzcQyFoNzTPg-Ts9f66UCmyT-cJu0NYA',
    animatedImage: so101MediaRoot + '/so101-astra-rubiks-cube.webp',
    animatedFit: 'contain',
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/posts/vlad-marian-497683273_this-weekend-i-gave-openais-gpt-63-astra-ugcPost-7538247670562365441--lfR/',
  },
  {
    cn: {title: '用双相机引导 SO-101 自主抓取与放置', description: 'Pirin.ai 与 zk0 的真机演示用两台固定相机定位目标，由 AI 智能体直接控制从动臂完成抓放，无需领导臂。'},
    en: {title: 'SO-101 vision-guided pick and place without a leader arm', description: 'In this Pirin.ai and zk0 demo, an AI agent uses two fixed cameras to locate the target and drive the follower arm through a pick-and-place task.'},
    ja: {title: 'リーダーアームなしで行う SO-101 の視覚誘導ピック＆プレース', description: 'Pirin.ai と zk0 の実機デモでは、AI エージェントが 2 台の固定カメラで対象を特定し、フォロワーアームを操作して物体を移動させます。'},
    es: {title: 'Recogida y colocación guiada por visión con el SO-101', description: 'En esta demostración de Pirin.ai y zk0, un agente de IA localiza el objeto con dos cámaras fijas y controla el brazo seguidor sin usar un brazo líder.'},
    'pt-br': {title: 'Coleta e posicionamento com visão no SO-101', description: 'Nesta demonstração da Pirin.ai e da zk0, um agente de IA localiza o objeto com duas câmeras fixas e controla o braço seguidor sem usar um braço líder.'},
    image: so101MediaRoot + '/so101-pirin-vision-pick-place.webp',
    fit: 'contain',
    platform: 'Pirin.ai',
    url: 'https://www.pirin.ai/insights/throw-the-leader-arm-away',
  },
  {
    cn: {title: 'SO-101 自学抓取与桌面清理', description: 'Dhevesh Kannan 在 MuJoCo 中用腕部相机观察物体，以夹爪舵机的负载作为抓取反馈，并在不同杂乱场景中评估策略。'},
    en: {title: 'Self-taught grasping and desk clearing with SO-101', description: 'Dhevesh Kannan learns from wrist-camera images and gripper servo load, then evaluates the grasping policy across cluttered MuJoCo scenes.'},
    ja: {title: 'SO-101 の自己学習による把持と机の片付け', description: 'Dhevesh Kannan は手首カメラの画像とグリッパーのサーボ負荷を使って把持を学習し、物体が散らばった MuJoCo シーンで評価します。'},
    es: {title: 'Agarre autodidacta y recogida de escritorio con el SO-101', description: 'Dhevesh Kannan entrena el agarre con imágenes de la cámara de muñeca y la carga del servomotor de la pinza, y evalúa la política en distintas escenas con objetos dispersos en MuJoCo.'},
    'pt-br': {title: 'Preensão autônoma e organização de mesa com o SO-101', description: 'Dhevesh Kannan treina a preensão com imagens da câmera de pulso e a carga do servo da garra, e avalia a política em cenas com objetos espalhados no MuJoCo.'},
    image: so101MediaRoot + '/so101-dhevesh-grasp-learning.webp',
    fit: 'contain',
    platform: 'GitHub',
    url: 'https://github.com/mdeveshkannan-cpu',
  },
  {
    cn: {title: '用 SO-101 做家庭机器人实验', description: 'Kamil Banc 分享的家庭教学项目展示了如何手动操作领导臂，让桌面另一侧的 SO-101 从动臂同步运动。'},
    en: {title: 'A hands-on SO-101 robotics project for homeschooling', description: 'Kamil Banc shares a home learning project where a hand-operated leader arm drives a second SO-101 across the table.'},
    ja: {title: '家庭学習で楽しむ SO-101 ロボット実験', description: 'Kamil Banc が、手で動かしたリーダーアームに合わせて、机の反対側の SO-101 フォロワーアームを動かす家庭学習プロジェクトを紹介します。'},
    es: {title: 'Un proyecto de robótica con el SO-101 para aprender en casa', description: 'Kamil Banc muestra un proyecto educativo en el que un brazo líder manejado a mano controla un SO-101 al otro lado de la mesa.'},
    'pt-br': {title: 'Um projeto de robótica com o SO-101 para aprender em casa', description: 'Kamil Banc mostra um projeto de aprendizagem em que um braço líder operado à mão controla um SO-101 do outro lado da mesa.'},
    image: so101MediaRoot + '/so101-homeschool-teleop-poster.webp',
    animatedImage: so101MediaRoot + '/so101-homeschool-teleop.webp',
    fit: 'contain',
    animatedFit: 'contain',
    platform: 'X',
    url: 'https://x.com/kamilbanc/status/2136851240654971074',
  },
];

const demoLabels = {
  en: 'Community demos',
  cn: '社区演示',
  ja: 'コミュニティデモ',
  es: 'Demostraciones de la comunidad',
  'pt-br': 'Demonstrações da comunidade',
};

const resourceLabels = {
  en: 'Hands-on tutorials',
  cn: '动手教程',
  ja: 'ハンズオンチュートリアル',
  es: 'Tutoriales prácticos',
  'pt-br': 'Tutoriais práticos',
};

export function So101Demos({language = 'en'}) {
  return <So101ProjectCards projects={demos} language={language} label={so101Text(language, demoLabels)} layout="projects" />;
}

export function So101Resources({language = 'en'}) {
  return <So101ProjectCards projects={resources} language={language} label={so101Text(language, resourceLabels)} layout="projects" />;
}
