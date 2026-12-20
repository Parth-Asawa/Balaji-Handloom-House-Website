import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Layers,
  BookOpen,
  Heart,
  MessageCircle,
  MapPin,
  Clock,
  Sun,
  Moon,
  CheckCircle2,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  ROOM_HOTSPOTS,
  STORE_INFO,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useEnquiry } from '../context/EnquiryContext';

const CATEGORY_CARDS = [
  {
    name: 'Bedsheets',
    subtitle: 'Percale, Fitted & Bhagalpuri',
    image: '/images/cat-bedsheets.jpg',
    slug: 'Bedsheets',
  },
  {
    name: 'Comforters',
    subtitle: '6-Pc Sets & Emporio Velvet',
    image: '/images/cat-comforters.jpg',
    slug: 'Comforters',
  },
  {
    name: 'Blankets',
    subtitle: 'Korean Mink & 3-Layer Dohars',
    image: '/images/cat-blankets.jpg',
    slug: 'Blankets',
  },
  {
    name: 'Dining & Table',
    subtitle: 'Woven Jacquard & Runners',
    image: '/images/cat-dining.jpg',
    slug: 'Dining & Table',
  },
  {
    name: 'Curtains & Cushions',
    subtitle: 'Blackout Velvet & Diwan Sets',
    image: '/images/hero-bedroom.jpg',
    slug: 'Curtains & Cushions',
  },
  {
    name: 'Towels & Gifting',
    subtitle: 'Bridal Trousseau & Hampers',
    image: '/images/cat-blankets.jpg',
    slug: 'Towels & Gifting',
  },
];

const HERO_MOODS = [
  {
    label: 'Royal Crimson',
    fabric: 'Percale + Velvet',
    swatch: '#8B1E24',
    tint: 'rgba(139, 30, 36, 0.14)',
  },
  {
    label: 'Saffron Gold',
    fabric: 'Festive Jacquard',
    swatch: '#C59B27',
    tint: 'rgba(197, 155, 39, 0.15)',
  },
  {
    label: 'Ivory Mulmul',
    fabric: 'Pure Breathable Cotton',
    swatch: '#EAE0D5',
    tint: 'rgba(255, 250, 240, 0.08)',
  },
];

const TICKER_ITEMS = [
  '100% Pure Percale Cotton',
  'All-Around Elastic Fitted Sheets',
  '6-Piece Velvet Comforter Sets',
  'Korean Embossed Mink Blankets',
  '3-Layer Mulmul AC Dohars',
  'Wedding Trousseau & Corporate Hampers',
  'Ramkote, Sultan Bazar • Open 11 AM – 9 PM',
];

