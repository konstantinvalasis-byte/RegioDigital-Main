import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    closeMenu();
  }, [location]);

  const navLinks = [
    { name: 'Konzepte', href: '/#konzepte' },
    { name: 'Service', href: '/#service' },
    { name: 'Preise', href: '/#preise' },
    { name: 'FAQ', href: '/#faq' },
  ];

  return (
    <nav className="bg-navy-900 text-white py-4 px-6 md:px-12 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
          <Building2 className="w-6 h-6 text-gold-500" />
          <span>Regio<span className="text-gold-500">Digital</span></span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-gold-500 transition-colors">
              {link.name}
            </a>
          ))}
        </div>
        
        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a href="/#kontakt" className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold py-2 px-5 rounded text-sm transition-all hover:-translate-y-0.5 shadow-sm">
            Beratung anfragen
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu}
          aria-label="Menü öffnen" 
          aria-expanded={isOpen} 
          className="md:hidden text-white hover:text-gold-500 focus:outline-none p-1"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-t border-navy-800 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={closeMenu}
                  className="text-white hover:text-gold-500 transition-colors text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-navy-800">
                <a 
                  href="/#kontakt" 
                  onClick={closeMenu}
                  className="block w-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-5 rounded text-center transition-colors"
                >
                  Beratung anfragen
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
