import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, MessageCircle, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ServiceDropdown from './ServiceDropdown';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Locations', path: '/locations' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex items-center h-16 md:h-20 ${
        isScrolled ? 'bg-primary shadow-lg border-b border-primary/20' : 'bg-primary/95 backdrop-blur-sm'
      }`}
    >
      <div className="w-full px-4 md:px-8 lg:px-12 mx-auto h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo Container with enhanced spacing on Desktop */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 group shrink-0 max-w-[60%] sm:max-w-[70%] lg:mr-8 xl:mr-12">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-accent rounded-lg flex items-center justify-center transition-all duration-300 shrink-0">
              <span className="text-white font-bold text-lg md:text-xl">SW</span>
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-base md:text-xl font-bold text-white transition-colors duration-300 group-hover:text-accent truncate">
                Spray Works
              </span>
              <p className="text-[10px] md:text-xs text-gray-300 font-medium truncate leading-tight">Professional Solutions</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center h-full gap-1 md:gap-2 lg:gap-4 xl:gap-6">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:text-accent hover:bg-white/5 ${
                location.pathname === '/' ? 'text-accent bg-white/5' : 'text-white'
              }`}
            >
              Home
            </Link>
            
            <ServiceDropdown isMobile={false} />

            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:text-accent hover:bg-white/5 ${
                  location.pathname === link.path || location.pathname.startsWith(link.path)
                    ? 'text-accent bg-white/5'
                    : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Social Media, Phone & CTA */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 ml-auto">
            <a
              href="tel:08081725399"
              className="flex items-center gap-3 bg-white/5 hover:bg-accent/10 border border-white/10 hover:border-accent/30 px-3 xl:px-4 py-1.5 xl:py-2 rounded-full transition-all duration-300 group mr-1"
              title="Call us: 0808 172 5399"
            >
              <div className="w-8 h-8 xl:w-10 xl:h-10 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_10px_rgba(200,90,23,0.3)] group-hover:shadow-[0_0_15px_rgba(200,90,23,0.6)] shrink-0">
                <Phone className="w-4 h-4 xl:w-5 xl:h-5 text-white" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[9px] xl:text-[10px] text-gray-400 uppercase tracking-widest font-semibold leading-none mb-1 group-hover:text-gray-300 transition-colors">Call Now</span>
                <span className="font-extrabold text-sm xl:text-lg tracking-wide text-white leading-none group-hover:text-accent transition-colors">
                  0808 172 5399
                </span>
              </div>
            </a>
            <div className="flex items-center gap-2 xl:gap-3">
              <a
                href="https://wa.me/448081725399"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-all duration-300 flex items-center justify-center p-1"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/spraypaintnearmesprayworks"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-all duration-300 flex items-center justify-center p-1"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <Button asChild className="ml-1 xl:ml-2 hidden xl:flex">
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
          </div>

          {/* Mobile Right Section (Phone + Menu) */}
          <div className="lg:hidden flex items-center gap-2 sm:gap-3 shrink-0 h-full">
            <a
              href="tel:08081725399"
              className="flex items-center gap-2 p-2 md:px-4 md:py-2 bg-accent/10 md:bg-white/5 border border-accent/20 md:border-white/10 rounded-full text-white hover:bg-accent hover:border-accent transition-all duration-300 group"
              aria-label="Call 0808 172 5399"
              title="Call 0808 172 5399"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5 text-accent md:text-white group-hover:text-white transition-colors" />
              <span className="hidden md:block font-bold text-sm tracking-wide group-hover:text-white">
                0808 172 5399
              </span>
            </a>
            <button
              className="p-2 flex items-center justify-center text-white hover:text-accent transition-all duration-300 shrink-0 ml-1"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 lg:hidden bg-primary border-t border-white/10 overflow-hidden shadow-xl"
          >
            <nav className="px-4 md:px-8 py-6 space-y-2 flex flex-col items-start w-full">
              <Link
                to="/"
                className={`block w-full px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:bg-white/5 hover:text-accent ${
                  location.pathname === '/' ? 'text-accent bg-white/5' : 'text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              
              <div className="w-full">
                <ServiceDropdown isMobile={true} closeMobileMenu={() => setIsMobileMenuOpen(false)} />
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block w-full px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:bg-white/5 hover:text-accent ${
                    location.pathname === link.path || location.pathname.startsWith(link.path)
                      ? 'text-accent bg-white/5'
                      : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="w-full flex items-center justify-between pt-6 border-t border-white/10 mt-4">
                <a
                  href="tel:08081725399"
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-white hover:text-accent hover:bg-white/5 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Phone className="w-4 h-4 text-accent group-hover:text-white" />
                  </div>
                  <span className="font-extrabold text-lg">0808 172 5399</span>
                </a>
                <div className="flex items-center gap-4 px-3">
                  <a
                    href="https://wa.me/448081725399"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-accent transition-all duration-300"
                  >
                    <MessageCircle className="w-6 h-6" />
                  </a>
                  <a
                    href="https://www.facebook.com/spraypaintnearmesprayworks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-accent transition-all duration-300"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
              </div>
              <div className="w-full px-3 pt-2">
                <Button asChild className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                  <Link to="/contact">Get a Free Quote</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;