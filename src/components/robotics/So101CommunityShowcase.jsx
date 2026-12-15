import React from 'react';
import Link from '@docusaurus/Link';

import styles from './so101-community-showcase.module.css';

export const so101MediaRoot = 'https://files.seeedstudio.com/wiki/reachymini';

const featuredCases = [
  {
    cn: {title: 'SO-101 履带式移动小车', description: '把机械臂装上履带底盘，沿地面移动并抓取物件。'},
    en: {title: 'SO-101 tracked rover', description: 'Mount the arm on a tracked chassis to drive around and pick up objects.'},
    animatedImage: so101MediaRoot + '/so101-tracked-rover.webp',
    platform: 'YouTube',
    url: 'https://www.youtube.com/watch?v=-7qtNagZCpY',
  },
  {
    cn: {title: 'SO-101 停乒乓球', description: '机械臂微调球拍角度，让乒乓球稳在拍面上。'},
    en: {title: 'SO-101 balances a ping-pong ball', description: 'The arm adjusts the paddle angle to keep the ball balanced.'},
    animatedImage: so101MediaRoot + '/so101-ping-pong-balance.webp',
    platform: 'X',
    url: 'https://x.com/zecicc/status/2119567515911352391',
  },
  {
    cn: {title: 'SO-101 滑杆扩展', description: '给机械臂加装齿轮齿条滑轨，扩大桌面的作业范围。'},
    en: {title: 'SO-101 linear slider extension', description: 'A rack-and-pinion slider lets the arm reach more of the tabletop.'},
    animatedImage: so101MediaRoot + '/so101-slider-extension.webp',
    platform: 'Reddit',
    url: 'https://www.reddit.com/r/robotics/comments/1svuir7/made_a_slider_extension_for_so101_arm/',
  },
];

export function So101ProjectCards({projects, language, label, layout = 'default'}) {
  const gridClass = [styles.grid, styles[layout]].filter(Boolean).join(' ');
  return (
    <ul className={gridClass} aria-label={label}>
      {projects.map(project => {
        const {title, description, platform = project.platform} = project[language];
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

export default function So101CommunityShowcase({language = 'en'}) {
  const isChinese = language === 'cn';
  return (
    <>
      <So101ProjectCards projects={featuredCases} language={language} label={isChinese ? '社区案例' : 'Community showcase'} />
      <div className={styles.moreActions}>
        <Link className={styles.moreLink} to="/seeed_so101_more_projects/">
          {isChinese ? '查看更多 SO-101 案例' : 'Explore more SO-101 projects'} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}
