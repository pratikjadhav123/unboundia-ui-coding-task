'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.scss';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Check if it's an anchor link on the same page
    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.replace('/#', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', href: '/', hasDropdown: false },
    { label: 'Clients', href: '/#partners', hasDropdown: false },
    { label: 'Services', href: '/#services', hasDropdown: false },
    { label: 'Projects', href: '/#projects', hasDropdown: false },
    { label: 'About', href: '/#about', hasDropdown: false },
    { label: 'Contact', href: '/#contact', hasDropdown: false },
  ];

  return (
    <header className={`${styles.header} ${className || ''}`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <Image
              src="/logo.png"
              alt="ATSU Information Technology"
              width={100}
              height={40}
              quality={90}
              className={styles.logoImage}
            />
          </Link>
        </div>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          {navItems.map((item) => (
            <div key={item.label} className={styles.navItem}>
              <Link 
                href={item.href} 
                className={styles.navLink}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
                {item.hasDropdown && (
                  <span className={styles.dropdownIcon}>▼</span>
                )}
              </Link>
            </div>
          ))}
        </nav>

        <button
          className={styles.menuToggle}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className={styles.menuIcon}></span>
          <span className={styles.menuIcon}></span>
          <span className={styles.menuIcon}></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
