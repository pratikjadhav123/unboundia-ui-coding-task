'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.scss';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} ${className || ''}`}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <div className={styles.logo}>
              <Image
                src="/logo.png"
                alt="ATSU Information Technology"
                width={120}
                height={50}
                quality={90}
                className={styles.logoImage}
              />
            </div>
            <h4 className={styles.followTitle}>Follow</h4>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <svg width="10" height="18" viewBox="0 0 10 18" fill="currentColor">
                  <path d="M6.39 18V9.79h2.67l.4-3.19H6.39V4.55c0-.92.25-1.55 1.53-1.55h1.64V.13C9.24.09 8.26 0 7.12 0c-2.38 0-4.01 1.49-4.01 4.23v2.37H.42v3.19h2.69V18h3.28z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <svg width="18" height="15" viewBox="0 0 18 15" fill="currentColor">
                  <path d="M18 1.77a7.3 7.3 0 01-2.12.6A3.78 3.78 0 0017.5.28a7.36 7.36 0 01-2.34.92A3.64 3.64 0 0012.46 0C10.42 0 8.76 1.7 8.76 3.8c0 .3.03.59.1.87A10.39 10.39 0 011.26.67a3.87 3.87 0 001.14 5.08 3.6 3.6 0 01-1.66-.47v.05c0 1.84 1.27 3.38 2.96 3.73a3.6 3.6 0 01-1.65.06 3.68 3.68 0 003.43 2.62A7.31 7.31 0 010 13.28 10.3 10.3 0 005.66 15c6.8 0 10.52-5.8 10.52-10.83 0-.17 0-.33-.01-.49A7.6 7.6 0 0018 1.77z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M3.58 16H.26V5.32h3.32V16zM1.92 3.86C.86 3.86 0 2.98 0 1.93S.86 0 1.92 0s1.92.86 1.92 1.93-.86 1.93-1.92 1.93zM16 16h-3.31v-5.2c0-1.24-.02-2.84-1.68-2.84-1.69 0-1.95 1.36-1.95 2.75V16H5.75V5.32h3.18v1.46h.05c.44-.86 1.53-1.77 3.15-1.77 3.37 0 3.99 2.28 3.99 5.25V16H16z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 1.44c2.14 0 2.39.01 3.23.05.78.04 1.2.16 1.48.27.37.14.64.32.92.6.28.28.46.55.6.92.11.28.23.7.27 1.48.04.84.05 1.1.05 3.24s-.01 2.4-.05 3.24c-.04.78-.16 1.2-.27 1.48-.14.37-.32.64-.6.92-.28.28-.55.46-.92.6-.28.11-.7.23-1.48.27-.84.04-1.1.05-3.23.05-2.14 0-2.4-.01-3.24-.05-.78-.04-1.2-.16-1.48-.27a2.49 2.49 0 01-.92-.6 2.49 2.49 0 01-.6-.92c-.11-.28-.23-.7-.27-1.48C1.45 10.4 1.44 10.14 1.44 8s.01-2.4.05-3.24c.04-.78.16-1.2.27-1.48.14-.37.32-.64.6-.92.28-.28.55-.46.92-.6.28-.11.7-.23 1.48-.27.84-.04 1.1-.05 3.24-.05M8 0C5.83 0 5.55.01 4.7.05c-.84.04-1.42.17-1.92.37-.52.2-.96.47-1.4.91-.44.44-.71.88-.91 1.4-.2.5-.33 1.08-.37 1.92C.01 5.55 0 5.83 0 8s.01 2.45.05 3.3c.04.84.17 1.42.37 1.92.2.52.47.96.91 1.4.44.44.88.71 1.4.91.5.2 1.08.33 1.92.37.85.04 1.13.05 3.35.05s2.5-.01 3.35-.05c.84-.04 1.42-.17 1.92-.37.52-.2.96-.47 1.4-.91.44-.44.71-.88.91-1.4.2-.5.33-1.08.37-1.92.04-.85.05-1.13.05-3.35s-.01-2.5-.05-3.35c-.04-.84-.17-1.42-.37-1.92-.2-.52-.47-.96-.91-1.4a3.9 3.9 0 00-1.4-.91c-.5-.2-1.08-.33-1.92-.37C10.5.01 10.22 0 8 0zm0 3.89a4.11 4.11 0 100 8.22 4.11 4.11 0 000-8.22zm0 6.78a2.67 2.67 0 110-5.34 2.67 2.67 0 010 5.34zm5.23-6.94a.96.96 0 11-1.92 0 .96.96 0 011.92 0z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Services</h4>
            <ul className={styles.links}>
              <li>
                <Link href="/services" className={styles.link}>
                  Product Design
                </Link>
              </li>
              <li>
                <Link href="/services" className={styles.link}>
                  Business Consulting
                </Link>
              </li>
              <li>
                <Link href="/services" className={styles.link}>
                  Custome Service
                </Link>
              </li>
              <li>
                <Link href="/services" className={styles.link}>
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link href="/services" className={styles.link}>
                  SEO Optimization
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Contact</h4>
            <ul className={styles.contactInfo}>
              <li>785 Main Street, 2nd Block<br />melbourne, australia</li>
              <li>
                <a href="mailto:support@gmail.com" className={styles.link}>
                  support@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+00012345688" className={styles.link}>
                  +000 (123) 456 88
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Newsletter</h4>
            <p className={styles.newsletterText}>
              Get Every Single Update to<br />
              Join Our Newsletter
            </p>
            <form className={styles.newsletterForm}>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>✉</span>
                <input
                  type="email"
                  placeholder="Email Address"
                  className={styles.newsletterInput}
                />
                <button type="submit" className={styles.newsletterButton}>
                  Sing Up »
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            Copy© {currentYear} Atsu. All Rights reserved
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy" className={styles.bottomLink}>
              Setting & Privacy
            </Link>
            <Link href="/faqs" className={styles.bottomLink}>
              Faqs
            </Link>
            <Link href="/contact" className={styles.bottomLink}>
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
