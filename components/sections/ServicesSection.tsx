'use client';

import React from 'react';
import Image from 'next/image';
import { services } from '@/utils/constants';
import styles from './ServicesSection.module.scss';

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.backgroundText}>
        <Image
          src="/services-bg.png"
          alt="SERVICES"
          fill
          priority
          quality={90}
          style={{ objectFit: 'contain', objectPosition: 'center top' }}
          className={styles.servicesBgImage}
        />
      </div>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.wavyLine}>
            <Image
              src="/pseudo.png"
              alt="Wavy Line"
              width={100}
              height={15}
              priority
              quality={90}
              className={styles.wavyLineImage}
            />
          </div>
          <h2 className={styles.title}>
            Great Features To Do Your Buisness
            <br />
            Growth & Development
          </h2>
        </div>
        <div className={styles.content}>
          <div className={styles.illustration}>
            <Image
              src="/services-img.png"
              alt="Business Growth Chart"
              width={537}
              height={536}
              priority
              quality={90}
              className={styles.chartImage}
            />
          </div>
          <div className={styles.servicesList}>
            {services.map((service) => (
              <div key={service.id} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>
                  <Image
                    src={service.icon || ''}
                    alt={service.title}
                    width={45}
                    height={45}
                    quality={90}
                    className={styles.iconImage}
                  />
                </div>
                <div className={styles.serviceContent}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDescription}>{service.description}</p>
                </div>
                <div className={styles.arrow}>→</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
