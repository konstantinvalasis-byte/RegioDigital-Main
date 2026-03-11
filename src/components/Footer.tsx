import React from 'react';
import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-6 md:px-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 text-white font-bold text-xl">
          <Building2 className="w-6 h-6 text-gold-500" />
          <span>Regio<span className="text-gold-500">Digital</span></span>
        </div>
        
        <div className="text-sm text-center md:text-left">
          <p><strong>RegioDigital</strong> – Ihr Partner für professionelles Webdesign in Stuttgart.</p>
          <p className="mt-1">Spezialisiert auf Homepages für Handwerker, Ärzte, Gastronomie und Dienstleister.</p>
          <p className="mt-1">© {currentYear} RegioDigital. Alle Rechte vorbehalten.</p>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
          <Link to="/impressum" className="hover:text-white transition-colors">Impressum</Link>
          <Link to="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
          <button 
            type="button" 
            onClick={() => window.dispatchEvent(new CustomEvent('openCookieSettings'))}
            className="hover:text-white transition-colors"
          >
            Cookie-Einstellungen
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
