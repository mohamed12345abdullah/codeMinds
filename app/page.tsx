'use client'

import Link from 'next/link';
import styles from './page.module.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useState, useEffect, useRef } from 'react';
import Courses from './courses/page';
import { sendIpApi } from './apis/auth';
import { getCourses } from './apis/course';
import NotificationPage from './notification/page';
import { FACEBOOK_URL, WHATSAPP_LABEL, WHATSAPP_TRIAL_URL, WHATSAPP_URL } from './lib/site';

// ─── Journey ──────────────────────────────────────────────────────────────────
// Four stages, one card on screen at a time. The rail, the train and the fade
// are driven by scroll progress on the sticky container below.
const stages = [
    {
        key: '6-9',
        age: '٦–٩',
        course: 'Scratch Jr',
        text: 'أول لمسة للبرمجة — الطفل يركّب بلوكس ويعمل حكاية متحركة بنفسه.',
        tags: ['بداية', 'بدون قراءة'],
    },
    {
        key: '10-13',
        age: '١٠–١٣',
        course: 'Scratch 3',
        text: 'ألعاب وقصص تفاعلية — الطفل يبني أول لعبة كاملة ويجربها بنفسه.',
        tags: ['تأسيس', 'مشروع نهائي'],
    },
    {
        key: '14-17',
        age: '١٤–١٧',
        course: 'MIT App Inventor',
        text: 'يعمل تطبيق موبايل حقيقي ويجربه على تليفونه — وده اللي بيحمّس الأطفال.',
        tags: ['تطبيقات', 'مشروع على الموبايل'],
    },
    {
        key: '18-20',
        age: '١٨–٢٠',
        course: 'Python / Web',
        text: 'كود حقيقي بإيده — بايثون أو HTML و CSS، ومشروع كامل في الآخر.',
        tags: ['كود حقيقي', 'جاهز للي بعده'],
    },
];

// ─── Trust strip ──────────────────────────────────────────────────────────────
const strip = [
    { b: '+٥٤٠٠', rest: ' متابع على فيسبوك' },
    { b: '٧', rest: ' كورسات من سكراتش للبايثون' },
    { b: '٥', rest: ' طلاب كحد أقصى' },
    { b: '١٠٠٪', rest: ' أونلاين لايف' },
];

// ─── Three steps ──────────────────────────────────────────────────────────────
const steps = [
    {
        title: 'كلّمنا على واتساب',
        text: 'قولنا سن الطفل ومستواه، ونرشحلك الكورس المناسب.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-4-.9L3 21l2-4.6A8.4 8.4 0 1 1 21 11.5z" />
            </svg>
        ),
    },
    {
        title: 'حصة تجريبية',
        text: 'الطفل يدخل حصة حقيقية ويشوف طريقة الشرح قبل أي دفع.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </svg>
        ),
    },
    {
        title: 'يبدأ المسار',
        text: 'ميعاد ثابت أسبوعي، ومتابعة تاسكات لحد المشروع النهائي.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M20 6L9 17l-5-5" />
            </svg>
        ),
    },
];

// ─── Videos ───────────────────────────────────────────────────────────────────
// Three clips from the Code Minds channel. Nothing autoplays: the parent sees a
// thumbnail and an Arabic title, and the video only loads on click. Captions are
// first names only: this page is public and the students are children.
const videos = [
    { id: '6BHrCLCnj8A', title: 'مشروع الطالب أحمد — كورس Scratch 3' },
    { id: '3EQdyYmTaP4', title: 'مشروع الآلة الحاسبة — محمد' },
    { id: 'lraKW0j1T3c', title: 'شرح الدالة التكرارية Recursion — نور' },
];

enum notificationStatus { success = "success", error = "error", warning = "warning" }

