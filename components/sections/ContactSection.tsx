'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import styles from './ContactSection.module.scss';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Show success notification
    toast.success('Message sent successfully! We will get back to you soon.', {
      duration: 4000,
      position: 'top-right',
      style: {
        background: '#10b981',
        color: '#fff',
        borderRadius: '8px',
        padding: '16px',
      },
      iconTheme: {
        primary: '#fff',
        secondary: '#10b981',
      },
    });

    // Reset form
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.backgroundText}>
        <Image
          src="/call-bg.png"
          alt="CALL"
          width={250}
          height={100}
          quality={90}
          className={styles.callBgImage}
        />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.illustration}>
            {/* <div className={styles.wavyLine}>
              <Image
                src="/pseudo.png"
                alt="Wavy Line"
                width={80}
                height={10}
                quality={90}
                className={styles.wavyLineImage}
              />
            </div> */}
            <Image
              src="/contact-img.png"
              alt="Contact Illustration"
              width={500}
              height={450}
              quality={90}
              priority
              className={styles.contactImage}
            />
          </div>
          <div className={styles.formContent}>
            <div className={styles.headerWrapper}>
              <div className={styles.wavyLineForm}>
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
                Ready to Work Together
                <br />
                In News Projects ?
              </h2>
            </div>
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
                  rows={4}
                  className={styles.textarea}
                />
              </div>
              <button 
                type="submit" 
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
