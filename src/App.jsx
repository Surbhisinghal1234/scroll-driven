import './index.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
      </main>
      <footer className="site-footer">
        <p className="footer-text">© 2025 ItzFizz Studio · Crafted with passion &amp; GSAP</p>
      </footer>
    </>
  );
}
