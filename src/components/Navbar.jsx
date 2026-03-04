import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Navbar() {
    const navRef = useRef(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        gsap.set(navRef.current, { autoAlpha: 0, y: -64 });
        gsap.to(navRef.current, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 });
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav ref={navRef} id="navbar" className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="nav-inner">
                <a href="#hero" className="nav-logo" id="nav-logo">
                    <div className="nav-logo-icon">
                        <span style={{ color: '#fff', fontSize: '0.82rem', fontWeight: 900, fontFamily: 'Outfit, sans-serif' }}>IF</span>
                    </div>
                    <span className="nav-logo-text">ItzFizz</span>
                </a>

                <div className="nav-links">
                    {['Home', 'About', 'Services', 'Contact'].map(l => (
                        <a key={l} href={`#${l.toLowerCase()}`} id={`nav-${l.toLowerCase()}`} className="nav-link">{l}</a>
                    ))}
                </div>

                <button id="nav-cta" className="nav-cta">Let's Talk</button>
            </div>
        </nav>
    );
}
