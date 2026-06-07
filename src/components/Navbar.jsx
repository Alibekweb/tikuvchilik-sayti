import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-surface/90 glass-nav border-b border-outline-variant/10 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <nav className="max-w-[1440px] mx-auto flex justify-between items-center px-container-padding">
        <a href="#" className={`font-headline-sm text-headline-sm italic tracking-tight transition-colors ${isScrolled ? 'text-primary' : 'text-on-primary'}`}>
          Stitch &amp; Soul
        </a>
        
        <div className="hidden md:flex gap-8">
          {['hero', 'about', 'services', 'gallery', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className={`font-label-md text-label-md uppercase tracking-widest hover:text-primary transition-colors ${isScrolled ? 'text-on-surface-variant' : 'text-on-primary/80'}`}
            >
              {item === 'hero' ? 'Craft' : item === 'about' ? 'History' : item}
            </a>
          ))}
        </div>

        <a href="#contact" className={`hidden md:inline-block px-6 py-2.5 rounded-lg font-label-md text-label-md uppercase tracking-widest transition-all btn-premium ${isScrolled ? 'bg-primary text-on-primary hover:shadow-lg' : 'bg-on-primary/10 text-on-primary border border-on-primary/20 backdrop-blur-sm hover:bg-on-primary/20'}`}>
          Book Session
        </a>

        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-on-surface' : 'text-on-primary'} /> : <Menu className={isScrolled ? 'text-on-surface' : 'text-on-primary'} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-surface p-container-padding flex flex-col gap-6 shadow-xl md:hidden border-t border-outline-variant/10"
        >
          {['hero', 'about', 'services', 'gallery', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item === 'hero' ? 'Craft' : item === 'about' ? 'History' : item}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-primary text-on-primary px-6 py-3 text-center rounded-lg font-label-md text-label-md uppercase tracking-widest">
            Book Session
          </a>
        </motion.div>
      )}
    </header>
  );
}
