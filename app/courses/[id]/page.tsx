import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { back_end_base_url } from '@/config/config';
import { formatCoursePrice } from '../../lib/price';
import { WHATSAPP_LABEL, WHATSAPP_TRIAL_URL, WHATSAPP_URL } from '../../lib/site';
import styles from './course.module.css';

// One page per course, rendered on the server so the URL can be shared and
// indexed. The id is the course's own Mongo _id, the same string the courses
// list already receives from the API.
//
// GET /api/courses/:id currently answers 500 (a populate error on the backend),
// so this page reads the list and picks the course out of it. That also keeps
// it to one request instead of two.
type Group = {
    _id: string;
    name: string;
    startDate: string;
    endDate: string;
    availableSeats: number;
    totalSeats: number;
};

type Course = {
    _id: string;
    title: string;
    description: string;
    price: number | null;
    imageUrl: string;
    isOpen: boolean;
    availableGroups?: Group[] | null;
};

const baseUrl = `${back_end_base_url}api`;

// Courses change in the admin a few times a season; five minutes of cache keeps
// the page fast without making him wait for a deploy to see an edit.
export const revalidate = 300;

async function getCourses(): Promise<Course[]> {
    try {
        const response = await fetch(`${baseUrl}/courses`, { next: { revalidate: 300 } });
        if (!response.ok) return [];
        const json = await response.json();
        return Array.isArray(json?.data) ? json.data : [];
    } catch {
        return [];
    }
}

async function getCourse(id: string): Promise<Course | null> {
    const courses = await getCourses();
    return courses.find((course) => course._id === id) ?? null;
}

function firstLine(description: string): string {
    return (description || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 160);
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const course = await getCourse(id);

    if (!course) {
        return { title: 'الكورس مش موجود | Code Minds' };
    }

    const description = firstLine(course.description);
    return {
        title: `${course.title} | Code Minds`,
        description,
        openGraph: {
            title: `${course.title} | Code Minds`,
            description,
            type: 'website',
            images: course.imageUrl ? [course.imageUrl] : undefined,
        },
    };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const course = await getCourse(id);

    if (!course) {
        notFound();
    }

    return (
        <>
            <div className="cm-theme" dir="rtl" lang="ar">
            <Navbar />
            <main className={styles.page}>
                <div className={styles.wrap}>
                    <nav className={styles.crumbs} aria-label="مسار التنقل">
                        <Link href="/courses">الكورسات</Link>
                        <span aria-hidden="true">/</span>
                        <span>{course.title}</span>
                    </nav>

                    <div className={styles.hero}>
                        <div className={styles.heroText}>
                            <span className={`${styles.badge} ${course.isOpen ? styles.badgeOpen : styles.badgeClosed}`}>
                                {course.isOpen ? 'متاح للتسجيل' : 'التسجيل مقفول'}
                            </span>
                            <h1 className={styles.title}>{course.title}</h1>
                            <p className={styles.price}>{formatCoursePrice(course.price)}</p>
                            <div className={styles.cta}>
                                <a
                                    href={WHATSAPP_TRIAL_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.btnPrimary}
                                >
                                    احجز حصة تجريبية
                                </a>
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.btnGhost}
                                >
                                    {WHATSAPP_LABEL}
                                </a>
                            </div>
                        </div>
                        {course.imageUrl && (
                            <div className={styles.heroImage}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={course.imageUrl} alt={course.title} />
                            </div>
                        )}
                    </div>

                    {/* pre-line keeps the line breaks the admin typed: the course
                        text is written as spaced blocks, not as one paragraph. */}
                    <div className={styles.description}>{course.description}</div>

                    <div className={styles.back}>
                        <Link href="/courses">شوف كل الكورسات</Link>
                    </div>
                </div>
            </main>
            <Footer />
            </div>
        </>
    );
}
