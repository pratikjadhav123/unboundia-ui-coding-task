import React from 'react';
import { services } from '@/utils/constants';
import Card from '@/components/ui/Card';
import styles from './page.module.scss';

export default function Services() {
  return (
    <div className={styles.services}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Our Services</h1>
          <p className={styles.description}>
            We offer comprehensive solutions to help your business succeed in the digital world.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <Card key={service.id} className={styles.serviceCard}>
                <div className={styles.serviceHeader}>
                  <div className={styles.serviceIcon}>{service.icon}</div>
                  <h2 className={styles.serviceTitle}>{service.title}</h2>
                </div>
                <p className={styles.serviceDescription}>{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.ctaSection}`}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Interested in Our Services?</h2>
            <p className={styles.ctaDescription}>
              Get in touch with us to discuss how we can help your business grow.
            </p>
            <a href="/contact" className={styles.ctaButton}>
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

