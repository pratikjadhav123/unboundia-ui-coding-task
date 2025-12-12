'use client';

import React, { useState } from 'react';
import styles from './ContactSection.module.scss';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className={styles.contact}>
      <div className={styles.backgroundText}>CALL</div>
      <div className={styles.wavyLine}></div>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.illustration}>
            <div className={styles.illustrationPlaceholder}>
              <div className={styles.character}>
                <div className={styles.characterBody}></div>
                <div className={styles.laptop}></div>
                <div className={styles.phone}></div>
                <div className={styles.chair}></div>
                <div className={styles.plant}></div>
              </div>
            </div>
          </div>
          <div className={styles.formContent}>
            <h2 className={styles.title}>
              Ready to Work Together
              <br />
              In News Projects ?
            </h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name*"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email*"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <textarea
                  name="message"
                  placeholder="Your Message*"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={styles.textarea}
                />
              </div>
              <button type="submit" className={styles.submitButton}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

