import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { cn } from '../lib/utils';

const NAV_LINKS = [
  { name: 'Services', path: '/services' },
  { name: 'Team', path: '/team' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-[60px] py-6 md:py-[40px]',
        isScrolled ? 'bg-velour-black/95 backdrop-blur-md py-4 md:py-[20px] shadow-xl' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-start group">
          <span className="text-xl md:text-2xl font-serif text-velour-gold tracking-[2px] md:tracking-[4px] uppercase font-normal transition-colors group-hover:text-velour-cream">
            Velour Studio
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-[30px]">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-[11px] font-sans uppercase tracking-[2px] transition-all hover:text-velour-gold relative group',
                location.pathname === link.path ? 'text-velour-gold' : 'text-velour-cream'
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 md:gap-6">
          <Link
            to="/booking"
            className="hidden lg:block bg-velour-gold text-velour-black px-[28px] py-[12px] rounded-[50px] text-[12px] font-semibold tracking-[1px] uppercase hover:bg-velour-blush transition-all"
          >
            Book Now
          </Link>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative z-50 w-12 h-12 flex flex-col items-center justify-center gap-1.5 focus:outline-none bg-velour-gold/5 rounded-full border border-velour-gold/10 hover:bg-velour-gold/10 transition-colors"
            aria-label="Toggle Menu"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-8 h-0.5 bg-velour-gold block transition-all duration-300"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-8 h-0.5 bg-velour-gold block transition-all duration-300"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-8 h-0.5 bg-velour-gold block transition-all duration-300"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-velour-black flex flex-col p-12 lg:hidden"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex flex-col">
                <span className="text-2xl font-serif text-velour-gold tracking-widest uppercase">Velour</span>
                <span className="text-[10px] font-mono text-velour-blush tracking-[0.4em] uppercase">Studio</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-velour-gold">
                <X size={32} />
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="text-4xl font-serif text-velour-cream hover:text-velour-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.1 }}
                className="mt-8"
              >
                <Link
                  to="/booking"
                  className="inline-block bg-velour-gold text-velour-black px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase"
                >
                  Book Now
                </Link>
              </motion.div>
            </div>

            <div className="mt-auto flex gap-6">
              <a href="#" className="text-velour-gold hover:text-velour-cream transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-velour-gold hover:text-velour-cream transition-colors">
                <Facebook size={24} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
