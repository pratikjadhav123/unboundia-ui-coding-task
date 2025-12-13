'use client';

import React from 'react';
import Image from 'next/image';
import { achievements } from '@/utils/constants';
import styles from './AchievementSection.module.scss';

const AchievementSection: React.FC = () => {
  return (
    <section className={styles.achievement}>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <div className={styles.headerWrapper}>
              <div className={styles.wavyLine}>
                <Image
                  src="/pseudo.png"
                  alt="Wavy Line"
                  width={80}
                  height={10}
                  priority
                  quality={90}
                  className={styles.wavyLineImage}
                />
              </div>
              <h2 className={styles.title}>
                Let's See Our Company
                <br />
                Achievement
              </h2>
              <div className={styles.backgroundText}>
                <Image
                  src="/fact-bg.png"
                  alt="FACT"
                  fill
                  priority
                  quality={90}
                  style={{ objectFit: 'contain', objectPosition: 'left top' }}
                  className={styles.factBgImage}
                />
              </div>
            </div>
            <p className={styles.description}>
              Sed ut perspiciatis unde omnis iste natus error sit veys
              voluptatem accusantium doloremque laudantium totam rem
              aperiam eaque epsa quae abillo inventore
            </p>
          </div>
          <div className={styles.videoPlayer}>
            <div className={styles.videoCircle}>
              <button className={styles.playButton} aria-label="Play video">
                <Image
                  src="/play-icon.png"
                  alt="Play"
                  width={80}
                  height={80}
                  quality={90}
                  className={styles.playIcon}
                />
              </button>
            </div>
          </div>
        </div>
        <div className={styles.achievementsGrid}>
          {achievements.map((achievement) => (
            <div key={achievement.id} className={styles.achievementCard}>
              <div className={styles.achievementIcon}>
                <Image
                  src={achievement.icon || ''}
                  alt={achievement.label}
                  width={60}
                  height={60}
                  quality={90}
                  className={styles.iconImage}
                />
              </div>
              <div className={styles.achievementNumber}>
                {achievement.number}<sup>+</sup>
              </div>
              <div className={styles.achievementLabel}>{achievement.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementSection;
