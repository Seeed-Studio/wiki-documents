import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './so101-community-invitation.module.css';

const projectForm = 'https://docs.google.com/forms/d/e/1FAIpQLSdzcRPkL2BTp6OsJRiKvu8E1PBV5aMKrcAsD0_8eVDprsn3qA/viewform';
const discord = 'https://discord.gg/MxWkAw9d8Y';
const facebook = 'https://www.facebook.com/groups/rebotarm';

const content = {
  en: {
    title: 'Share Your Project & Join the Community',
    intro: 'Submit your SO-101 or reBot B601 project for a chance to be featured on this page.',
    submit: 'Submit your project',
    community: 'Join our community',
    facebook: 'Seeed Facebook Group',
  },
  cn: {
    title: '分享你的项目，加入社区',
    intro: '提交你的 SO-101 或 reBot B601 项目，就有机会在本页获得精选展示。',
    submit: '提交你的项目',
    community: '加入我们的社区',
    facebook: 'Seeed Facebook 群组',
  },
};

export default function So101CommunityInvitation({language = 'en'}) {
  const copy = content[language] ?? content.en;
  const armImage = useBaseUrl('/img/robotics/lerobot/so101-community-arm.webp');

  return (
    <section className={`sensecraft-banner ${styles.banner}`} aria-labelledby="share-your-project">
      <div className={styles.submission}>
        <div>
          <h2 id="share-your-project">{copy.title}</h2>
          <p>{copy.intro}</p>
          <a className={`sensecraft-banner__cta ${styles.submit}`} href={projectForm} target="_blank" rel="noopener noreferrer">
            {copy.submit} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className={styles.illustration} aria-hidden="true">
          <img src={armImage} alt="" width={600} height={664} loading="lazy" decoding="async" />
        </div>
      </div>
      <div className={styles.community}>
        <h3>{copy.community}</h3>
        <div className={styles.links}>
          <a className="sensecraft-banner__link" href={discord} target="_blank" rel="noopener noreferrer">
            Seeed Discord <span aria-hidden="true">→</span>
          </a>
          <a className="sensecraft-banner__link" href={facebook} target="_blank" rel="noopener noreferrer">
            {copy.facebook} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
