'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { faqs } from '@/utils/constants';
import styles from './SEOSection.module.scss';

const SEOSection: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<string | null>('2');

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section className={styles.seo}>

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
                Manage Business SEO
                <br />
                Optimization Easily
              </h2>
              <div className={styles.backgroundText}>
                <Image
                  src="/seo-bg.png"
                  alt="SEO"
                  fill
                  priority
                  quality={90}
                  style={{ objectFit: 'contain', objectPosition: 'left top' }}
                  className={styles.seoBgImage}
                />
              </div>
            </div>
            <p className={styles.description}>
              Quis autem vel eum iure reprehenderit qui in ea voluptates
              velit esse quam molestiae consequatur velillum
            </p>
            <div className={styles.faqs}>
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className={`${styles.faqItem} ${openFAQ === faq.id ? styles.faqOpen : ''}`}
                >
                  <button
                    className={styles.faqQuestion}
                    onClick={() => toggleFAQ(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className={styles.faqIcon}>→</span>
                  </button>
                  {openFAQ === faq.id && faq.answer && (
                    <div className={styles.faqAnswer}>{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className={styles.illustration}>
            <Image
              src="/seo-img.png"
              alt="SEO Illustration"
              width={550}
              height={500}
              priority
              quality={90}
              className={styles.seoImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SEOSection;
