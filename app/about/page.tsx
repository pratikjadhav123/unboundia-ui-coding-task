import React from 'react';
import { teamMembers } from '@/utils/constants';
import Card from '@/components/ui/Card';
import styles from './page.module.scss';

export default function About() {
  return (
    <div className={styles.about}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>About Us</h1>
          <p className={styles.description}>
            We are a team of passionate developers and designers dedicated to creating
            exceptional digital experiences.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.content}>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.text}>
              At Unboundia, we believe in pushing the boundaries of what's possible in
              web development. Our mission is to deliver high-quality, scalable solutions
              that help businesses thrive in the digital age.
            </p>
            <p className={styles.text}>
              We combine cutting-edge technology with creative design to build applications
              that are not only functional but also beautiful and user-friendly.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.teamSection}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Team</h2>
          <div className={styles.teamGrid}>
            {teamMembers.map((member) => (
              <Card key={member.id} className={styles.memberCard}>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
                {member.bio && (
                  <p className={styles.memberBio}>{member.bio}</p>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

