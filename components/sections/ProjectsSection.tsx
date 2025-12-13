'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { projects } from '@/utils/constants';
import styles from './ProjectsSection.module.scss';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const ProjectsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.backgroundText}>
        <Image
          src="/projects-bg.png"
          alt="PROJECTS"
          fill
          priority
          quality={90}
          style={{ objectFit: 'contain', objectPosition: 'center top' }}
          className={styles.projectsBgImage}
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
            Checkout our Recently
            <br />
            Completed Projects
          </h2>
        </div>
        <div className={styles.carousel}>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: `.${styles.customPagination}`,
              bulletClass: styles.dot,
              bulletActiveClass: styles.dotActive,
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className={styles.swiper}
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id} className={styles.slide}>
                <div className={styles.projectCard}>
                  <div className={styles.projectImage}>
                    <Image
                      src={project.image || ''}
                      alt={project.title}
                      fill
                      quality={90}
                      // style={{ objectFit: 'cover' }}
                      className={styles.image}
                    />
                    <div className={styles.overlay}></div>
                    <div className={styles.cardContent}>
                      <div className={styles.projectCategory}>{project.category}</div>
                      <h3 className={styles.projectTitle}>{project.title}</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className={styles.customPagination}></div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
