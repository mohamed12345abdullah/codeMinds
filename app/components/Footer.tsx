'use client';
import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.footerSection}>
                    <h3>About Us</h3>
                    <p>Learn without limits with our comprehensive courses and expert instructors.</p>
                </div>
                
                <div className={styles.footerSection}>
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link href="/courses">Courses</Link></li>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                        <li><Link href="/terms">Terms & Conditions</Link></li>
                    </ul>
                </div>

                <div className={styles.footerSection}>
                    <h3>Contact Us</h3>
                    <ul>
                        <li>Email: codeminds1124@gmail.com</li>
                        <li>Phone: 01125713724</li>
                        <li>WhatsApp: <a href="https://wa.me/201125713724" target="_blank" style={{textDecoration: 'none'}} title="Chat on WhatsApp" rel="noopener noreferrer">Chat on WhatsApp</a></li>
                    </ul>
                </div>
            </div>
            <div className={styles.footerBottom}>
                <p>&copy; {new Date().getFullYear()} Code Minds. All rights reserved.</p>
            </div>
        </footer>
    );
}
