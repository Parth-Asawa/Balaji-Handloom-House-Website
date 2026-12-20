import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, MessageCircle, Menu, X } from 'lucide-react';
import { STORE_INFO, CATEGORY_TABS, buildWhatsAppUrl } from '../data/catalog';
import { useEnquiry } from '../context/EnquiryContext';

export const Navbar: React.FC = () => {
  const { shortlist, setIsDrawerOpen } = useEnquiry();
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/collections?q=${encodeURIComponent(search.trim())}`);
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-bold transition whitespace-nowrap ${
      isActive ? 'text-[#991B1B]' : 'text-gray-700 hover:text-[#991B1B]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-xs">
      <div className="bg-[#1D1D1F] text-white text-[11px] sm:text-xs py-1.5 px-4 text-center font-medium">
        Showroom Open Daily: <strong>11:00 AM – 9:00 PM</strong> &nbsp;|&nbsp; Ramkote, Sultan Bazar, Hyderabad &nbsp;|&nbsp; Retail &amp; Wholesale
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-1.5 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src="/logo.png" alt="Balaji Handloom House" className="h-9 w-auto object-contain" />
            <div className="hidden sm:block leading-tight">
              <span className="font-serif-royal text-lg font-bold text-[#991B1B] tracking-wide block">
                BALAJI HANDLOOM
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">
                Hyderabad
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/collections" className={navLinkClass}>Collections</NavLink>
          <NavLink to="/room-visualizer" className={navLinkClass}>Room Studio</NavLink>
          <NavLink to="/lookbook" className={navLinkClass}>Lookbook</NavLink>
          <NavLink to="/about" className={navLinkClass}>Visit Store</NavLink>
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form onSubmit={handleSearchSubmit} className="hidden md:block relative w-56 xl:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bedsheets, quilts..."
              className="w-full rounded-lg border border-gray-300 bg-gray-50 py-1.5 pl-9 pr-3 text-xs focus:bg-white focus:border-[#991B1B] focus:outline-none"
            />
          </form>

          <button
            onClick={() => setIsDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 hover:border-[#991B1B] text-gray-800 text-xs font-bold transition"
          >
            <ShoppingBag size={17} className="text-[#991B1B]" />
            <span className="hidden sm:inline">Bag</span>
            {shortlist.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#991B1B] text-white text-[10px] font-black">
                {shortlist.length}
              </span>
            )}
          </button>

          <a
            href={buildWhatsAppUrl('Namaste Balaji Handloom House! I would like to enquire about your home furnishings.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition"
          >
            <MessageCircle size={16} />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Category Quick Strip */}
      <div className="border-t border-gray-100 bg-[#FAFAFA] hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-2 hide-scrollbar">
          {CATEGORY_TABS.filter((t) => t !== 'All').map((tab) => (
            <Link
              key={tab}
              to={`/collections/${encodeURIComponent(tab)}`}
              className="shrink-0 px-3 py-1 rounded-full text-xs font-semibold text-gray-600 hover:text-[#991B1B] hover:bg-red-50 transition"
            >
              {tab}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search collections..."
              className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-9 pr-3 text-sm"
            />
          </form>
          <div className="flex flex-col gap-2.5 pt-1">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>Home</NavLink>
            <NavLink to="/collections" onClick={() => setMobileOpen(false)} className={navLinkClass}>All Collections</NavLink>
            <NavLink to="/room-visualizer" onClick={() => setMobileOpen(false)} className={navLinkClass}>Interactive Room Studio</NavLink>
            <NavLink to="/lookbook" onClick={() => setMobileOpen(false)} className={navLinkClass}>Magazine Lookbook</NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className={navLinkClass}>Visit Store &amp; Heritage</NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
