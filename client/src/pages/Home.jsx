import { useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import backgroundVideo from '../assets/background.mp4';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
    {
        icon: '⚡', title: 'Zero Waiting',
        desc: 'Pre-order your favorite food parcel and grab it instantly at our express counters without waiting in line.',
        img: '/food-images/Masala dosa.jpeg',
    },
    {
        icon: '🔒', title: 'Fresh & Warm',
        desc: 'Insulated, tamper-proof packaging keeps your biryani, meals, and parottas piping-hot and fresh.',
        img: '/food-images/meals.jpg',
    },
    {
        icon: '🛵', title: 'Delivery on Demand',
        desc: 'Can\'t make it to the restaurant? Our express riders will deliver your hot food parcel directly to your door.',
        img: '/food-images/Mutton-Kulambu.jpg',
    },
];

const TESTIMONIALS = [
    { name: 'Karthik R.', role: 'Chennai', text: 'Bypassed a 40-minute Sunday line at my favorite Biryani hotel! Pre-ordered, walked in, grabbed the hot parcel, and walked out in 10 seconds.' },
    { name: 'Meena S.', role: 'Coimbatore', text: 'Love the secure, spill-proof packaging. My curry and parotta parcels arrived steaming hot and completely leak-free!' },
    { name: 'Raj V.', role: 'Madurai', text: 'Perfect for busy lunch breaks. I order from my office, walk to the mess, skip the entire queue, and get my meals instantly.' },
    { name: 'Anitha K.', role: 'Salem', text: 'The express food parcel pickup is extremely smooth, and the live status tracking tells me exactly when it\'s packed.' },
    { name: 'Vijay P.', role: 'Trichy', text: 'Incredible app! Great for getting family dinners packed from premium hotels. Bypasses all peak-hour counter crowds.' },
    { name: 'Priya M.', role: 'Tirunelveli', text: 'Outstanding food parcel app! Pre-ordered hot Halwa and meals, skipped the massive queue, and got it in a flash.' },
];

