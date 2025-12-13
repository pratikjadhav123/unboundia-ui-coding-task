'use client';

import React from 'react';
import Image from 'next/image';
import styles from './HeroSection.module.scss';

const HeroSection: React.FC = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.strokeElement}>
                <Image
                    src="/hstroke.png"
                    alt="Decorative Stroke"
                    fill
                    priority
                    quality={90}
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                />
            </div>
            <div className={styles.wstrokeElement}>
                <Image
                    src="/wstroke.png"
                    alt="Wave Stroke"
                    fill
                    priority
                    quality={90}
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                />
            </div>

            <div className={styles.container}>
                <div className={styles.backgroundImage}>
                    <Image
                        src="/home-bg.png"
                        alt="Background"
                        fill
                        priority
                        quality={90}
                        style={{ objectPosition: 'center' }}
                    />
                </div>
                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <h1 className={styles.title}>
                            We Provide
                            <span className={styles.lightbulb}>💡</span>
                            <br />
                            Smart Business
                            <br />
                            Solutions
                        </h1>
                        <p className={styles.subtitle}>
                            Grow your Business With Us Best Business Solutions
                        </p>
                    </div>
                    <div className={styles.illustration}>
                        <div className={styles.illustrationWrapper}>
                            <Image
                                src="/home-img.png"
                                alt="3D Character Illustration"
                                width={600}
                                height={600}
                                priority
                                quality={90}
                                className={styles.heroImage}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

