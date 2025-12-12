import React from 'react';
import Link from 'next/link';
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
              <h3 className={styles.logoMain}>Arsu</h3>
              <p className={styles.logoSub}>Information Technology</p>
            </div>
            <h4 className={styles.followTitle}>Follow</h4>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                f
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                🐦
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                in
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
                  Custom Service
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
              <li>785 Main Street, 2nd Block melbourne, australia</li>
              <li>
                <a href="mailto:support@gmail.com" className={styles.link}>
                  support@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+00012345688" className={styles.link}>
                  +000 (123) 45688
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Newsletter</h4>
            <p className={styles.newsletterText}>
              Get Every Single Update to Join Our Newsletter
            </p>
            <form className={styles.newsletterForm}>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>✉</span>
                <input
                  type="email"
                  placeholder="Email Address"
                  className={styles.newsletterInput}
                />
              </div>
              <button type="submit" className={styles.newsletterButton}>
                Sing Up »
              </button>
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
