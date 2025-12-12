'use client';

import React from 'react';
import Image from 'next/image';
import { features } from '@/utils/constants';
import styles from './FeaturesSection.module.scss';

const FeaturesSection: React.FC = () => {
  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.illustration}>
            <Image
              src="/business-man.png"
              alt="Business Man with Laptop"
              width={504}
              height={576}
              priority
              quality={90}
              className={styles.characterImage}
            />
          </div>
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
                  src="/features-bg.png"
                  alt="FEATURES"
                  fill
                  priority
                  quality={90}
                  style={{ objectFit: 'contain', objectPosition: 'left center' }}
                  className={styles.featuresBgImage}
                />
              </div>
              <h2 className={styles.title}>
                Explore Our Professional<br />Business Solutions
              </h2>
            </div>
            <div className={styles.featuresGrid}>
              {features.map((feature) => (
                <div key={feature.id} className={styles.featureCard}>
                  <div className={styles.featureIcon}>
                    <Image
                      src={feature.icon || ''}
                      alt={feature.title}
                      width={50}
                      height={50}
                      quality={90}
                      className={styles.iconImage}
                    />
                  </div>
                  <div className={styles.featureText}>
                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                    <p className={styles.featureDescription}>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
