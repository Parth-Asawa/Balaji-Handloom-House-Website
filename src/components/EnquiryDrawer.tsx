import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, MessageCircle, Sparkles, Trash2 } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const EnquiryDrawer: React.FC = () => {
  const {
    shortlist,
    isDrawerOpen,
    setIsDrawerOpen,
    toggleShortlist,
    clearShortlist,
    shortlistWhatsAppUrl,
  } = useEnquiry();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsDrawerOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            <div className="p-5 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles size={18} className="text-[#991B1B]" />
                  Your Enquiry Bag ({shortlist.length})
                </h3>
                <p className="text-xs text-gray-500">Send shortlisted items to our store on WhatsApp</p>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {shortlist.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <ShoppingBag size={36} className="mx-auto mb-2 opacity-40" />
                  <p className="text-sm font-medium text-gray-500">Your enquiry bag is empty.</p>
                  <p className="text-xs mt-1">Tap the heart icon on any collection to shortlist it.</p>
                </div>
              ) : (
                shortlist.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-gray-50">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.fabric}</p>
                    </div>
                    <button
                      onClick={() => toggleShortlist(item)}
                      className="p-1.5 text-gray-400 hover:text-red-600"
                      title="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-5 border-t border-gray-200 bg-gray-50 space-y-2">
              <a
                href={shortlistWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md transition"
              >
                <MessageCircle size={18} />
                Send Shortlist on WhatsApp
              </a>
              {shortlist.length > 0 && (
                <button
                  onClick={clearShortlist}
                  className="w-full py-2 text-xs font-bold text-gray-500 hover:text-gray-800"
                >
                  Clear Bag
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
