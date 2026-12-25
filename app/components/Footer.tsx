'use client';
import styles from './Footer.module.css';
import Link from 'next/link';
import { BRAND_NAME, FACEBOOK_URL, LOGO_URL, WHATSAPP_LABEL, WHATSAPP_URL } from '../lib/site';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.brand}>
                    <img src={LOGO_URL} alt={BRAND_NAME} className={styles.mark} width={40} height={40} />
                    <div>
                        <div className={styles.name}>{BRAND_NAME}</div>
                        <p className={styles.tagline}>أكاديمية برمجة للأطفال أونلاين — من ٦ لـ ٢٠ سنة.</p>
                    </div>
                </div>

                <div className={styles.links}>
                    <Link href="/courses">الكورسات</Link>
                    <Link href="/about">عننا</Link>
                    <Link href="/contact">اتصل بنا</Link>
                    <Link href="/terms">الشروط والأحكام</Link>
                </div>

                <div className={styles.contact}>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{WHATSAPP_LABEL}</a>
                    <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">صفحتنا على فيسبوك</a>
                    <span className={styles.phone}>تليفون: 01125713724</span>
                </div>
            </div>

            <div className={styles.bottom}>
                <span dir="ltr">&copy; {new Date().getFullYear()} {BRAND_NAME}</span>
                {' — '}
                جميع الحقوق محفوظة.
            </div>
        </footer>
    );
}