export default function HomePage() {
    const [notifi, setNotifi] = useState({ text: '', status: notificationStatus.success, k: Date.now() });
    const [hasCourses, setHasCourses] = useState(false);
    const [progress, setProgress] = useState(0);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        sendIpApi("home");
    }, []);

    // The courses section shows its own Arabic empty state while the list is empty.
    useEffect(() => {
        let cancelled = false;
        getCourses()
            .then((result) => {
                if (cancelled || result instanceof Error) return;
                const list = Array.isArray(result?.data) ? result.data : [];
                setHasCourses(list.length > 0);
            })
            .catch(() => { /* the courses section already shows the empty state */ });
        return () => { cancelled = true; };
    }, []);

    // Scroll progress for the journey. Skipped entirely for reduced motion,
    // where the CSS shows the four stages stacked instead.
    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let frame = 0;
        const measure = () => {
            frame = 0;
            const rect = el.getBoundingClientRect();
            const span = rect.height - window.innerHeight;
            const value = span > 0 ? (-rect.top) / span : 0;
            setProgress(Math.min(1, Math.max(0, value)));
        };
        const onScroll = () => {
            if (frame) return;
            frame = requestAnimationFrame(measure);
        };

        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    // Which stage is on screen. Exactly one card is visible at every progress
    // value: the active card is fully opaque, every other card is hidden. The
    // old version faded each card in over the first 18% of its stage and out
    // over the last 16%, which left the panel blank on arrival and blank again
    // at every handover.
    const scaled = Math.min(progress * stages.length, stages.length - 0.0001);
    const activeStage = Math.min(stages.length - 1, Math.floor(scaled));

    const cardOpacity = (index: number) => (index === activeStage ? 1 : 0);

    return (
        <div className={`${styles.container} cm-theme`}>
            <Navbar />

            {/* ── Hero ──────────────────────────────────────────────── */}
            <section className={styles.hero}>
                <div className={styles.wrap}>
                    <div className={styles.heroText}>
                        <span className={styles.pill}>أكاديمية برمجة للأطفال — أونلاين لايف</span>
                        <h1 className={styles.title}>
                            مسار واضح لابنك<br />
                            من <span className={styles.titleAccent}>٦ لـ ٢٠ سنة</span>
                        </h1>
                        <p className={styles.sub}>
                            مش كورس وخلاص. مسار كامل: كل سن ليه الكورس المناسب، والطفل بيتنقل من مستوى
                            للتاني لحد ما يكتب كود بنفسه.
                        </p>
                        <div className={styles.cta}>
                            <a href="#journey" className={styles.btnPrimary}>شوف مسار ابنك</a>
                            <a href={WHATSAPP_TRIAL_URL} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
                                احجز حصة تجريبية
                            </a>
                        </div>
                        <div className={styles.chips}>
                            <span className={styles.chip}>✓ حصص لايف أونلاين</span>
                            <span className={styles.chip}>✓ ٥ طلاب كحد أقصى</span>
                            <span className={styles.chip}>✓ شهادة لكل مستوى</span>
                        </div>
                    </div>

                    <div className={styles.heroArt}>
                        <div className={styles.codeCard}>
                            <div><b>print</b>(&quot;أهلاً يا بطل&quot;)</div>
                            <div><b>for</b> i <b>in</b> range(3):</div>
                            <div>&nbsp;&nbsp;&nbsp;&nbsp;<b>print</b>(&quot;أنا ببرمج!&quot;)</div>
                        </div>
                        <div className={styles.badge}>مشروع الطفل الأول في ٤ حصص</div>
                    </div>
                </div>
            </section>

            {/* ── Trust strip ───────────────────────────────────────── */}
            <div className={styles.strip}>
                <div className={styles.stripInner}>
                    {strip.map((item) => (
                        <span key={item.rest} className={styles.stripItem}>
                            <b>{item.b}</b>{item.rest}
                        </span>
                    ))}
                </div>
            </div>

            {/* ── Journey ───────────────────────────────────────────── */}
            <section className={styles.journey} id="journey">
                <div className={styles.wrap}>
                    <div className={styles.head}>
                        <div className={styles.kicker}>المسار</div>
                        <h2 className={styles.headH2}>ابنك بيبدأ منين وبيوصل لفين</h2>
                        <p className={styles.headP}>كل ما تنزل، تشوف السن اللي بعده والكورس اللي هياخده.</p>
                    </div>
                </div>

                <div className={styles.journeyTrack} ref={trackRef}>
                    <div className={styles.journeySticky}>
                        <div className={styles.journeyInner}>
                            <div className={styles.rail} aria-hidden="true">
                                <span className={styles.railLine} />
                                {stages.map((stage, i) => (
                                    <span
                                        key={stage.key}
                                        className={`${styles.node} ${i === activeStage ? styles.nodeOn : ''}`}
                                        style={{ top: `${(i + 0.5) * (100 / stages.length)}%` }}
                                    />
                                ))}
                                <span className={styles.train} style={{ top: `${progress * 100}%` }}>
                                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="5" y="3" width="14" height="13" rx="4" />
                                        <circle cx="9" cy="9" r="1.3" fill="currentColor" stroke="none" />
                                        <circle cx="15" cy="9" r="1.3" fill="currentColor" stroke="none" />
                                        <path d="M8 19l-2 2M16 19l2 2M5 16h14" />
                                    </svg>
                                </span>
                            </div>

                            {stages.map((stage, i) => (
                                <div
                                    key={stage.key}
                                    className={`${styles.stage} ${i === activeStage ? styles.stageOn : ''}`}
                                    style={{ opacity: cardOpacity(i) }}
                                    aria-hidden={i !== activeStage}
                                >
                                    <div className={styles.stageAge}>
                                        <div className={styles.stageAgeNum}>{stage.age}</div>
                                        <div className={styles.stageAgeLabel}>سنة</div>
                                    </div>
                                    <article className={styles.stageCard}>
                                        <span className={styles.cardAge}>{stage.age} سنة</span>
                                        <h3>{stage.course}</h3>
                                        <p>{stage.text}</p>
                                        <div className={styles.stageTags}>
                                            {stage.tags.map((t) => (
                                                <span key={t} className={styles.tag}>{t}</span>
                                            ))}
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                        <div className={styles.hint}>كمّل نزول ↓</div>
                    </div>
                </div>
            </section>

            {/* ── Courses ───────────────────────────────────────────── */}
            <section className={styles.section} id="courses">
                <div className={styles.wrap}>
                    <div className={styles.head}>
                        <div className={styles.kicker}>الكورسات</div>
                        <h2 className={styles.headH2}>اختر الكورس المناسب</h2>
                    </div>
                    <Courses embedded />
                    {hasCourses && (
                        <div className={styles.coursesCta}>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                                {WHATSAPP_LABEL}
                            </a>
                        </div>
                    )}
                </div>
            </section>

            {/* ── Videos ────────────────────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.wrap}>
                    <div className={styles.head}>
                        <div className={styles.kicker}>شاهد وتعلّم</div>
                        <h2 className={styles.headH2}>مشاريع من طلابنا</h2>
                    </div>
                    <div className={styles.videoGrid}>
                        {videos.map((video) => (
                            <VideoCard key={video.id} video={video} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Three steps ───────────────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.wrap}>
                    <div className={styles.head}>
                        <div className={styles.kicker}>إزاي بيمشي</div>
                        <h2 className={styles.headH2}>٣ خطوات وابنك يبدأ</h2>
                    </div>
                    <div className={styles.grid3}>
                        {steps.map((step) => (
                            <div key={step.title} className={styles.card2}>
                                <div className={styles.icon}>{step.icon}</div>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WhatsApp band ─────────────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.wrap}>
                    <div className={styles.band}>
                        <div>
                            <h2>جاهز تبدأ بابنك؟</h2>
                            <p>ابعتلنا على واتساب وقولنا سنه، ونرشحلك الكورس المناسب في دقايق.</p>
                        </div>
                        <div className={styles.bandActions}>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                                {WHATSAPP_LABEL}
                            </a>
                            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={styles.bandSocial}>
                                تابعنا على فيسبوك
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <NotificationPage {...notifi} />
        </div>
    );
}

// ─── Video Card ───────────────────────────────────────────────────────────────
// Thumbnail first, iframe only after the parent clicks. No autoplay on load.
function VideoCard({ video }: { video: { id: string; title: string } }) {
    const [playing, setPlaying] = useState(false);
    return (
        <div className={styles.videoCard}>
            <div className={styles.videoFrame}>
                {playing ? (
                    <iframe
                        src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                ) : (
                    <button
                        type="button"
                        className={styles.videoThumb}
                        onClick={() => setPlaying(true)}
                        aria-label={`تشغيل الفيديو: ${video.title}`}
                    >
                        <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt={video.title} />
                        <span className={styles.playBtn} aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </span>
                    </button>
                )}
            </div>
            <p className={styles.videoTitle}>{video.title}</p>
        </div>
    );
}