const Home = () => {
    const navigate = useNavigate();
    const heroTitleRef = useRef(null);
    const heroSubRef = useRef(null);
    const heroBtnsRef = useRef(null);
    const scrollIndicatorRef = useRef(null);
    const storyRef = useRef(null);
    const storyBgRef = useRef(null);
    const ctaRef = useRef(null);
    const ctaBgRef = useRef(null);
    const footerRef = useRef(null);

    useEffect(() => {
        let ctx;

        // Use a short timeout to ensure the DOM is fully painted and Lenis is ready before calculating ScrollTrigger positions.
        const timer = setTimeout(() => {
            ctx = gsap.context(() => {
                // ── HERO: simple opacity + y, no rotateX ─────────────────
                const words = heroTitleRef.current?.querySelectorAll('.word');
                if (words && words.length > 0) {
                    gsap.set(words, { y: 60, opacity: 0 });
                }
                if (heroSubRef.current && heroBtnsRef.current && scrollIndicatorRef.current) {
                    gsap.set([heroSubRef.current, heroBtnsRef.current, scrollIndicatorRef.current], { opacity: 0, y: 24 });
                }

                const tl = gsap.timeline({ delay: 0.2 });
                if (words && words.length > 0) {
                    tl.to(words, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12 });
                }

                if (heroSubRef.current) tl.to(heroSubRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4');
                if (heroBtnsRef.current) tl.to(heroBtnsRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5');
                if (scrollIndicatorRef.current) tl.to(scrollIndicatorRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3');

                // ── STORY: scrub timeline (no onUpdate, GPU only) ─────────
                if (storyRef.current && storyBgRef.current) {
                    const storyTl = gsap.timeline({
                        scrollTrigger: {
                            trigger: storyRef.current,
                            start: 'top top',
                            end: '+=180%',
                            pin: true,
                            scrub: 0.8,
                            anticipatePin: 1,
                        },
                    });
                    storyTl
                        .fromTo(storyBgRef.current, { scale: 1.2 }, { scale: 1, ease: 'none' })
                        .fromTo('.story-line', { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.15, ease: 'power1.out' }, 0.1)
                        .fromTo('.story-stats', { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.4);
                }

                // ── FEATURES: alternating slide in ───────────────────────
                const featureCards = gsap.utils.toArray('.feature-card');
                if (featureCards.length > 0) {
                    featureCards.forEach((card, i) => {
                        gsap.fromTo(card,
                            { opacity: 0, x: i % 2 === 0 ? -70 : 70 },
                            {
                                opacity: 1, x: 0, duration: 0.85, ease: 'power2.out',
                                scrollTrigger: {
                                    trigger: card, start: 'top 88%',
                                    toggleActions: 'play none none reverse',
                                },
                            }
                        );
                    });
                }

                // ── CTA: parallax bg only (no text skew) ─────────────────
                if (ctaRef.current && ctaBgRef.current) {
                    gsap.to(ctaBgRef.current, {
                        yPercent: 15, ease: 'none',
                        scrollTrigger: {
                            trigger: ctaRef.current,
                            start: 'top bottom', end: 'bottom top', scrub: 1,
                        },
                    });
                    gsap.fromTo('.cta-animate',
                        { opacity: 0, y: 50 },
                        {
                            opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.12,
                            scrollTrigger: {
                                trigger: ctaRef.current, start: 'top 72%',
                                toggleActions: 'play none none reverse',
                            },
                        }
                    );
                }

                // ── FOOTER stagger ────────────────────────────────────────
                if (footerRef.current) {
                    gsap.fromTo('.footer-col',
                        { opacity: 0, y: 35 },
                        {
                            opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1,
                            scrollTrigger: {
                                trigger: footerRef.current, start: 'top 88%',
                                toggleActions: 'play none none reverse',
                            },
                        }
                    );
                }

                ScrollTrigger.refresh();
            });
        }, 100);

        return () => {
            clearTimeout(timer);
            if (ctx) ctx.revert();
        };
    }, []);

    return (
        <div className="immersive-page">
            {/* ── HERO ── */}
            <section className="hero-section">
                <div className="hero-video-wrap">
                    <video autoPlay loop muted playsInline className="hero-video">
                        <source src={backgroundVideo} type="video/mp4" />
                    </video>
                    <div className="hero-overlay" />
                    <div className="hero-grain" />
                </div>
                <div className="orb orb-1" /><div className="orb orb-2" />

                <div className="hero-content">
                    <h1 ref={heroTitleRef} className="hero-title">
                        <div className="title-row">
                            {['Pack', 'Your', 'Taste.'].map((w, i) => (
                                <span key={i} className="word-wrap">
                                    <span className="word">{w}</span>
                                </span>
                            ))}
                        </div>
                        <div className="title-row">
                            {['Skip', 'the', 'Queue.'].map((w, i) => (
                                <span key={i} className="word-wrap">
                                    <span className="word">{w}</span>
                                </span>
                            ))}
                        </div>
                    </h1>
                    <p ref={heroSubRef} className="hero-sub">
                        Pre-order food parcels from premium local hotels and skip the counter queues completely.<br />
                        Walk in and pick up instantly—or get fast doorstep delivery if you prefer!
                    </p>
                    <div ref={heroBtnsRef} className="hero-btns">
                        <button className="btn-primary" onClick={() => navigate('/menu')}>
                            Order Takeaway <span className="btn-arrow">→</span>
                        </button>
                        <button className="btn-ghost" onClick={() => navigate('/menu')}>
                            Explore Hotels
                        </button>
                    </div>
                </div>
                <div ref={scrollIndicatorRef} className="scroll-indicator">
                    <div className="scroll-line" /><span>Scroll</span>
                </div>
            </section>

            {/* ── STORY PINNED ── */}
            <section ref={storyRef} className="story-section">
                <div ref={storyBgRef} className="story-bg">
                    <img
                        src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1920&q=80"
                        alt="South Indian thali"
                        className="story-bg-img"
                    />
                    <div className="story-overlay" />
                </div>
                <div className="story-content">
                    <div className="story-text">
                        <p className="story-line story-eyebrow">Our Network</p>
                        <h2 className="story-line story-heading">A Legacy of<br /><em>Fresh Food Takeaway</em></h2>
                        <p className="story-line story-body">
                            Born in Tamil Nadu, QuickParcel was built on a simple dream —
                            to help you skip long restaurant counter queues and get your hot food parcels instantly.
                            We connect you with premium hotels and mess halls, preparing and double-sealing your meals so you can pre-order, walk in, grab and go!
                        </p>
                        <Link to="/about" className="story-line story-link">Learn our story <span>→</span></Link>
                    </div>
                    <div className="story-stats">
                        {[['50+', 'Partner Hotels'], ['100K+', 'Queues Skipped'], ['10 Sec', 'Avg. Counter Grab']].map(([num, label]) => (
                            <div key={label} className="stat-item">
                                <span className="stat-num">{num}</span>
                                <span className="stat-label">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section className="features-section">
                <div className="section-header">
                    <span className="section-eyebrow">Why QuickParcel</span>
                    <h2 className="section-title">Built for the<br /><em>South Indian Soul</em></h2>
                </div>
                <div className="features-grid">
                    {FEATURES.map((f, i) => (
                        <div key={i} className="feature-card">
                            <div className="feature-img-wrap">
                                <img src={f.img} alt={f.title} className="feature-img" />
                                <div className="feature-img-overlay" />
                            </div>
                            <div className="feature-body">
                                <span className="feature-icon">{f.icon}</span>
                                <h3 className="feature-title">{f.title}</h3>
                                <p className="feature-desc">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── MENU CTA ── */}
            <section ref={ctaRef} className="cta-section">
                <div ref={ctaBgRef} className="cta-bg">
                    <img
                        src="/food-images/Chicken briyani.avif"
                        alt="South Indian biryani"
                        className="cta-bg-img"
                    />
                    <div className="cta-overlay" />
                </div>
                <div className="cta-content">
                    <span className="cta-animate cta-eyebrow">Pre-Order, Grab & Go</span>
                    <h2 className="cta-animate cta-heading">
                        Skip the Queue,<br /><span className="gradient-text">Get Your Parcel</span>
                    </h2>
                    <p className="cta-animate cta-body">
                        Stop wasting your lunch breaks standing in crowded lines. Pre-order your favorite South Indian meals, biryani, or snacks, walk past the queue, and grab your piping-hot parcel instantly!
                    </p>
                    <button className="cta-animate cta-btn" onClick={() => navigate('/menu')}>
                        <span>Explore Partner Hotels</span>
                        <span className="cta-btn-arrow">→</span>
                    </button>
                </div>
            </section>

            {/* ── TESTIMONIALS MARQUEE ── */}
            <section className="marquee-section">
                <div className="section-header">
                    <span className="section-eyebrow">Testimonials</span>
                    <h2 className="section-title">What Tamil Nadu<br /><em>Is Saying</em></h2>
                </div>
                <div className="marquee-track-wrap">
                    <div className="marquee-track">
                        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                            <div key={i} className="marquee-card">
                                <div className="marquee-stars">{'★'.repeat(5)}</div>
                                <p className="marquee-text">"{t.text}"</p>
                                <div className="marquee-author">
                                    <span className="marquee-name">{t.name}</span>
                                    <span className="marquee-role">{t.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer ref={footerRef} className="site-footer">
                <div className="footer-grid">
                    <div className="footer-col footer-brand">
                        <h3 className="footer-logo">QuickParcel</h3>
                        <p>Pre-order food parcels from legendary hotels and mess halls, skip long queues, or get hot food delivered to your door.</p>
                        <div className="footer-socials">
                            {['I', 'T', 'F'].map((s, i) => <a key={i} href="#" className="social-link">{s}</a>)}
                        </div>
                    </div>
                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/menu">Parcel Hubs</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4 className="footer-heading">Contact</h4>
                        <ul className="footer-links">
                            <li>📍 12 Anna Salai, Chennai</li>
                            <li>📞 +91 98765 43210</li>
                            <li>✉️ support@quickparcel.in</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4 className="footer-heading">Availability</h4>
                        <ul className="footer-links">
                            <li>Mon – Sun: 6 AM – 12 AM</li>
                            <li>Instant pick up & doorstep delivery</li>
                        </ul>
                        <button className="footer-cta" onClick={() => navigate('/menu')}>Order Takeaway →</button>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2026 QuickParcel. All rights reserved.</span>
                    <span>Made with ❤️ in Tamil Nadu</span>
                </div>
            </footer>
        </div>
    );
};

export default Home;
