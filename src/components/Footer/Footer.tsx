import React from 'react';
import { Icon } from '../Icon/Icon';
import styles from './Footer.module.scss';

const SITE = 'https://www.phpmyfaq.de';

// Evaluated once per module load, not on every render.
const currentYear = new Date().getFullYear();

export const Footer: React.FC = () => {
    return (
        <>
            <section className={styles.topFooter}>
                <div className={styles.container}>
                    <h2 className="visually-hidden">Other interesting links</h2>
                    <div className={styles.footerGrid}>
                        <div>
                            <h3>Getting started</h3>
                            <ul>
                                <li>
                                    <a href={`${SITE}/download`}>Download</a>
                                </li>
                                <li>
                                    <a href={`${SITE}/documentation`}>Documentation</a>
                                </li>
                                <li>
                                    <a href={`${SITE}/support`}>Support</a>
                                </li>
                                <li>
                                    <a href={`${SITE}/security`}>Security</a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3>Misc</h3>
                            <ul>
                                <li>
                                    <a href={`${SITE}/terms`}>Terms of Service</a>
                                </li>
                                <li>
                                    <a href={`${SITE}/imprint`}>Imprint</a>
                                </li>
                                <li>
                                    <a href={`${SITE}/privacy`}>Privacy Notice</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={styles.socialSection}>
                        <h3>Get Connected</h3>
                        <ul className={styles.socialIcons}>
                            <li>
                                <a
                                    rel="nofollow noreferrer"
                                    target="_blank"
                                    href="https://github.com/thorsten/phpMyFAQ"
                                    aria-label="phpMyFAQ at Github"
                                >
                                    <Icon name="brand-github" />
                                </a>
                            </li>
                            <li>
                                <a
                                    rel="nofollow noreferrer"
                                    target="_blank"
                                    href="https://www.facebook.com/phpMyFAQ/"
                                    aria-label="phpMyFAQ at Facebook"
                                >
                                    <Icon name="brand-facebook" />
                                </a>
                            </li>
                            <li>
                                <a
                                    rel="nofollow noreferrer"
                                    target="_blank"
                                    href="https://discord.gg/wszhTceuNM"
                                    aria-label="phpMyFAQ Discord Community"
                                >
                                    <Icon name="brand-discord" />
                                </a>
                            </li>
                            <li>
                                <a rel="nofollow" href="mailto:thorsten@phpmyfaq.de" aria-label="Mail me!">
                                    <Icon name="envelope" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <footer className={styles.footer}>
                <div className={styles.container}>
                    <small className={styles.copyright}>
                        &copy; 2001-{currentYear} | Developed with <Icon name="heart" /> by Thorsten Rinne and the
                        phpMyFAQ Team | All rights reserved.
                    </small>
                </div>
            </footer>
        </>
    );
};