export default function Home() {
  const [heroMoodIdx, setHeroMoodIdx] = useState(0);
  const [previewLamp, setPreviewLamp] = useState<'day' | 'evening'>('day');
  const [activePinId, setActivePinId] = useState(ROOM_HOTSPOTS[0].id);

  const { toggleShortlist, isShortlisted } = useEnquiry();

  const heroMood = HERO_MOODS[heroMoodIdx];
  const activePin = ROOM_HOTSPOTS.find((h) => h.id === activePinId) || ROOM_HOTSPOTS[0];
  const pinnedProduct =
    CATALOG_PRODUCTS.find((p) => p.id === activePin.productId) || CATALOG_PRODUCTS[0];

  const signaturePicks = CATALOG_PRODUCTS.slice(0, 4);

  return (
    <div className="bg-[#FAF6F0] text-[#2B1B17]">
      {/* 1. Editorial Flagship Split Hero */}
      <section className="relative overflow-hidden border-b border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Portals */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8B1E24]/10 text-[#8B1E24] text-xs font-semibold uppercase tracking-[0.2em]">
                <Sparkles className="w-3.5 h-3.5" />
                Hyderabad’s Home Furnishing House
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] text-[#2B1B17]">
                Dressing Homes in{' '}
                <span className="italic text-[#8B1E24]">Timeless Weaves</span> &amp; Quiet Luxury.
              </h1>

              <p className="text-[#5F4B43] text-base sm:text-lg leading-relaxed max-w-xl">
                Explore handpicked pure cotton bedsheets, royal velvet comforters, Korean mink
                blankets, and custom curtains. Preview fabrics in our interactive Room Studio, build
                your shortlist, and connect directly with our Ramkote showroom.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#8B1E24] hover:bg-[#70161B] text-white font-semibold text-sm shadow-md transition-all"
                >
                  Explore Collections
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/room-visualizer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2B1B17] hover:bg-[#3F2A24] text-[#FBF8F3] font-semibold text-sm shadow-md transition-all"
                >
                  <Layers className="w-4 h-4 text-[#C59B27]" />
                  Open Room Studio
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#E7DDD0] max-w-lg">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#2B1B17]">6+</p>
                  <p className="text-xs text-[#6E5950]">Furnishing Categories</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#2B1B17]">11–9</p>
                  <p className="text-xs text-[#6E5950]">Open All Days</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#2B1B17]">1-Tap</p>
                  <p className="text-xs text-[#6E5950]">WhatsApp Enquiry</p>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Editorial Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-[2rem] overflow-hidden border border-[#E2D6C5] shadow-2xl bg-[#2B1B17] aspect-[4/3]">
                <img
                  src="/images/hero-bedroom.jpg"
                  alt="Balaji Handloom House Styled Bedroom"
                  className="w-full h-full object-cover"
                />
                {/* Live Mood Tint Overlay */}
                <div
                  className="absolute inset-0 transition-colors duration-500 pointer-events-none"
                  style={{ backgroundColor: heroMood.tint, mixBlendMode: 'multiply' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D120F]/75 via-transparent to-transparent pointer-events-none" />

                {/* Floating Mood Switcher */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 bg-[#FBF8F3]/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-[#E7DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B1E24]">
                      Live Fabric Mood
                    </p>
                    <p className="text-sm font-semibold text-[#2B1B17]">
                      {heroMood.label}{' '}
                      <span className="text-[#6E5950] font-normal">• {heroMood.fabric}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {HERO_MOODS.map((m, idx) => (
                      <button
                        key={m.label}
                        onClick={() => setHeroMoodIdx(idx)}
                        title={m.label}
                        className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                          idx === heroMoodIdx
                            ? 'border-[#8B1E24] scale-110 ring-2 ring-[#8B1E24]/30'
                            : 'border-white hover:scale-105'
                        }`}
                        style={{ backgroundColor: m.swatch }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Marquee Textile Ticker */}
      <div className="bg-[#2B1B17] text-[#E7C873] py-3 overflow-hidden border-b border-[#3F2A24]">
        <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite] gap-10 text-xs font-medium tracking-[0.18em] uppercase">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Curated Category Portals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E24]">
              Shop by Room &amp; Craft
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1">
              Explore Our 6 Core Collections
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E24] hover:underline"
          >
            View Complete Catalogue
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.name}
              to={`/collections/${encodeURIComponent(cat.slug)}`}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#E7DDD0] shadow-sm hover:shadow-lg transition-all"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#F4ECE1]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E120F]/85 via-[#1E120F]/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-3.5 text-white">
                <h3 className="font-serif text-lg font-bold leading-snug">{cat.name}</h3>
                <p className="text-[11px] text-white/80 line-clamp-1 mt-0.5">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Interactive Room Studio Portal */}
      <section className="bg-[#2B1B17] text-[#FBF8F3] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B27]/20 text-[#E7C873] text-xs font-semibold uppercase tracking-[0.2em]">
              <Layers className="w-3.5 h-3.5" />
              Interactive Room Studio
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Test Fabric Colors Under Morning Sun &amp; Evening Lamps.
            </h2>
            <p className="text-[#D8CBB8] text-sm sm:text-base leading-relaxed">
              Unsure whether Crimson Velvet or Ivory Percale suits your room lighting? Switch
              between 4 room scenes, toggle daylight vs. warm lamp glow, and send your exact
              combination to our store on WhatsApp.
            </p>

            {/* Mini Interactive Toggle right on Home */}
            <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/15">
              <button
                onClick={() => setPreviewLamp('day')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  previewLamp === 'day' ? 'bg-[#FBF8F3] text-[#2B1B17]' : 'text-[#D8CBB8]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                Morning Daylight
              </button>
              <button
                onClick={() => setPreviewLamp('evening')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  previewLamp === 'evening' ? 'bg-[#C59B27] text-[#2B1B17]' : 'text-[#D8CBB8]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                Warm Evening Lamp
              </button>
            </div>

            <div className="pt-2">
              <Link
                to="/room-visualizer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C59B27] hover:bg-[#D4AA34] text-[#2B1B17] font-bold text-sm transition-colors"
              >
                Launch Full Room Studio
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[16/10]">
              <img
                src="/images/cat-comforters.jpg"
                alt="Interactive Room Studio Preview"
                className={`w-full h-full object-cover transition-all duration-700 ${
                  previewLamp === 'evening' ? 'brightness-75 contrast-110 sepia-[0.22]' : ''
                }`}
              />
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#1E120F]/75 backdrop-blur text-xs font-medium text-[#E7C873]">
                {previewLamp === 'day' ? '☀️ Natural Daylight Mode' : '🌙 Warm Lamp Ambience'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Lookbook Teaser with Interactive Pins */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E24]">
              Shop the Look
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1">
              Styled Rooms, Interactive Details
            </h2>
          </div>
          <Link
            to="/lookbook"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D8CBB8] bg-white hover:border-[#8B1E24] text-sm font-semibold text-[#2B1B17] transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[#8B1E24]" />
            Open Full 4-Spread Lookbook
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-[#E7DDD0] shadow-lg aspect-[16/10]">
            <img
              src="/images/hero-bedroom.jpg"
              alt="Shop the Room Look"
              className="w-full h-full object-cover"
            />
            {ROOM_HOTSPOTS.map((spot) => {
              const selected = spot.id === activePin.id;
              return (
                <button
                  key={spot.id}
                  onClick={() => setActivePinId(spot.id)}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg border transition-transform cursor-pointer ${
                    selected
                      ? 'bg-[#8B1E24] text-white border-[#C59B27] scale-110'
                      : 'bg-white/95 text-[#2B1B17] border-[#E7DDD0] hover:scale-105'
                  }`}
                >
                  {spot.label}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E7DDD0] p-6 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B1E24]">
              Selected Pin • {activePin.label}
            </span>
            <div className="mt-3 rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4ECE1]">
              <img
                src={pinnedProduct.image}
                alt={pinnedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#2B1B17] mt-4">
              {pinnedProduct.name}
            </h3>
            <p className="text-xs font-semibold text-[#8B1E24] mt-0.5">{pinnedProduct.fabric}</p>
            <p className="text-sm text-[#5F4B43] mt-2 line-clamp-2">{pinnedProduct.description}</p>

            <div className="mt-5 flex gap-2.5">
              <button
                onClick={() => toggleShortlist(pinnedProduct)}
                className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isShortlisted(pinnedProduct.id)
                    ? 'bg-[#8B1E24] text-white border-[#8B1E24]'
                    : 'bg-[#FAF6F0] text-[#2B1B17] border-[#D8CBB8] hover:border-[#8B1E24]'
                }`}
              >
                {isShortlisted(pinnedProduct.id) ? '✓ Shortlisted' : '+ Add to Enquiry Bag'}
              </button>
              <Link
                to="/lookbook"
                className="px-4 py-2.5 rounded-xl bg-[#2B1B17] text-white text-xs font-semibold hover:bg-[#8B1E24] transition-colors"
              >
                All Looks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Signature Bestsellers */}
      <section className="bg-[#F4ECE1]/70 border-y border-[#E7DDD0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E24]">
                Customer Favorites
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1">
                Signature Store Highlights
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E24] hover:underline"
            >
              See All 11+ Collections
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {signaturePicks.map((product) => {
              const saved = isShortlisted(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-[#E7DDD0] overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-[#F4ECE1] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2B1B17]/85 text-white text-[10px] font-semibold uppercase tracking-wider">
                          {product.badge}
                        </span>
                      )}
                      <button
                        onClick={() => toggleShortlist(product)}
                        aria-label={`Shortlist ${product.name}`}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow transition-colors cursor-pointer ${
                          saved
                            ? 'bg-[#8B1E24] text-white'
                            : 'bg-white/90 text-[#2B1B17] hover:text-[#8B1E24]'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B1E24]">
                        {product.category}
                      </p>
                      <h3 className="font-serif text-lg font-bold text-[#2B1B17] mt-0.5">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#5F4B43] mt-1">{product.fabric}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Balaji Handloom House, please share available designs and pricing for ${product.name}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#FAF6F0] hover:bg-[#25D366] text-[#2B1B17] hover:text-white border border-[#E7DDD0] hover:border-[#25D366] text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Showroom Visit Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl bg-[#2B1B17] text-[#FBF8F3] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7C873]">
              <CheckCircle2 className="w-4 h-4" />
              Retail • Wholesale • Wedding Trousseau
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Visit Our Ramkote Flagship Showroom
            </h2>
            <p className="text-sm text-[#D8CBB8] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E7C873] shrink-0 mt-0.5" />
              {STORE_INFO.address}
            </p>
            <p className="text-sm text-[#D8CBB8] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#E7C873] shrink-0" />
              {STORE_INFO.timings}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/about"
              className="px-6 py-3.5 rounded-full bg-[#FBF8F3] text-[#2B1B17] hover:bg-[#E7C873] font-semibold text-sm transition-colors"
            >
              Directions &amp; Store Info
            </Link>
            <a
              href={buildWhatsAppUrl(
                'Hi Balaji Handloom House, I want to enquire about visiting your Ramkote store.'
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EB858] text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Message Store
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
