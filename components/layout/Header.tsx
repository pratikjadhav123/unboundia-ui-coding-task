'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.scss';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (item: string) => {
    setOpenDropdown(openDropdown === item ? null : item);
  };

  const navItems = [
    { label: 'Home', href: '/', hasDropdown: false },
    { label: 'Clients', href: '/clients', hasDropdown: true },
    { label: 'Services', href: '/services', hasDropdown: true },
    { label: 'Projects', href: '/projects', hasDropdown: true },
    { label: 'About', href: '/about', hasDropdown: true },
    { label: 'Contact', href: '/contact', hasDropdown: false },
  ];

  return (
    <header className={`${styles.header} ${className || ''}`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <span className={styles.logoMain}>Arsu</span>
            <span className={styles.logoSub}>Information Technology</span>
          </Link>
        </div>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          {navItems.map((item) => (
            <div key={item.label} className={styles.navItem}>
              <Link 
                href={item.href} 
                className={styles.navLink}
                onClick={() => !item.hasDropdown && setIsMenuOpen(false)}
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
