import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const services = [
  { name: 'Aluminium spraying', slug: 'aluminium' },
  { name: 'UPVC window & door spraying', slug: 'upvc' },
  { name: 'Commercial spraying', slug: 'commercial' },
  { name: 'Residential spraying', slug: 'residential' }
];

const ServiceDropdown = ({ isMobile, closeMobileMenu }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleMouseEnter = () => {
    if (!isMobile) setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (!isMobile) setIsOpen(false);
  };

  const toggleDropdown = (e) => {
    if (isMobile) {
      e.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  const handleItemClick = () => {
    setIsOpen(false);
    if (isMobile && closeMobileMenu) {
      closeMobileMenu();
    }
  };

  if (isMobile) {
    return (
      <div className="w-full">
        <button
          onClick={toggleDropdown}
          className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-white transition-all duration-300 hover:text-accent rounded-md"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          Services
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent' : ''}`} />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden ml-4 mt-1 space-y-1 border-l-2 border-accent/30 pl-3"
              role="menu"
            >
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/service/${service.slug}`}
                  onClick={handleItemClick}
                  className="block px-3 py-2 text-sm text-gray-300 hover:text-accent hover:bg-white/5 rounded-md transition-colors"
                  role="menuitem"
                >
                  {service.name}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      className="relative flex items-center h-full"
      ref={dropdownRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-white transition-all duration-300 hover:text-accent hover:bg-white/5"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }}
      >
        Services
        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[calc(100%+0.5rem)] left-0 w-64 bg-primary border border-secondary/20 rounded-xl shadow-xl py-2 z-50 overflow-hidden"
            role="menu"
          >
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/service/${service.slug}`}
                onClick={handleItemClick}
                className="block px-4 py-2 text-sm text-white hover:bg-accent hover:text-white transition-colors"
                role="menuitem"
              >
                {service.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceDropdown;