import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
    {
        icon: '✦', title: 'Scroll Experiences', color: '#5B21B6', bg: '#EDE9FE',
        desc: 'Immersive narratives that turn passive scrolling into engaging, memorable storytelling.'
    },
    {
        icon: '◈', title: 'Motion Design', color: '#0284C7', bg: '#E0F2FE',
        desc: 'Frame-perfect animations using GSAP and CSS that breathe life into every interaction.'
    },
    {
        icon: '⬡', title: 'Web Engineering', color: '#D97706', bg: '#FEF3C7',
        desc: 'Lightning-fast React apps built with accessibility, modern tooling and best practices.'
    },
    {
        icon: '◇', title: 'Brand Identity', color: '#059669', bg: '#D1FAE5',
        desc: 'Cohesive visual systems — typography, colour, and iconography that define your story.'
    },
];

export default function AboutSection() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('#about-title',
                { autoAlpha: 0, y: 40 },
                {
                    autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out',
                    scrollTrigger: { trigger: '#about-title', start: 'top 83%', toggleActions: 'play none none reverse' }
                }
            );
            gsap.fromTo('#about-para',
                { autoAlpha: 0, y: 26 },
                {
                    autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out',
                    scrollTrigger: { trigger: '#about-para', start: 'top 83%', toggleActions: 'play none none reverse' }
                }
            );
            gsap.fromTo('.svc-card',
                { autoAlpha: 0, y: 48, scale: 0.95 },
                {
                    autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out',
                    scrollTrigger: { trigger: '#services-grid', start: 'top 80%', toggleActions: 'play none none reverse' }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="about" className="about-section">
           
            <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%,-50%)',
                width: 800, height: 500, borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(91,33,182,0.06) 0%, transparent 70%)',
                filter: 'blur(50px)', pointerEvents: 'none',
            }} />

            <div className="about-inner">
                <div className="section-eyebrow">
                    <div className="eyebrow-line" />
                    <span className="eyebrow-text">What We Do</span>
                </div>

                <h2 id="about-title" className="about-title" style={{ opacity: 0 }}>
                    Crafting digital experiences<br />
                    <span className="gradient-text">that move people.</span>
                </h2>

                <p id="about-para" className="about-para" style={{ opacity: 0 }}>
                    ItzFizz is a boutique creative studio at the intersection of design and code.
                    We believe every pixel has a purpose — and every interaction is an opportunity to delight.
                </p>

                <div id="services-grid" className="services-grid">
                    {SERVICES.map((s, i) => (
                        <div key={i} id={`svc-${i}`} className="svc-card" style={{ opacity: 0 }}>
                            <div className="svc-icon-wrap" style={{ background: s.bg }}>
                                <span style={{ color: s.color }}>{s.icon}</span>
                            </div>
                            <h3 className="svc-title">{s.title}</h3>
                            <p className="svc-desc">{s.desc}</p>
                            <span className="svc-link" style={{ color: s.color }}>Explore →</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
