import React from 'react';

import {So101ProjectCards, so101MediaRoot} from './So101CommunityShowcase';

const resources = [
  {
    cn: {title: 'LeRobot 桌面抓取仿真', description: '在 MuJoCo 中用 SO-101 把彩色方块放进盒子，并用正面和腕部相机观察抓取。'},
    en: {title: 'LeRobot tabletop grasping in MuJoCo', description: 'Use SO-101 to place colored cubes in a box and watch the grasps from the front and wrist cameras.'},
    image: 'https://huggingface.co/lerobot/so101-tabletop-mujoco/resolve/main/media/cameras.png',
    animatedImage: so101MediaRoot + '/so101-mujoco-tabletop.webp',
    fit: 'contain',
    platform: 'Hugging Face',
    url: 'https://huggingface.co/lerobot/so101-tabletop-mujoco',
  },
  {
    cn: {title: 'Windows 仿真与真机教程', description: '跟着 Juxi Technology 搭环境、接 COM 串口、遥操作，再录制和回放数据。', platform: 'GitHub 中文教程'},
    en: {title: 'Windows simulation and hardware tutorial', description: 'Set up Juxi Technology’s simulator, connect over a COM port, teleoperate the arm, and record and replay data.'},
    image: 'https://raw.githubusercontent.com/Juxi-Technology/so101-mujoco/main/assets/menagerie_so_arm100/so_arm100.png',
    fit: 'contain',
    platform: 'GitHub (Chinese guide)',
    url: 'https://github.com/Juxi-Technology/so101-mujoco/blob/main/docs/README.md',
  },
  {
    cn: {title: 'Seeed SO-101 装机实录', description: '跟着 Maker Forge 组装机械臂、设置舵机 ID、校准关节，并用主臂控制从臂。'},
    en: {title: 'Building the Seeed SO-101', description: 'Follow Maker Forge through assembly, servo ID setup, calibration, and teleoperation with a leader arm.'},
    image: 'https://www.makerforge.tech/assets/img/posts/2025-09-17-seeed-so101/thumb.jpg',
    platform: 'Maker Forge',
    url: 'https://www.makerforge.tech/posts/seeed-so101/',
  },
];

const demos = [
  {
    cn: {title: '用强化学习跟随目标点', description: 'Alex 在 MuJoCo 训练到达策略，再让真实机械臂跟随仿真中的移动目标点。'},
    en: {title: 'Target tracking with reinforcement learning', description: 'Alex trains a reaching policy in MuJoCo, then uses it to track a moving target with a physical arm.'},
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
    image: 'https://i.ytimg.com/vi/t_DcI7miW7s/hqdefault.jpg',
    platform: 'YouTube',
    url: 'https://www.youtube.com/watch?v=t_DcI7miW7s',
  },
  {
    cn: {title: 'SO-101 × GPT-6.3 Astra 还原魔方', description: 'Vlad Marian 让 GPT-6.3 Astra 控制两只 3D 打印机械臂，通过反复试错还原实体魔方。'},
    en: {title: 'Solving a Rubik’s Cube with SO-101 and GPT-6.3 Astra', description: 'Vlad Marian has GPT-6.3 Astra control two 3D-printed arms and solve a physical Rubik’s Cube through trial and error.'},
    image: 'https://dms.licdn.com/playlist/vid/v2/D4D05AQF-FaWYUpuNsQ/thumbnail-with-play-button-overlay-high/B4DaJ08UNXJcDA-/0/1797258301039?e=2147483647&v=beta&t=NMT3-uGcL1KrzcQyFoNzTPg-Ts9f66UCmyT-cJu0NYA',
    animatedImage: so101MediaRoot + '/so101-astra-rubiks-cube.webp',
    animatedFit: 'contain',
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/posts/vlad-marian-497683273_this-weekend-i-gave-openais-gpt-63-astra-ugcPost-7538247670562365441--lfR/',
  },
];

export function So101Demos({language = 'en'}) {
  return <So101ProjectCards projects={demos} language={language} label={language === 'cn' ? '社区演示' : 'Community demos'} layout="projects" />;
}

export function So101Resources({language = 'en'}) {
  return <So101ProjectCards projects={resources} language={language} label={language === 'cn' ? '动手教程' : 'Hands-on tutorials'} layout="projects" />;
}
