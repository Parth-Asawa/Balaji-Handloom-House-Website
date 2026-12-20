import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { CATALOG_PRODUCTS, buildWhatsAppUrl } from '../data/catalog';
import { useEnquiry } from '../context/EnquiryContext';

type SpreadHotspot = {
  id: string;
  x: number;
  y: number;
  label: string;
  productId: string;
};

type LookbookSpread = {
  id: string;
  issue: string;
  title: string;
  subtitle: string;
  story: string;
  palette: string[];
  image: string;
  hotspots: SpreadHotspot[];
  featuredIds: string[];
};

const SPREADS: LookbookSpread[] = [
  {
    id: 'royal-master',
    issue: 'Look 01 / Master Suite',
    title: 'The Royal Master Suite',
    subtitle: 'Crisp Percale Layers & Velvet Accents',
    story:
      'Designed for warm Hyderabad afternoons and cool AC nights: anchor the mattress with an elastic-fitted base or breathable percale block print, then layer a plush 6-piece comforter and blackout velvet drapes.',
    palette: ['#8B1E24', '#C59B27', '#FBF8F3', '#2B1B17'],
    image: '/images/hero-bedroom.jpg',
    hotspots: [
      { id: 'rm-1', x: 48, y: 54, label: 'Percale Sheet', productId: 'percal-block-print' },
      { id: 'rm-2', x: 58, y: 72, label: 'Shine Comforter', productId: 'shine-comforter' },
      { id: 'rm-3', x: 34, y: 42, label: 'Cushion Ensemble', productId: 'diwan-cushions' },
      { id: 'rm-4', x: 16, y: 28, label: 'Eyelet Curtains', productId: 'eyelet-curtains' },
    ],
    featuredIds: ['percal-block-print', 'shine-comforter', 'diwan-cushions', 'eyelet-curtains'],
  },
  {
    id: 'winter-velvet',
    issue: 'Look 02 / Winter Sanctuary',
    title: 'Winter Velvet Sanctuary',
    subtitle: 'High-Pile Jewel Tones & Cloud-Soft Mink',
    story:
      'When evenings turn crisp, bring hotel-grade depth to your bedroom. Pair our Emporio Velvet Luxury Set with embossed double-ply Korean mink blankets and coordinated bolster cushions.',
    palette: ['#5C1D24', '#B68A4A', '#3D2B27', '#EAE0D5'],
    image: '/images/cat-comforters.jpg',
    hotspots: [
      { id: 'wv-1', x: 50, y: 58, label: 'Emporio Velvet', productId: 'emporio-velvet' },
      { id: 'wv-2', x: 66, y: 74, label: 'Mink Blanket', productId: 'mink-blanket' },
      { id: 'wv-3', x: 32, y: 38, label: 'Fitted Base', productId: 'marine-fitted' },
    ],
    featuredIds: ['emporio-velvet', 'mink-blanket', 'marine-fitted', 'wedding-trousseau'],
  },
  {
    id: 'festive-dining',
    issue: 'Look 03 / Dining & Hosting',
    title: 'Festive Dining & Hosting',
    subtitle: 'Woven Jacquard Runners & Living Ensembles',
    story:
      'Elevate family dinners and festive gatherings with stain-resistant woven jacquard table covers, embroidered runners, and matching brocade diwan cushions for the adjoining lounge.',
    palette: ['#A67C2E', '#7A1F24', '#F5EFE6', '#4A3728'],
    image: '/images/cat-dining.jpg',
    hotspots: [
      { id: 'fd-1', x: 52, y: 55, label: 'Jacquard Table Set', productId: 'jacquard-dining' },
      { id: 'fd-2', x: 28, y: 40, label: 'Diwan & Cushions', productId: 'diwan-cushions' },
      { id: 'fd-3', x: 76, y: 34, label: 'Trousseau Hamper', productId: 'wedding-trousseau' },
    ],
    featuredIds: ['jacquard-dining', 'diwan-cushions', 'wedding-trousseau', 'eyelet-curtains'],
  },
  {
    id: 'artisan-cotton',
    issue: 'Look 04 / Daily Retreat',
    title: 'Artisan Cotton Retreat',
    subtitle: 'Breathable Mulmul Dohars & Bhagalpuri Weaves',
    story:
      'Effortless everyday luxury crafted from 100% pure cotton. Mix crisp Bhagalpuri whites and hand-block prints with our 3-layer reversible mulmul-flannel AC dohar.',
    palette: ['#D9CEBE', '#8A6F56', '#FFFFFF', '#2B1B17'],
    image: '/images/cat-bedsheets.jpg',
    hotspots: [
      { id: 'ac-1', x: 46, y: 52, label: 'Block Print Sheet', productId: 'percal-block-print' },
      { id: 'ac-2', x: 64, y: 68, label: '3-Layer Dohar', productId: 'cotton-dohar' },
      { id: 'ac-3', x: 30, y: 44, label: 'Bhagalpuri Cotton', productId: 'bhagalpuri-cotton' },
    ],
    featuredIds: ['percal-block-print', 'cotton-dohar', 'bhagalpuri-cotton', 'marine-fitted'],
  },
];

