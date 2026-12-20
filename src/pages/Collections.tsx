import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, MessageCircle, X, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORY_TABS,
  CategoryKey,
  CATALOG_PRODUCTS,
  CatalogProduct,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useEnquiry } from '../context/EnquiryContext';

const SIZE_FILTERS = ['All Sizes', 'King', 'Queen', 'Single', 'Fitted', 'Gift Box', 'Seater'];

const Collections: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCat = useMemo<CategoryKey>(() => {
    if (!category) return 'All';
    const decoded = decodeURIComponent(category) as CategoryKey;
    return CATEGORY_TABS.includes(decoded) ? decoded : 'All';
  }, [category]);

  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>(initialCat);
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('All Sizes');
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('q') || '');
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const [selectedQuickSize, setSelectedQuickSize] = useState<string>('');

  const { toggleShortlist, isShortlisted } = useEnquiry();

  useEffect(() => {
    setSelectedCategory(initialCat);
  }, [initialCat]);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedSizeFilter !== 'All Sizes') {
        const hasSize = p.sizes.some((s) => s.toLowerCase().includes(selectedSizeFilter.toLowerCase()));
        if (!hasSize) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, selectedSizeFilter, searchQuery]);

  const openQuickView = (product: CatalogProduct) => {
    setQuickViewProduct(product);
    setSelectedQuickSize(product.sizes[0] || '');
  };

  const handleCategoryClick = (cat: CategoryKey) => {
    setSelectedCategory(cat);
    if (cat === 'All') navigate('/collections');
    else navigate(`/collections/${encodeURIComponent(cat)}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#991B1B]">
            Showroom Catalogue
          </span>
          <h1 className="font-serif-royal text-3xl sm:text-5xl font-bold text-gray-900 mt-1">
            {selectedCategory === 'All' ? 'All Handloom Collections' : selectedCategory}
          </h1>
          <p className="text-sm text-gray-600 mt-2 max-w-2xl">
            Browse our full showroom range. Heart any items you like to add them to your Enquiry Bag,
            or enquire directly on WhatsApp for live stock photos &amp; wholesale/retail pricing.
          </p>
        </div>
      </div>

      {/* Main Content: Sidebar + Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-5 sticky top-28">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
              <SlidersHorizontal size={16} className="text-[#991B1B]" />
              Filter Collections
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-9 pr-3 text-xs focus:bg-white focus:border-[#991B1B] focus:outline-none"
              />
            </div>

            {/* Category Filter */}
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-2.5">
                Category
              </p>
              <div className="space-y-1">
                {CATEGORY_TABS.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition ${
                      selectedCategory === cat
                        ? 'bg-[#991B1B] text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-2.5">
                Size / Pack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SIZE_FILTERS.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSizeFilter(sz)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition ${
                      selectedSizeFilter === sz
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="lg:col-span-9">
          <div className="flex items-center justify-between mb-4 text-xs font-semibold text-gray-500">
            <span>
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
            {(selectedCategory !== 'All' || selectedSizeFilter !== 'All Sizes' || searchQuery) && (
              <button
                onClick={() => {
                  handleCategoryClick('All');
                  setSelectedSizeFilter('All Sizes');
                  setSearchQuery('');
                }}
                className="text-[#991B1B] font-bold hover:underline"
              >
                Clear All Filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-16 text-center">
              <p className="font-bold text-gray-700">No items match your current filters.</p>
              <button
                onClick={() => {
                  handleCategoryClick('All');
                  setSelectedSizeFilter('All Sizes');
                  setSearchQuery('');
                }}
                className="mt-3 text-sm font-bold text-[#991B1B] hover:underline"
              >
                Show all collections
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const saved = isShortlisted(product.id);
                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                  >
                    <div
                      onClick={() => openQuickView(product)}
                      className="relative aspect-[4/3] bg-gray-100 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-gray-900 text-[11px] font-bold shadow-xs">
                          {product.badge}
                        </span>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleShortlist(product);
                        }}
                        className="absolute top-3 right-3 p-2 rounded-full bg-white/95 text-gray-700 hover:text-[#991B1B] shadow-xs transition"
                      >
                        <Heart size={16} className={saved ? 'fill-[#991B1B] text-[#991B1B]' : ''} />
                      </button>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                          {product.category} &bull; {product.fabric}
                        </p>
                        <h3
                          onClick={() => openQuickView(product)}
                          className="text-base font-bold text-gray-900 mt-1 cursor-pointer hover:text-[#991B1B]"
                        >
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{product.description}</p>
                      </div>

                      <div className="space-y-2.5 pt-2">
                        <div className="flex flex-wrap gap-1">
                          {product.sizes.map((s) => (
                            <span key={s} className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[11px] font-medium">
                              {s}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2 pt-1 border-t border-gray-100">
                          <button
                            onClick={() => openQuickView(product)}
                            className="flex-1 py-2 rounded-lg border border-gray-300 hover:border-gray-400 text-xs font-bold text-gray-800"
                          >
                            Quick View
                          </button>
                          <a
                            href={buildWhatsAppUrl(
                              `Namaste Balaji Handloom House! Please share photos & price for *${product.name}*.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                          >
                            <MessageCircle size={14} /> Enquire
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
            >
              <div className="aspect-square md:aspect-auto bg-gray-100">
                <img src={quickViewProduct.image} alt={quickViewProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#991B1B]">
                      {quickViewProduct.category}
                    </span>
                    <button onClick={() => setQuickViewProduct(null)} className="p-1 rounded-full hover:bg-gray-100">
                      <X size={18} />
                    </button>
                  </div>
                  <h3 className="font-serif-royal text-2xl font-bold text-gray-900 mt-1">{quickViewProduct.name}</h3>
                  <p className="text-xs font-semibold text-gray-500">{quickViewProduct.fabric}</p>
                  <p className="text-sm text-gray-600 mt-3">{quickViewProduct.description}</p>
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase text-gray-500 mb-2">Select Size / Pack</p>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedQuickSize(sz)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                            selectedQuickSize === sz ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-700 border-gray-300'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-3 border-t border-gray-100">
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste Balaji Handloom House! Please share photos & price for *${quickViewProduct.name}* in *${selectedQuickSize}*.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={17} /> Get Photos &amp; Price on WhatsApp
                  </a>
                  <button
                    onClick={() => toggleShortlist(quickViewProduct)}
                    className="w-full py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-800 flex items-center justify-center gap-1.5"
                  >
                    <Heart size={15} className={isShortlisted(quickViewProduct.id) ? 'fill-[#991B1B] text-[#991B1B]' : ''} />
                    {isShortlisted(quickViewProduct.id) ? 'Saved in Enquiry Bag' : 'Save to Enquiry Bag'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Collections;
