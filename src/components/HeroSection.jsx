import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import img from "../../src/assets/hero-object.png"
import blob from "../../src/assets/blob-img.avif"

gsap.registerPlugin(ScrollTrigger);

const STATS = [
    { value: '98%', label: 'Client Satisfaction', color: '#5B21B6' },
    { value: '3.2×', label: 'Revenue Growth', color: '#0284C7' },
    { value: '150+', label: 'Projects Delivered', color: '#D97706' },
    { value: '12yr', label: 'Industry Experience', color: '#059669' },
];

export default function HeroSection() {
    const sectionRef = useRef(null);
    const orbRef = useRef(null);
    const blob1Ref = useRef(null);
    const blob2Ref = useRef(null);
    const bgIcon1Ref = useRef(null);
    const bgIcon2Ref = useRef(null);
    const bgIcon3Ref = useRef(null);
    const bgIcon4Ref = useRef(null);
    const bgIcon5Ref = useRef(null);
    const bgIcon6Ref = useRef(null);
    const badgeRef = useRef(null);
    const headlineRef = useRef(null);
    const subtitleRef = useRef(null);
    const ctaRef = useRef(null);
    const statsRef = useRef(null);
    const scrollIndRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const titleParts = headlineRef.current.querySelectorAll('.block, .line-outline, .line-gradient');

            gsap.set([blob1Ref.current, blob2Ref.current], { autoAlpha: 0 });
            gsap.set(badgeRef.current, { autoAlpha: 0, y: -14 });
            gsap.set(titleParts, { autoAlpha: 0, y: 55, rotate: 5 });
            gsap.set(subtitleRef.current, { autoAlpha: 0, y: 22 });
            gsap.set(ctaRef.current, { autoAlpha: 0, y: 18 });
            gsap.set('.stat-card', { autoAlpha: 0, y: 30, scale: 0.95 });
            gsap.set(orbRef.current, { autoAlpha: 0, scale: 0.8, rotation: -15 });
            gsap.set('.hero-bg-icon', { autoAlpha: 0, scale: 0 });
            gsap.set(scrollIndRef.current, { autoAlpha: 0, y: 8 });

            const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 });

            tl
                .to([blob1Ref.current, blob2Ref.current],
                    { autoAlpha: 1, duration: 1.5, stagger: 0.25 }, 0)

                .to(badgeRef.current,
                    { autoAlpha: 1, y: 0, duration: 0.65 }, 0.1)

                .to(titleParts,
                    { autoAlpha: 1, y: 0, rotate: 0, duration: 0.9, stagger: 0.15, ease: 'back.out(1.4)' }, 0.2)

                .to(subtitleRef.current,
                    { autoAlpha: 1, y: 0, duration: 0.8 }, 0.6)

                .to(ctaRef.current,
                    { autoAlpha: 1, y: 0, duration: 0.7 }, 0.8)

                .to('.stat-card',
                    { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1 }, 0.95)

                .to(orbRef.current,
                    { autoAlpha: 1, scale: 1, rotation: 0, duration: 1.3, ease: 'back.out(1.2)' }, 0.2)

                .to('.hero-bg-icon',
                    { autoAlpha: 0.3, scale: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)' }, 0.7)

                .to(scrollIndRef.current,
                    { autoAlpha: 1, y: 0, duration: 0.6 }, 1.5);
        }, sectionRef);

        return () => ctx.revert();
    }, []);


    useEffect(() => {
        const icons = [
            bgIcon1Ref.current, bgIcon2Ref.current, bgIcon3Ref.current, bgIcon4Ref.current,
            bgIcon5Ref.current, bgIcon6Ref.current
        ];
        const ctx = gsap.context(() => {
            icons.forEach((wrapper, i) => {
            
                const inner = wrapper.querySelector('svg');
                if (!inner) return;
                
                gsap.to(inner, {
                    y: (i % 2 === 0) ? -12 : 12,
                    rotation: (i % 2 === 0) ? 10 : -10,
                    duration: 2 + Math.random() * 2,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const base = {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
                invalidateOnRefresh: true,
            };

            gsap.to(orbRef.current, {
                y: 100, rotation: 360, scale: 0.8,
                ease: 'none', scrollTrigger: base,
            });

            gsap.to(headlineRef.current, { y: -50, ease: 'none', scrollTrigger: base });

            gsap.to(blob1Ref.current, { y: -70, x: 18, ease: 'none', scrollTrigger: { ...base } });
            gsap.to(blob2Ref.current, { y: -95, x: -18, ease: 'none', scrollTrigger: { ...base } });

            gsap.to(bgIcon1Ref.current, { y: -150, ease: 'none', scrollTrigger: base });
            gsap.to(bgIcon2Ref.current, { y: 120, ease: 'none', scrollTrigger: base });
            gsap.to(bgIcon3Ref.current, { y: -80, ease: 'none', scrollTrigger: base });
            gsap.to(bgIcon4Ref.current, { y: 100, ease: 'none', scrollTrigger: base });
            gsap.to(bgIcon5Ref.current, { y: -110, ease: 'none', scrollTrigger: base });
            gsap.to(bgIcon6Ref.current, { y: 280, rotation: 45, ease: 'none', scrollTrigger: base });

            gsap.to(statsRef.current, {
                y: -22, autoAlpha: 0, ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: '42% top', end: 'bottom top',
                    scrub: 1, invalidateOnRefresh: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="hero" className="hero-section">

            <div ref={blob1Ref} className="hero-bg-blob" style={{
                width: 620, height: 620, top: '-14%', left: '-10%',
                background: 'radial-gradient(circle, rgba(91,33,182,0.13) 0%, transparent 70%)',
            }} />
            <div ref={blob2Ref} className="hero-bg-blob" style={{
                width: 500, height: 500, bottom: '-10%', right: '-8%',
                background: 'radial-gradient(circle, rgba(2,132,199,0.11) 0%, transparent 70%)',
            }} />

            <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: 'linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)',
                backgroundSize: '40px 40px', opacity: 0.4,
            }} />

            <div ref={bgIcon1Ref} className="hero-bg-icon" style={{ position: 'absolute', top: '15%', left: '8%', zIndex: 0 }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="1.5" style={{ opacity: 0.6 }}>
                    <circle cx="12" cy="12" r="8" />
                </svg>
            </div>
            <div ref={bgIcon2Ref} className="hero-bg-icon" style={{ position: 'absolute', top: '45%', left: '45%', zIndex: 0 }}>
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="1.5" style={{ opacity: 0.5 }}>
                    <rect x="4" y="4" width="16" height="16" rx="4" />
                </svg>
            </div>
            <div ref={bgIcon3Ref} className="hero-bg-icon" style={{ position: 'absolute', bottom: '20%', right: '12%', zIndex: 0 }}>
                <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="1.5" style={{ opacity: 0.6 }}>
                    <path d="M12 2L2 22H22L12 2Z" strokeLinejoin="round" />
                </svg>
            </div>
            <div ref={bgIcon4Ref} className="hero-bg-icon" style={{ position: 'absolute', top: '25%', right: '20%', zIndex: 0 }}>
                <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" style={{ opacity: 0.5 }}>
                    <path d="M12 2L15 9L22 9L16 14L18 21L12 17L6 21L8 14L2 9L9 9L12 2Z" strokeLinejoin="round" />
                </svg>
            </div>
            <div ref={bgIcon5Ref} className="hero-bg-icon" style={{ position: 'absolute', bottom: '28%', left: '18%', zIndex: 0 }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5" style={{ opacity: 0.9 }}>
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" strokeLinejoin="round" />
                </svg>
            </div>
            <div ref={bgIcon6Ref} className="hero-bg-icon" style={{ position: 'absolute', top: '12%', right: '35%', zIndex: 0 }}>
                <img 
                    src={img}
                    alt="Small " 
                    style={{ width: 150, height: 150, borderRadius: '24px', opacity: 1, objectFit: 'cover', boxShadow: '0 15px 35px rgba(0,0,0,0.25)' }} />
            </div>

            <div className="hero-grid">
                <div className="hero-left">

                    <div ref={badgeRef}>
                        <span className="hero-badge">
                            <span className="hero-badge-dot" />
                            <span className="hero-badge-text">Digital Experience Studio</span>
                        </span>
                    </div>

                    <h1 ref={headlineRef} className="hero-headline">
                        <span className="block">WELCOME</span>
                        <span className="flex items-baseline flex-wrap" style={{ gap: '0.3em' }}>
                            <span className="line-outline">ITZ</span>
                            <span className="line-gradient">FIZZ</span>
                        </span>
                    </h1>

                    <p ref={subtitleRef} className="hero-subtitle">
                        We craft scroll-driven, pixel-perfect digital products that push the
                        boundary between design and engineering. Elevate your brand with
                        world-class experiences.
                    </p>

                    <div ref={ctaRef} className="flex flex-wrap gap-3">
                        <button id="cta-primary" className="btn-primary">Start a Project →</button>
                        <button id="cta-secondary" className="btn-ghost">View Our Work</button>
                    </div>
                </div>

                <div className="hero-right">
                    <img 
                        ref={orbRef}
                        src={blob}
                        alt="Abstract 3D Shape"
                        className="hero-main-image"
                        style={{ width: '100%', maxWidth: '420px', borderRadius: '48% 52% 68% 32% / 42% 58% 42% 58%', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.2))' }}
                    />
                </div>
            </div>

            <div ref={statsRef} className="stats-grid">
                {STATS.map((s, i) => (
                    <div key={i} id={`stat-${i}`} className="stat-card">
                        <div className="stat-line" style={{ background: s.color }} />
                        <span className="stat-value" style={{
                            background: `linear-gradient(135deg, ${s.color} 0%, #0f172a 100%)`,
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                        }}>{s.value}</span>
                        <span className="stat-label">{s.label}</span>
                    </div>
                ))}
            </div>

            <div ref={scrollIndRef} className="scroll-ind">
                <span className="scroll-ind-label">Scroll</span>
                <div className="scroll-ind-line" />
            </div>
        </section>
    );
}
