'use client';

import React from 'react';
import Image from 'next/image';
import { serviceTags } from '@/utils/constants';
import styles from './AboutSection.module.scss';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className={styles.about}>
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
              <div className={styles.backgroundText}>
                <Image
                  src="/who-bg.png"
                  alt="WHO"
                  fill
                  priority
                  quality={90}
                  style={{ objectFit: 'contain', objectPosition: 'left center' }}
                  className={styles.whoBgImage}
                />
              </div>
              <h2 className={styles.title}>
                We're Awards Winning
                <br />
                Modern Business Solutions
                <br />
                Agency
              </h2>
            </div>
            <p className={styles.description}>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium totam rem aperiam eaque
              epsa quae ab illo inventore veritatis architecto beatae
            </p>
            <div className={styles.tags}>
              {serviceTags.map((tag, index) => (
                <div key={index} className={styles.tag}>
                  <span className={styles.checkmark}>✓</span>
                  {tag}
                </div>
              ))}
            </div>
          </div>
          <div className={styles.illustration}>
            <Image
              src="/about-img.png"
              alt="Business Solutions Illustration"
              width={500}
              height={450}
              priority
              quality={90}
              className={styles.aboutImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
