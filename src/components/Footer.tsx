import React from 'react';
import { Link } from 'react-router-dom';
import { STORE_INFO, buildWhatsAppUrl } from '../data/catalog';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 bg-[#1D1D1F] text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-1.5">
              <img src="/logo.png" alt="Balaji Handloom House" className="h-7 w-auto" />
            </div>
            <span className="font-serif-royal text-xl font-bold text-white">{STORE_INFO.name}</span>
          </div>
          <p className="text-xs text-gray-400 max-w-md leading-relaxed">
            {STORE_INFO.address}
            <br />
            Store Timings: {STORE_INFO.timings}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-white">Explore</p>
          <ul className="space-y-1.5 text-xs">
            <li><Link to="/collections" className="hover:text-white">All Collections</Link></li>
            <li><Link to="/room-visualizer" className="hover:text-white">Interactive Room Studio</Link></li>
            <li><Link to="/lookbook" className="hover:text-white">Magazine Lookbook</Link></li>
            <li><Link to="/about" className="hover:text-white">Visit Showroom</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-white">Connect</p>
          <ul className="space-y-1.5 text-xs">
            <li>
              <a href={buildWhatsAppUrl('Namaste Balaji Handloom House!')} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp: {STORE_INFO.whatsappDisplay}
              </a>
            </li>
            <li><a href={`tel:+91${STORE_INFO.phone}`} className="hover:text-white">Phone: +91 {STORE_INFO.phone}</a></li>
            <li><a href={STORE_INFO.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram: {STORE_INFO.instagramHandle}</a></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-xs text-gray-500 flex flex-col sm:flex-row justify-between gap-2">
        <span>&copy; {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.</span>
        <span>Ramkote &bull; Sultan Bazar &bull; Hyderabad</span>
      </div>
    </footer>
  );
};
