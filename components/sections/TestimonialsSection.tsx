'use client';

import React, { useState } from 'react';
import { testimonials } from '@/utils/constants';
import styles from './TestimonialsSection.module.scss';

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(1);

  return (
    <section className={styles.testimonials}>
      <div className={styles.backgroundText}>SAY'S</div>
      <div className={styles.wavyLine}></div>
      <div className={styles.container}>
        <h2 className={styles.title}>People's Say About Our Support & Services</h2>
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.testimonialText}>{testimonial.text}</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorName}>{testimonial.name}</div>
                <div className={styles.authorRole}>{testimonial.role}</div>
              </div>
              <div className={styles.speechBubbles}>
                <div className={styles.bubble1}></div>
                <div className={styles.bubble2}></div>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.dots}>
          {[0, 1, 2, 3, 4].map((index) => (
            <button
              key={index}
              className={`${styles.dot} ${
                index === currentIndex ? styles.active : ''
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
      <div className={styles.floatingIcons}>
        <div className={styles.icon1}>✓</div>
        <div className={styles.icon2}>🔔</div>
        <div className={styles.icon3}>🕐</div>
        <div className={styles.icon4}>▶</div>
        <div className={styles.icon5}>👤</div>
        <div className={styles.icon6}>💬</div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

