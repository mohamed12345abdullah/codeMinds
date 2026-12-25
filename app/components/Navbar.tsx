'use client'

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import ThemeToggle from './ThemeToggle';
import { BRAND_NAME, LOGO_URL, WHATSAPP_LABEL, WHATSAPP_TRIAL_URL, WHATSAPP_URL } from '../lib/site';

const links = [
    { href: '/', label: 'الرئيسية' },
    { href: '/#journey', label: 'المسار' },
    { href: '/courses', label: 'الكورسات' },
    { href: '/profile', label: 'حسابي' },
];

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    // A signed-in visitor never sees a signup link. The token is read after mount
    // for the same reason the theme toggle does it that way: localStorage does
    // not exist while the page is rendered on the server.
    const [isSignedIn, setIsSignedIn] = useState(false);

    useEffect(() => {
        try {
            setIsSignedIn(!!localStorage.getItem('token'));
        } catch {
            /* private mode: leave it as a visitor */
        }
    }, []);

    return (
        // The bar is always Arabic. Without an explicit dir it mirrors on any
        // page whose content is not already inside an RTL wrapper.
        <header className={styles.header} dir="rtl">
            <div className={styles.inner}>
                <Link href="/" className={styles.logo} aria-label={BRAND_NAME}>
                    <img src={LOGO_URL} alt={BRAND_NAME} className={styles.mark} width={38} height={38} />
                    <span className={styles.logoText}>{BRAND_NAME}</span>
                </Link>

                <nav className={styles.links}>
                    {links.map((l) => (
                        <Link key={l.href} href={l.href} className={styles.link}>{l.label}</Link>
                    ))}
                    <Link href="/login" className={styles.link}>دخول</Link>
                    {!isSignedIn && (
                        <Link href="/signup" className={`${styles.link} ${styles.signupLink}`}>
                            إنشاء حساب
                        </Link>
                    )}
                </nav>

                <span className={styles.spacer} />

                <div className={styles.actions}>
                    <ThemeToggle />
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.ghost}>
                        {WHATSAPP_LABEL}
                    </a>
                    <a href={WHATSAPP_TRIAL_URL} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                        احجز حصة تجريبية
                    </a>
                </div>

                {/* Below 1000px the text links are hidden, so signup gets its own
                    quiet control in the bar instead of living only in the menu. */}
                {!isSignedIn && (
                    <Link href="/signup" className={styles.mobileSignup}>إنشاء حساب</Link>
                )}

                <button
                    type="button"
                    className={styles.menuButton}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="القائمة"
                    aria-expanded={isMenuOpen}
                >
                    <span className={styles.menuIcon} />
                </button>
            </div>

            <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}>
                {links.map((l) => (
                    <Link key={l.href} href={l.href} className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                        {l.label}
                    </Link>
                ))}
                <Link href="/login" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>دخول</Link>
                {!isSignedIn && (
                    <Link href="/signup" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>إنشاء حساب</Link>
                )}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.mobileGhost}>
                    {WHATSAPP_LABEL}
                </a>
                <a href={WHATSAPP_TRIAL_URL} target="_blank" rel="noopener noreferrer" className={styles.mobilePrimary}>
                    احجز حصة تجريبية
                </a>
            </div>
        </header>
    );
}