export default function Lookbook() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const spread = SPREADS[spreadIndex];
  const [activeHotspotId, setActiveHotspotId] = useState<string>(spread.hotspots[0].id);

  const { toggleShortlist, isShortlisted } = useEnquiry();

  const handleSelectSpread = (index: number) => {
    setSpreadIndex(index);
    setActiveHotspotId(SPREADS[index].hotspots[0].id);
  };

  const handlePrev = () => {
    const nextIdx = (spreadIndex - 1 + SPREADS.length) % SPREADS.length;
    handleSelectSpread(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (spreadIndex + 1) % SPREADS.length;
    handleSelectSpread(nextIdx);
  };

  const activeHotspot =
    spread.hotspots.find((h) => h.id === activeHotspotId) || spread.hotspots[0];
  const activeProduct =
    CATALOG_PRODUCTS.find((p) => p.id === activeHotspot.productId) || CATALOG_PRODUCTS[0];

  const featuredProducts = spread.featuredIds
    .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const entireLookMsg = `Hi Balaji Handloom House, I loved "${spread.title}" from your Lookbook (${featuredProducts
    .map((p) => p.name)
    .join(', ')}). Please share availability and pricing!`;

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2B1B17]">
      {/* Editorial Header */}
      <section className="border-b border-[#E7DDD0] bg-[#F4ECE1]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B1E24]/10 text-[#8B1E24] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                Curated Room Editions
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#2B1B17] leading-tight">
                The Balaji Lookbook
              </h1>
              <p className="mt-2 text-[#5F4B43] max-w-2xl text-sm md:text-base">
                Tap any glowing pin inside our styled rooms to inspect fabrics, sizes, and curated
                pairings—or shortlist an entire room look for WhatsApp pricing.
              </p>
            </div>

            {/* Chapter Navigation */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous spread"
                className="w-10 h-10 rounded-full border border-[#D8CBB8] bg-white hover:border-[#8B1E24] hover:text-[#8B1E24] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="px-4 py-2 rounded-full bg-white border border-[#E7DDD0] text-xs font-semibold tracking-wider uppercase text-[#5F4B43]">
                {spreadIndex + 1} / {SPREADS.length}
              </span>
              <button
                onClick={handleNext}
                aria-label="Next spread"
                className="w-10 h-10 rounded-full border border-[#D8CBB8] bg-white hover:border-[#8B1E24] hover:text-[#8B1E24] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Spread Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {SPREADS.map((item, idx) => {
              const active = idx === spreadIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectSpread(idx)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#2B1B17] text-[#FBF8F3] border-[#2B1B17] shadow-sm'
                      : 'bg-white/80 text-[#5F4B43] border-[#E7DDD0] hover:border-[#8B1E24]/50 hover:text-[#8B1E24]'
                  }`}
                >
                  <span className="opacity-60 mr-1.5">0{idx + 1}.</span>
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Magazine Spread */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={spread.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-12 gap-8 items-start"
          >
            {/* Interactive Spread Canvas */}
            <div className="lg:col-span-8">
              <div className="relative rounded-3xl overflow-hidden border border-[#E7DDD0] shadow-xl bg-[#2B1B17] aspect-[16/10]">
                <img
                  src={spread.image}
                  alt={spread.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E120F]/70 via-transparent to-[#1E120F]/20 pointer-events-none" />

                {/* Top Editorial Tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#FBF8F3]/95 backdrop-blur text-[#2B1B17] text-xs font-semibold tracking-wider uppercase shadow">
                    {spread.issue}
                  </span>
                  <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1E120F]/75 backdrop-blur text-white text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
                    Tap pins to inspect pieces
                  </div>
                </div>

                {/* Clickable Hotspots */}
                {spread.hotspots.map((spot) => {
                  const isSelected = spot.id === activeHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      onClick={() => setActiveHotspotId(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                      aria-label={`Inspect ${spot.label}`}
                    >
                      <span
                        className={`absolute inset-0 rounded-full animate-ping ${
                          isSelected ? 'bg-[#C59B27]' : 'bg-white/70'
                        }`}
                      />
                      <span
                        className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg border transition-transform ${
                          isSelected
                            ? 'bg-[#8B1E24] text-white border-[#C59B27] scale-110'
                            : 'bg-white/95 text-[#2B1B17] border-[#E7DDD0] group-hover:scale-105'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelected ? 'bg-[#C59B27]' : 'bg-[#8B1E24]'
                          }`}
                        />
                        {spot.label}
                      </span>
                    </button>
                  );
                })}

                {/* Bottom Caption */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pointer-events-none">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                      {spread.title}
                    </h2>
                    <p className="text-white/85 text-xs sm:text-sm">{spread.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#1E120F]/75 backdrop-blur px-3 py-1.5 rounded-full">
                    <span className="text-[11px] text-white/75 mr-1">Palette</span>
                    {spread.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="w-4 h-4 rounded-full border border-white/40"
                        title={hex}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Editorial Story Note */}
              <div className="mt-6 p-6 rounded-2xl bg-white border border-[#E7DDD0]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8B1E24]">
                      Stylist’s Note
                    </span>
                    <p className="mt-1.5 text-sm text-[#5F4B43] leading-relaxed">{spread.story}</p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(entireLookMsg)}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EB858] text-white font-semibold text-sm shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enquire Full Look
                  </a>
                </div>
              </div>
            </div>

            {/* Active Hotspot Inspector */}
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-white rounded-3xl border border-[#E7DDD0] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8B1E24]">
                    Pinned Piece
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#F4ECE1] text-[#5F4B43] font-medium">
                    {activeProduct.category}
                  </span>
                </div>

                <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4ECE1] mb-4">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#2B1B17]">
                  {activeProduct.name}
                </h3>
                <p className="text-xs font-semibold text-[#8B1E24] mt-1">{activeProduct.fabric}</p>
                <p className="text-sm text-[#5F4B43] mt-3 leading-relaxed">
                  {activeProduct.description}
                </p>

                <div className="mt-4">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#7A635A]">
                    Available Sizes
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeProduct.sizes.map((size) => (
                      <span
                        key={size}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF6F0] border border-[#E7DDD0] text-xs font-medium text-[#2B1B17]"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => toggleShortlist(activeProduct)}
                    className={`flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      isShortlisted(activeProduct.id)
                        ? 'bg-[#8B1E24] text-white border-[#8B1E24]'
                        : 'bg-[#FAF6F0] text-[#2B1B17] border-[#D8CBB8] hover:border-[#8B1E24]'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isShortlisted(activeProduct.id) ? 'fill-current' : ''
                      }`}
                    />
                    {isShortlisted(activeProduct.id) ? 'Shortlisted' : 'Add to Bag'}
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hi Balaji Handloom House, I'm interested in "${activeProduct.name}" (${activeProduct.fabric}) from your Lookbook.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#2B1B17] hover:bg-[#8B1E24] text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Jump to Room Studio */}
              <Link
                to="/room-visualizer"
                className="block p-5 rounded-2xl bg-[#2B1B17] text-[#FBF8F3] hover:bg-[#3A2520] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#C59B27]/20 text-[#C59B27] flex items-center justify-center">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Try in Room Studio</p>
                      <p className="text-xs text-[#D8CBB8]">
                        Test daylight, lamp light & fabric moods
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#C59B27] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Shop This Look Grid */}
        <div className="mt-14 pt-10 border-t border-[#E7DDD0]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2B1B17]">
                Pieces Featured in This Spread
              </h2>
              <p className="text-sm text-[#5F4B43]">
                Mix, match, or shortlist multiple pieces to request a combined store quote.
              </p>
            </div>
            <Link
              to="/collections"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E24] hover:underline"
            >
              View All Collections
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => {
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
                  <div className="px-4 pb-4 flex items-center gap-2">
                    <button
                      onClick={() => toggleShortlist(product)}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[#8B1E24] text-white border-[#8B1E24]'
                          : 'bg-[#FAF6F0] text-[#2B1B17] border-[#E7DDD0] hover:border-[#8B1E24]'
                      }`}
                    >
                      {saved ? 'In Enquiry Bag' : '+ Shortlist'}
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Balaji Handloom House, please share price & designs for ${product.name}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-[#25D366]/15 text-[#128C7E] hover:bg-[#25D366] hover:text-white transition-colors"
                      aria-label={`Enquire about ${product.name}`}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
