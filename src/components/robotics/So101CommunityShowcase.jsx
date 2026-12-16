import React from 'react';
import Link from '@docusaurus/Link';

import styles from './so101-community-showcase.module.css';

export const so101MediaRoot = 'https://files.seeedstudio.com/wiki/reachymini';

export function so101Language(language) {
  return typeof language === 'string' ? language.toLowerCase() : 'en';
}

export function so101Text(language, copies) {
  const key = so101Language(language);
  return copies[key] ?? copies.en;
}

const featuredCases = [
  {
    cn: {title: 'SO-101 履带式移动小车', description: '把机械臂装上履带底盘，沿地面移动并抓取物件。'},
    en: {title: 'SO-101 tracked rover', description: 'Mount the arm on a tracked chassis to drive around and pick up objects.'},
    ja: {title: 'SO-101 クローラ式移動台車', description: 'アームをクローラシャーシに載せ、床面を移動しながら物体をつかみます。'},
    es: {title: 'SO-101 vehículo de orugas', description: 'Monta el brazo sobre un chasis de orugas para desplazarse y recoger objetos.'},
    'pt-br': {title: 'SO-101 veículo de esteiras', description: 'Monte o braço em um chassi de esteiras para se deslocar e pegar objetos.'},
    animatedImage: so101MediaRoot + '/so101-tracked-rover.webp',
    platform: 'YouTube',
    url: 'https://www.youtube.com/watch?v=-7qtNagZCpY',
  },
  {
    cn: {title: 'SO-101 停乒乓球', description: '机械臂微调球拍角度，让乒乓球稳在拍面上。'},
    en: {title: 'SO-101 balances a ping-pong ball', description: 'The arm adjusts the paddle angle to keep the ball balanced.'},
    ja: {title: 'SO-101 が卓球ボールのバランスを取る', description: 'アームがラケットの角度を微調整し、ボールをラケット上で安定させます。'},
    es: {title: 'SO-101 equilibra una pelota de ping-pong', description: 'El brazo ajusta el ángulo de la paleta para mantener la pelota en equilibrio.'},
    'pt-br': {title: 'SO-101 equilibra uma bola de pingue-pongue', description: 'O braço ajusta o ângulo da raquete para manter a bola equilibrada.'},
    animatedImage: so101MediaRoot + '/so101-ping-pong-balance.webp',
    platform: 'X',
    url: 'https://x.com/zecicc/status/2119567515911352391',
  },
  {
    cn: {title: 'SO-101 滑杆扩展', description: '给机械臂加装齿轮齿条滑轨，扩大桌面的作业范围。'},
    en: {title: 'SO-101 linear slider extension', description: 'A rack-and-pinion slider lets the arm reach more of the tabletop.'},
    ja: {title: 'SO-101 リニアスライダー拡張', description: 'ラックアンドピニオンのスライダーにより、アームが卓上のより広い範囲に届きます。'},
    es: {title: 'Extensión de deslizador lineal para SO-101', description: 'Un deslizador de cremallera permite que el brazo alcance más superficie de la mesa.'},
    'pt-br': {title: 'Extensão de trilho linear do SO-101', description: 'Um trilho de cremalheira e pinhão permite que o braço alcance uma área maior da mesa.'},
    animatedImage: so101MediaRoot + '/so101-slider-extension.webp',
    platform: 'Reddit',
    url: 'https://www.reddit.com/r/robotics/comments/1svuir7/made_a_slider_extension_for_so101_arm/',
  },
];

export function So101ProjectCards({projects, language = 'en', label, layout = 'default'}) {
  const languageKey = so101Language(language);
  const gridClass = [styles.grid, styles[layout]].filter(Boolean).join(' ');
  return (
    <ul className={gridClass} aria-label={label}>
      {projects.map(project => {
        const localizedProject = project[languageKey] ?? project.en ?? {};
        const {title, description, platform = project.platform} = localizedProject;
        const {image, fit, position, animatedImage, animatedFit, url} = project;
        return (
          <li key={url}>
            <a className={styles.card} href={url} target="_blank" rel="noopener noreferrer">
              <span
                className={image ? styles.cover : styles.motionCover}
                style={{
                  '--so101-case-cover': image ? 'url("' + image + '")' : undefined,
                  '--so101-case-animated-cover': animatedImage ? 'url("' + animatedImage + '")' : undefined,
                  '--so101-case-animated-fit': animatedFit,
                  '--so101-case-fit': fit,
                  '--so101-case-position': position,
                }}
                aria-hidden="true"
              />
              <div className={styles.content}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className={styles.platform}>
                  {platform} <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

const showcaseCopy = {
  en: {label: 'Community showcase', more: 'Explore more SO-101 projects'},
  cn: {label: '社区案例', more: '查看更多 SO-101 案例'},
  ja: {label: 'コミュニティ事例', more: 'その他の SO-101 プロジェクトを見る'},
  es: {label: 'Muestra comunitaria', more: 'Explorar más proyectos de SO-101'},
  'pt-br': {label: 'Vitrine da comunidade', more: 'Explorar mais projetos do SO-101'},
};

export default function So101CommunityShowcase({language = 'en'}) {
  const copy = so101Text(language, showcaseCopy);
  return (
    <>
      <So101ProjectCards projects={featuredCases} language={language} label={copy.label} />
      <div className={styles.moreActions}>
        <Link className={styles.moreLink} to="/seeed_so101_more_projects/">
          {copy.more} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}
