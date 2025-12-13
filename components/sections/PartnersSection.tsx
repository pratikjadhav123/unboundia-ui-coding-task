'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { partners } from '@/utils/constants';
import styles from './PartnersSection.module.scss';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const PartnersSection: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="partners" className={styles.partners}>
      <div className={styles.backgroundImage}>
        <Image
          src="/partners-bg.png"
          alt="Partners Background"
          fill
          priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <div className={styles.wavyLine}>
              <Image
                src="/pseudo.png"
                alt="Wavy Line"
                width={80}
                height={4}
                priority
                quality={90}
                className={styles.wavyLineImage}
              />
            </div>
            <h2 className={styles.title}>
              We've More Then <span className={styles.highlight}>254+</span> Global Partners
            </h2>
            <div className={styles.backgroundText}>
              <Image
                src="/brand.png"
                alt="BRAND"
                fill
                priority
                quality={90}
                style={{ objectFit: 'contain', objectPosition: 'left top' }}
                className={styles.brandImage}
              />
            </div>
          </div>
          <p className={styles.description}>
            Sed ut perspiciatis unde omnis natus error voluptatem santium doloremque laudantium, 
            totam rem aperiam, eaque ipsa quae ab nilo inventore veritatis quasi architecto beatae vitae
          </p>
        </div>
        <div className={styles.carousel}>
          <button 
            className={styles.arrow} 
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous"
          >
            ←
          </button>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 40,
              },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className={styles.swiper}
          >
            {partners.map((partner) => (
              <SwiperSlide key={partner.id} className={styles.slide}>
                <div className={styles.logoItem}>
                  {partner.image ? (
                    <Image
                      src={partner.image}
                      alt={partner.name}
                      width={200}
                      height={100}
                      className={styles.logoImage}
                      priority
                    />
                  ) : (
                    <span className={styles.logoText}>{partner.name}</span>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <button 
            className={styles.arrow} 
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
