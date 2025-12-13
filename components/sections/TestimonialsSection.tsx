'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { testimonials } from '@/utils/constants';
import styles from './TestimonialsSection.module.scss';

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(1);

  return (
    <section className={styles.testimonials}>
      <div className={styles.backgroundText}>
        <Image
          src="/says-bg.png"
          alt="SAY'S"
          width={300}
          height={120}
          quality={90}
          className={styles.saysBgImage}
        />
      </div>
      
      {/* Left floating icons */}
      <div className={styles.leftIcons}>
        <Image
          src="/testimonial-left.png"
          alt="Decorative icons"
          width={150}
          height={400}
          quality={90}
          className={styles.leftIconsImage}
        />
      </div>
      
      {/* Right floating icons */}
      <div className={styles.rightIcons}>
        <Image
          src="/testimonial-right.png"
          alt="Decorative icons"
          width={150}
          height={400}
          quality={90}
          className={styles.rightIconsImage}
        />
      </div>

      <div className={styles.container}>
        <div className={styles.headerWrapper}>
          <div className={styles.wavyLine}>
            <Image
              src="/pseudo.png"
              alt="Wavy Line"
              width={80}
              height={10}
              quality={90}
              className={styles.wavyLineImage}
            />
          </div>
          <h2 className={styles.title}>
            People's Say About Our
            <br />
            Support & Services
          </h2>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.slice(0, 2).map((testimonial) => (
            <div key={testimonial.id} className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>
                <Image
                  src="/quote-icon.png"
                  alt="Quote"
                  width={60}
                  height={50}
                  quality={90}
                  className={styles.quoteImage}
                />
              </div>
              <p className={styles.testimonialText}>{testimonial.text}</p>
              <div className={styles.testimonialFooter}>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.authorName}>{testimonial.name}</div>
                  <div className={styles.authorRole}>{testimonial.role}</div>
                </div>
                <div className={styles.chatIcon}>
                  <Image
                    src="/testimonial-chat.png"
                    alt="Chat"
                    width={60}
                    height={45}
                    quality={90}
                    className={styles.chatImage}
                  />
                </div>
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
    </section>
  );
};

export default TestimonialsSection;
