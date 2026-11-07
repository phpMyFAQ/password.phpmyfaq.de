import React, { useState } from 'react';
import { Icon } from '../Icon/Icon';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Header.module.scss';

const SITE = 'https://www.phpmyfaq.de';

const navLinks = [
    { label: 'Features', href: `${SITE}/features` },
    { label: 'Documentation', href: `${SITE}/documentation` },
    { label: 'Support', href: `${SITE}/support` },
    { label: 'Download', href: `${SITE}/download` },
];

export const Header: React.FC = () => {
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.headerContent}>
                    <div className={styles.logo}>
                        <a href={`${SITE}/`}>
                            <img src="/logo-transparent.svg" width={199} height={50} alt="Logo of phpMyFAQ" />
                        </a>
                        <span className="visually-hidden">phpMyFAQ</span>
                    </div>

                    <div className={styles.navContainer}>
                        <nav aria-label="Main navigation">
                            <button
                                className={styles.navToggle}
                                onClick={() => setIsNavOpen(!isNavOpen)}
                                aria-controls="navbar-collapse"
                                aria-expanded={isNavOpen}
                                aria-label="Toggle navigation"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </svg>
                            </button>

                            <ul id="navbar-collapse" className={`${styles.nav} ${isNavOpen ? styles.show : ''}`}>
                                {navLinks.map(({ label, href }) => (
                                    <li key={href} className={styles.navItem}>
                                        <a href={href}>{label}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className={styles.themeToggleContainer}>
                            <a
                                className={styles.githubLink}
                                href="https://github.com/thorsten/phpMyFAQ"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="phpMyFAQ on GitHub"
                                title="phpMyFAQ on GitHub"
                            >
                                <Icon name="brand-github" />
                            </a>
                            <ThemeToggle />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
